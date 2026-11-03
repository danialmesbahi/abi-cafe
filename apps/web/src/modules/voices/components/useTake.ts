'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { VOICE_LIMITS, isAllowedAudioMime } from '@abi/contracts/constants'
import { track } from '@/modules/analytics/client'
import { toFaDigits } from '@/lib/persian'
import { analyse, peaksFromLevels, pickRecorderType, recordSupport } from './audio'

export type TakePhase =
  | { k: 'idle' }
  | { k: 'requesting' }
  | { k: 'denied' }
  | { k: 'nodevice' }
  | { k: 'unsupported'; why: 'insecure' | 'unsupported' }
  | { k: 'recording'; startedAt: number }
  | { k: 'processing' }
  | { k: 'ready' }
  | { k: 'error'; message: string }

export interface Take {
  blob: Blob
  url: string
  peaks: number[]
  durationMs: number
  source: 'mic' | 'file'
}

export const MAX_MS = VOICE_LIMITS.maxDurationMs

/**
 * One take on the red phone: ask for the microphone, record with a live level (and the last
 * few seconds of it, for the line drawn while you speak), stop at three minutes, measure the
 * result; or read a file from the phone instead. The page decides what it looks like.
 */
export function useTake() {
  const [phase, setPhase] = useState<TakePhase>({ k: 'idle' })
  const [take, setTake] = useState<Take | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [level, setLevel] = useState(0)
  const [trail, setTrail] = useState<number[]>([])

  const recRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunks = useRef<Blob[]>([])
  const levels = useRef<number[]>([])
  const raf = useRef(0)
  const ctxRef = useRef<AudioContext | null>(null)
  const takeRef = useRef<Take | null>(null)
  takeRef.current = take

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    void ctxRef.current?.close().catch(() => {})
    ctxRef.current = null
  }

  useEffect(
    () => () => {
      stopStream()
      cancelAnimationFrame(raf.current)
    },
    [],
  )

  const keep = (next: Take) => {
    if (takeRef.current) URL.revokeObjectURL(takeRef.current.url)
    setTake(next)
    setPhase({ k: 'ready' })
  }

  const stop = useCallback(() => {
    const rec = recRef.current
    if (rec && rec.state !== 'inactive') rec.stop()
  }, [])

  /** Ask for the microphone (the permission prompt appears now). Resolves once recording runs. */
  const open = async (): Promise<MediaStream | null> => {
    const support = recordSupport()
    if (support !== 'ok') {
      setPhase({ k: 'unsupported', why: support })
      return null
    }
    setPhase({ k: 'requesting' })
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
      streamRef.current = s
      return s
    } catch (e) {
      const name = (e as DOMException)?.name
      setPhase(name === 'NotFoundError' || name === 'OverconstrainedError' ? { k: 'nodevice' } : { k: 'denied' })
      return null
    }
  }

  const record = (stream: MediaStream) => {
    const startedAt = Date.now()
    const type = pickRecorderType()
    const rec = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 64_000 } : undefined)
    recRef.current = rec
    chunks.current = []
    levels.current = []
    rec.ondataavailable = (ev) => ev.data.size && chunks.current.push(ev.data)
    rec.onstop = async () => {
      cancelAnimationFrame(raf.current)
      stopStream()
      setPhase({ k: 'processing' })
      const blob = new Blob(chunks.current, { type: rec.mimeType || type || 'audio/webm' })
      const measured = await analyse(blob)
      const durationMs = measured?.durationMs && Number.isFinite(measured.durationMs) ? measured.durationMs : Date.now() - startedAt
      if (durationMs < VOICE_LIMITS.minDurationMs) {
        setPhase({ k: 'error', message: 'ضبط خیلی کوتاه بود. کمی بیشتر حرف بزن و دوباره امتحان کن.' })
        return
      }
      keep({ blob, url: URL.createObjectURL(blob), peaks: measured?.peaks ?? peaksFromLevels(levels.current), durationMs: Math.min(durationMs, MAX_MS), source: 'mic' })
    }

    let frame = 0
    const tick = (rms: number | null) => {
      const t = Date.now() - startedAt
      setElapsed(t)
      if (rms !== null) {
        levels.current.push(rms)
        setLevel(Math.min(1, rms * 4))
        if (++frame % 3 === 0) setTrail(levels.current.slice(-90).map((v) => Math.min(1, v * 4)))
      }
      return t < MAX_MS
    }
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new Ctx()
      ctxRef.current = ctx
      const an = ctx.createAnalyser()
      an.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(an)
      const buf = new Uint8Array(an.fftSize)
      const loop = () => {
        an.getByteTimeDomainData(buf)
        let sum = 0
        for (const v of buf) sum += ((v - 128) / 128) ** 2
        if (tick(Math.sqrt(sum / buf.length))) raf.current = requestAnimationFrame(loop)
        else stop()
      }
      raf.current = requestAnimationFrame(loop)
    } catch {
      const loop = () => (tick(null) ? (raf.current = requestAnimationFrame(loop)) : stop())
      raf.current = requestAnimationFrame(loop)
    }

    rec.start(1000)
    setElapsed(0)
    setTrail([])
    setPhase({ k: 'recording', startedAt })
    track('voice_record_start', { embedded: false })
  }

  /** Close the line without keeping anything (the guest hung up before speaking). */
  const abandon = () => {
    const rec = recRef.current
    if (rec && rec.state !== 'inactive') {
      rec.onstop = null
      rec.stop()
    }
    cancelAnimationFrame(raf.current)
    stopStream()
    setPhase({ k: 'idle' })
  }

  const fromFile = async (file: File | undefined): Promise<string | null> => {
    if (!file) return null
    if (file.size > VOICE_LIMITS.maxBytes) return `حجم فایل بیشتر از ${toFaDigits(12)} مگابایت است.`
    if (!isAllowedAudioMime(file.type || 'audio/mpeg')) return 'این نوع فایل پشتیبانی نمی‌شود. یک فایل صوتی (m4a، mp3، ogg، webm یا wav) انتخاب کن.'
    setPhase({ k: 'processing' })
    const measured = await analyse(file)
    if (!measured) return (setPhase({ k: 'idle' }), 'این فایل صوتی خوانده نشد. شاید خراب باشد یا قالبش پشتیبانی نشود.')
    if (measured.durationMs > MAX_MS) return (setPhase({ k: 'idle' }), `صدا باید کمتر از ${toFaDigits(3)} دقیقه باشد.`)
    if (measured.durationMs < VOICE_LIMITS.minDurationMs) return (setPhase({ k: 'idle' }), 'این فایل خیلی کوتاه است.')
    keep({ blob: file, url: URL.createObjectURL(file), peaks: measured.peaks, durationMs: measured.durationMs, source: 'file' })
    return null
  }

  const reset = () => {
    if (takeRef.current) URL.revokeObjectURL(takeRef.current.url)
    setTake(null)
    setElapsed(0)
    setPhase({ k: 'idle' })
  }

  return { phase, setPhase, take, elapsed, level, trail, open, record, stop, abandon, fromFile, reset }
}
