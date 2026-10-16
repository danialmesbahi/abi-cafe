'use client'

import { useSyncExternalStore } from 'react'
import { flushTrack, track } from '@/modules/analytics/client'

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
  /** A voice's tape colour (its mood), for the corner key's little cassette. */
  tint?: string
}

type State = {
  id: string | null
  kind: AudioKind | null
  title: string | null
  artist: string | null
  artwork: string | null
  tint: string | null
  playing: boolean
  progress: number
  duration: number
  loading: boolean
  error: string | null
  /** How many records the gramophone has lined up (next / previous work from anywhere). */
  queueSize: number
  /** The voices page is open and has lined up its tapes (next / previous work from the corner key). */
  voiceSteps: boolean
}

const initial: State = {
  id: null,
  kind: null,
  title: null,
  artist: null,
  artwork: null,
  tint: null,
  playing: false,
  progress: 0,
  duration: 0,
  loading: false,
  error: null,
  queueSize: 0,
  voiceSteps: false,
}
let audio: HTMLAudioElement | null = null
let state: State = initial
const listeners = new Set<() => void>()
/** The gramophone's records, in crate order. Only tracks use it; voices never advance. */
let queue: Playable[] = []

const FAILED = 'پخش این صدا ممکن نشد.'
/** The id of the sound that already had its one quiet retry after a failed load. */
let retried: string | null = null

/**
 * A moment of silence (a tiny WAV made here, served as a blob: the page's CSP allows blob: media,
 * not data:). Played once inside the first tap, it unlocks the audio element: the gramophone only
 * starts its record after the sleeve's flight, outside the tap, and Safari (iPhone) refuses a
 * first play() there unless the element has already played from a gesture.
 */
let silentUrl: string | null = null
function silence(): string {
  if (silentUrl) return silentUrl
  const n = 800
  const buf = new ArrayBuffer(44 + n)
  const v = new DataView(buf)
  const w = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  w(0, 'RIFF')
  v.setUint32(4, 36 + n, true)
  w(8, 'WAVE')
  w(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true) // PCM
  v.setUint16(22, 1, true) // mono
  v.setUint32(24, 8000, true)
  v.setUint32(28, 8000, true)
  v.setUint16(32, 1, true)
  v.setUint16(34, 8, true)
  w(36, 'data')
  v.setUint32(40, n, true)
  new Uint8Array(buf, 44).fill(128)
  silentUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }))
  return silentUrl
}
/** The element is playing nothing real (empty, or the unlocking silence): its events mean nothing. */
const idle = (a: HTMLAudioElement) => !a.getAttribute('src') || a.src === silentUrl

/** Why play() was refused: an interruption by a newer load or a pause is not a failure. */
function refused(e: unknown) {
  const name = (e as { name?: string } | null)?.name
  if (name === 'AbortError') return
  set({ loading: false, playing: false, error: name === 'NotAllowedError' ? 'برای پخش، یک بار دیگر بزن.' : FAILED })
}

