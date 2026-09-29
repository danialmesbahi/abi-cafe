'use client'

/** Browser audio helpers for recording and upload. */

export const RECORDER_TYPES = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm', 'audio/aac']

export function pickRecorderType(): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined
  return RECORDER_TYPES.find((t) => MediaRecorder.isTypeSupported?.(t))
}

export type RecordSupport = 'ok' | 'insecure' | 'unsupported'
export function recordSupport(): RecordSupport {
  if (typeof window === 'undefined') return 'ok'
  if (!window.isSecureContext) return 'insecure'
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return 'unsupported'
  return 'ok'
}

/** Decode a blob and reduce it to `n` normalised loudness peaks (0..1) + exact duration. */
export async function analyse(blob: Blob, n = 64): Promise<{ peaks: number[]; durationMs: number } | null> {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const buf = await ctx.decodeAudioData(await blob.arrayBuffer())
    void ctx.close()
    const data = buf.getChannelData(0)
    const size = Math.max(1, Math.floor(data.length / n))
    const peaks: number[] = []
    for (let i = 0; i < n; i++) {
      let sum = 0
      const start = i * size
      for (let j = start; j < Math.min(start + size, data.length); j++) sum += data[j]! * data[j]!
      peaks.push(Math.sqrt(sum / size))
    }
    const max = Math.max(...peaks, 0.0001)
    return { peaks: peaks.map((p) => Math.round(Math.min(1, (p / max) * 0.95 + 0.03) * 1000) / 1000), durationMs: Math.round(buf.duration * 1000) }
  } catch {
    return null
  }
}

/** Downsample live meter readings when decoding is not possible (older Safari + some codecs). */
export function peaksFromLevels(levels: number[], n = 64): number[] {
  if (!levels.length) return Array.from({ length: n }, () => 0.1)
  const step = levels.length / n
  const out = Array.from({ length: n }, (_, i) => Math.max(...levels.slice(Math.floor(i * step), Math.max(Math.floor(i * step) + 1, Math.floor((i + 1) * step)))))
  const max = Math.max(...out, 0.0001)
  return out.map((v) => Math.round(Math.min(1, (v / max) * 0.95 + 0.03) * 1000) / 1000)
}

/** Upload with progress (fetch has no upload progress yet). */
export function uploadWithProgress(url: string, body: FormData, onProgress: (f: number) => void, signal?: AbortSignal): Promise<{ status: number; json: unknown }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', url)
    xhr.responseType = 'json'
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total)
    xhr.onload = () => resolve({ status: xhr.status, json: xhr.response })
    xhr.onerror = () => reject(new Error('network'))
    xhr.ontimeout = () => reject(new Error('timeout'))
    xhr.timeout = 120_000
    signal?.addEventListener('abort', () => xhr.abort())
    xhr.onabort = () => reject(new Error('aborted'))
    xhr.send(body)
  })
}

export async function fetchToken(purpose: 'voice' | 'survey'): Promise<string | null> {
  try {
    const r = await fetch(`/api/public/token?for=${purpose}`, { cache: 'no-store' })
    return r.ok ? ((await r.json()) as { token: string }).token : null
  } catch {
    return null
  }
}
