'use client'

import { useSyncExternalStore } from 'react'
import { track } from '@/modules/analytics/client'

/**
 * The site's single audio channel, shared by the gramophone (music) and the voices.
 * Exactly one thing plays at a time, nothing ever autoplays, playback starts only from a
 * user gesture, and it survives client-side navigation (the mini player keeps spinning).
 */
export type AudioKind = 'voice' | 'track'

export interface Playable {
  id: string
  url: string
  kind?: AudioKind
  title?: string
  artist?: string
  displayName?: string
  artwork?: string
}

type State = {
  id: string | null
  kind: AudioKind | null
  title: string | null
  artist: string | null
  artwork: string | null
  playing: boolean
  progress: number
  duration: number
  loading: boolean
  error: string | null
  /** How many records the gramophone has lined up (next / previous work from anywhere). */
  queueSize: number
}

const initial: State = {
  id: null,
  kind: null,
  title: null,
  artist: null,
  artwork: null,
  playing: false,
  progress: 0,
  duration: 0,
  loading: false,
  error: null,
  queueSize: 0,
}
let audio: HTMLAudioElement | null = null
let state: State = initial
const listeners = new Set<() => void>()
/** The gramophone's records, in crate order. Only tracks use it; voices never advance. */
let queue: Playable[] = []

const set = (patch: Partial<State>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

function el(): HTMLAudioElement {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'none'
  audio.addEventListener('timeupdate', () => {
    if (audio?.duration) set({ progress: audio.currentTime / audio.duration, duration: audio.duration })
  })
  audio.addEventListener('playing', () => set({ playing: true, loading: false }))
  audio.addEventListener('waiting', () => set({ loading: true }))
  audio.addEventListener('pause', () => set({ playing: false }))
  audio.addEventListener('ended', () => {
    set({ playing: false, progress: 1 })
    // the café's music goes on: the next record in the crate (a voice simply ends)
    if (state.kind === 'track' && queue.length > 1) step(1)
  })
  audio.addEventListener('error', () => set({ playing: false, loading: false, error: 'پخش این صدا ممکن نشد.' }))
  return audio
}

/* ---------- optional analyser (the gramophone horn breathes with the music) */
let ctx: AudioContext | null = null
let analyser: AnalyserNode | null = null
export function getAnalyser(): AnalyserNode | null {
  if (analyser) return analyser
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new Ctx()
    const src = ctx.createMediaElementSource(el())
    analyser = ctx.createAnalyser()
    analyser.fftSize = 256
    src.connect(analyser)
    analyser.connect(ctx.destination)
    return analyser
  } catch {
    return null
  }
}

export function toggleAudio(p: Playable) {
  const a = el()
  void ctx?.resume()
  if (state.id === p.id) {
    if (a.paused) void a.play().catch(() => set({ error: 'پخش این صدا ممکن نشد.' }))
    else a.pause()
    return
  }
  a.pause()
  a.src = p.url
  const kind = p.kind ?? 'voice'
  set({
    id: p.id,
    kind,
    title: p.title ?? null,
    artist: p.artist ?? p.displayName ?? null,
    artwork: p.artwork ?? null,
    progress: 0,
    duration: 0,
    loading: true,
    error: null,
  })
  void a.play().catch(() => set({ loading: false, playing: false, error: 'پخش این صدا ممکن نشد.' }))
  track(kind === 'track' ? 'music_play' : 'voice_play', { id: p.id, ...(p.title ? { title: p.title } : {}) })
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: p.title || (kind === 'track' ? 'موسیقی آبی' : 'صدایی از آبی'),
      artist: p.artist || p.displayName || 'کافه آبی',
      album: kind === 'track' ? 'گرامافون آبی' : 'صداهای آبی',
      artwork: [{ src: p.artwork || '/brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
    })
    const steps = kind === 'track' && queue.length > 1
    const handlers: [MediaSessionAction, MediaSessionActionHandler | null][] = [
      ['pause', () => a.pause()],
      ['play', () => void a.play()],
      ['nexttrack', steps ? () => nextTrack() : null],
      ['previoustrack', steps ? () => prevTrack() : null],
    ]
    for (const [action, handler] of handlers) {
      try {
        navigator.mediaSession.setActionHandler(action, handler)
      } catch {
        // an older browser that doesn't know this action
      }
    }
  }
}

/** The gramophone lines up its records so next / previous work from the mini player too. */
export function setQueue(list: Playable[]) {
  queue = list.map((p) => ({ ...p, kind: 'track' }))
  if (state.queueSize !== queue.length) set({ queueSize: queue.length })
}

function step(dir: 1 | -1) {
  if (!queue.length) return
  const i = queue.findIndex((q) => q.id === state.id)
  const at = i < 0 ? (dir === 1 ? 0 : queue.length - 1) : (i + dir + queue.length) % queue.length
  toggleAudio(queue[at]!)
}

/** The record after the current one (the first if nothing is on). */
export const nextTrack = () => step(1)

/** Back to the start of this record, or (in its first seconds) the one before it. */
export function prevTrack() {
  if (audio && state.kind === 'track' && audio.currentTime > 3) {
    audio.currentTime = 0
    return
  }
  step(-1)
}

/** Seconds played of the current sound (0 when nothing is loaded). */
export const elapsed = () => audio?.currentTime ?? 0

/** Kept for the voice components. */
export const toggleVoice = (p: Playable) => toggleAudio({ ...p, kind: 'voice' })

/** Pause / resume whatever is loaded (used by the mini player). */
export function togglePause() {
  const a = el()
  void ctx?.resume()
  if (!a.src) return
  if (a.paused) void a.play().catch(() => undefined)
  else a.pause()
}

export function pauseAudio() {
  audio?.pause()
}
export const stopVoice = pauseAudio

export function stopAndClear() {
  if (audio) {
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
  }
  set({ ...initial, queueSize: queue.length })
}

export function seekAudio(id: string, fraction: number) {
  const a = el()
  if (state.id !== id || !a.duration) return
  a.currentTime = Math.max(0, Math.min(1, fraction)) * a.duration
}
export const seekVoice = seekAudio

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function usePlayer(): State {
  return useSyncExternalStore(subscribe, () => state, () => initial)
}