const set = (patch: Partial<State>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

/**
 * How far into a voice one listen got (the counter's «تا کجا شنیده شد»): the furthest point
 * reached, told once when the listen is over (it ended, another tape went in, or the page went away).
 */
let reach: { id: string; max: number } | null = null
function tellReach() {
  if (!reach) return
  const r = reach
  reach = null
  track('voice_reach', { id: r.id, reach: Math.round(Math.min(1, r.max) * 100) })
}
if (typeof window !== 'undefined') {
  addEventListener('pagehide', () => (tellReach(), flushTrack()))
  addEventListener('visibilitychange', () => {
    // a phone locked mid-voice keeps playing: only a paused listen is over when the page hides
    if (document.visibilityState === 'hidden' && audio?.paused) (tellReach(), flushTrack())
  })
}

function el(): HTMLAudioElement {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'none'
  const a = audio
  a.addEventListener('timeupdate', () => {
    if (!idle(a) && a.duration) set({ progress: a.currentTime / a.duration, duration: a.duration })
    if (reach && reach.id === state.id && a.duration) reach.max = Math.max(reach.max, a.currentTime / a.duration)
  })
  a.addEventListener('playing', () => !idle(a) && set({ playing: true, loading: false, error: null }))
  a.addEventListener('waiting', () => !idle(a) && set({ loading: true }))
  a.addEventListener('pause', () => !idle(a) && set({ playing: false }))
  a.addEventListener('ended', () => {
    if (idle(a)) return
    set({ playing: false, progress: 1 })
    if (reach && reach.id === state.id) ((reach.max = 1), tellReach())
    // the café's music goes on: the next record in the crate (a voice simply ends)
    if (state.kind === 'track' && queue.length > 1) step(1)
  })
  a.addEventListener('error', () => {
    // an emptied element, the silence, or a load cut short by the next one: not a failure
    if (idle(a) || a.error?.code === MediaError.MEDIA_ERR_ABORTED) return
    // a network hiccup: one quiet retry from where it was, before saying anything
    if (state.id && retried !== state.id) {
      retried = state.id
      const at = a.currentTime
      a.load()
      if (at) a.addEventListener('loadedmetadata', () => (a.currentTime = at), { once: true })
      void a.play().catch(refused)
      return
    }
    set({ playing: false, loading: false, error: FAILED })
  })
  return a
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

/**
 * Call inside the tap that will (a little later) start a sound: plays a moment of silence once,
 * so the later play() is allowed everywhere. Does nothing once anything has played.
 */
let unlocked = false
export function unlockAudio() {
  const a = el()
  void ctx?.resume()
  if (unlocked || a.getAttribute('src')) return
  unlocked = true
  a.muted = true
  a.src = silence()
  void a
    .play()
    .then(() => idle(a) && a.pause())
    .catch(() => undefined)
    .finally(() => (a.muted = false))
}

export function toggleAudio(p: Playable) {
  const a = el()
  unlocked = true
  void ctx?.resume()
  if (state.id === p.id && !idle(a)) {
    if (a.paused) {
      set({ error: null })
      void a.play().catch(refused)
    } else a.pause()
    return
  }
  a.pause()
  tellReach()
  a.muted = false
  retried = null
  a.src = p.url
  const kind = p.kind ?? 'voice'
  if (kind === 'voice') reach = { id: p.id, max: 0 }
  set({
    id: p.id,
    kind,
    title: p.title ?? null,
    artist: p.artist ?? p.displayName ?? null,
    artwork: p.artwork ?? null,
    tint: p.tint ?? null,
    progress: 0,
    duration: 0,
    loading: true,
    error: null,
  })
  void a.play().catch(refused)
  track(kind === 'track' ? 'music_play' : 'voice_play', { id: p.id, ...(p.title ? { title: p.title } : {}) })
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: p.title || (kind === 'track' ? 'موسیقی آبی' : 'صدایی از آبی'),
      artist: p.artist || p.displayName || 'کافه آبی',
      album: kind === 'track' ? 'گرامافون آبی' : 'صداهای آبی',
      artwork: [{ src: p.artwork || '/brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
    })
    const steps = kind === 'track' ? queue.length > 1 : Boolean(voiceSteps)
    const handlers: [MediaSessionAction, MediaSessionActionHandler | null][] = [
      ['pause', () => a.pause()],
      ['play', () => void a.play()],
      ['nexttrack', steps ? () => (kind === 'track' ? nextTrack() : voiceStep(1)) : null],
      ['previoustrack', steps ? () => (kind === 'track' ? prevTrack() : voiceStep(-1)) : null],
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

/** The voices page's line of tapes: while it is open, previous / next work from anywhere (the corner key, the lock screen). */
let voiceSteps: ((dir: 1 | -1) => void) | null = null
export function setVoiceSteps(fn: ((dir: 1 | -1) => void) | null) {
  voiceSteps = fn
  if (state.voiceSteps !== Boolean(fn)) set({ voiceSteps: Boolean(fn) })
}
export const voiceStep = (dir: 1 | -1) => voiceSteps?.(dir)

/** Seconds played of the current sound (0 when nothing is loaded). */
export const elapsed = () => audio?.currentTime ?? 0

/** Kept for the voice components. */
export const toggleVoice = (p: Playable) => toggleAudio({ ...p, kind: 'voice' })

/** Pause / resume whatever is loaded (used by the mini player). */
export function togglePause() {
  const a = el()
  void ctx?.resume()
  if (idle(a)) return
  if (a.paused) void a.play().catch(refused)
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
  set({ ...initial, queueSize: queue.length, voiceSteps: Boolean(voiceSteps) })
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
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initial,
  )
}
