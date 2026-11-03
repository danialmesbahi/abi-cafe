'use client'

/**
 * The red phone's small sounds, made on the spot with Web Audio (no files): the dial's pulses
 * as it runs back, the beep before you speak, the lift and the clack of the handset. Quiet, short, and only
 * ever after a press (browsers allow sound only from a gesture anyway).
 */
let ctx: AudioContext | null = null
function audio(): AudioContext | null {
  try {
    if (!ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctx = new Ctx()
    }
    void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(freq: number, at: number, dur: number, vol = 0.05, type: OscillatorType = 'sine') {
  const c = audio()
  if (!c) return
  const t = c.currentTime + at
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(vol, t + 0.01)
  g.gain.setValueAtTime(vol, t + Math.max(0.01, dur - 0.03))
  g.gain.linearRampToValueAtTime(0, t + dur)
  o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

function click(at: number, vol = 0.09) {
  const c = audio()
  if (!c) return
  const t = c.currentTime + at
  const len = Math.floor(c.sampleRate * 0.012)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3
  const s = c.createBufferSource()
  const g = c.createGain()
  g.gain.value = vol
  s.buffer = buf
  s.connect(g).connect(c.destination)
  s.start(t)
}

/** A pulse dial sends one click per number as it runs back (ten for zero). */
export function dialPulses(n: number, over: number) {
  const gap = Math.min(0.1, over / Math.max(1, n))
  for (let i = 0; i < n; i++) click(i * gap, 0.06)
}

/** The answering machine's beep: now speak. */
export const beep = () => tone(1000, 0, 0.42, 0.06)

/** Iran's dial tone (425 Hz), a short breath of it when the handset is lifted. */
export const dialTone = () => tone(425, 0, 0.9, 0.035)

/** The handset coming off its cradle: the hook switch springs up under it, a soft plastic knock. */
export function lift() {
  click(0, 0.05)
  tone(150, 0.01, 0.07, 0.03, 'triangle')
  click(0.045, 0.035)
}

/** The handset dropping back on its cradle. */
export function clack() {
  click(0, 0.16)
  click(0.05, 0.08)
}
