import { useEffect, useRef, useState } from 'react'
import type { BoothVoice } from './data'

/** One audio channel for the room, with a speed for long voices. */
const RATES = [1, 1.5, 2]
export function useAudio() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [id, setId] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [rate, setRate] = useState(1)
  useEffect(() => () => ref.current?.pause(), [])
  const el = () => {
    if (!ref.current) {
      const a = new Audio()
      a.preload = 'metadata'
      a.addEventListener('timeupdate', () => a.duration && setProgress(a.currentTime / a.duration))
      a.addEventListener('ended', () => (setPlaying(false), setProgress(1)))
      a.addEventListener('pause', () => setPlaying(false))
      a.addEventListener('play', () => setPlaying(true))
      ref.current = a
    }
    return ref.current
  }
  return {
    id,
    playing,
    progress,
    rate,
    /** Play or pause a voice; a new one starts from the beginning (or from `at`, a share of its length). */
    toggle(v: BoothVoice, at?: number) {
      const a = el()
      if (id === v.id) return a.paused ? void a.play() : a.pause()
      a.src = v.url
      a.playbackRate = rate
      setId(v.id)
      setProgress(at ?? 0)
      if (at) a.addEventListener('loadedmetadata', () => (a.currentTime = at * a.duration), { once: true })
      void a.play().catch(() => setPlaying(false))
    },
    seek(x: number) {
      const a = el()
      if (a.duration) a.currentTime = Math.max(0, Math.min(1, x)) * a.duration
    },
    nextRate() {
      const r = RATES[(RATES.indexOf(rate) + 1) % RATES.length]!
      setRate(r)
      if (ref.current) ref.current.playbackRate = r
    },
    pause() {
      ref.current?.pause()
    },
    stop() {
      ref.current?.pause()
      setId(null)
      setProgress(0)
    },
  }
}
export type VoiceAudio = ReturnType<typeof useAudio>
