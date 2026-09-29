'use client'

import { useSyncExternalStore } from 'react'
import { track } from '@/modules/analytics/client'

/**
 * Site-wide single audio channel. Exactly one voice can play at a time, nothing ever
 * autoplays, and playback only starts from an explicit user gesture.
 */
type State = { id: string | null; playing: boolean; progress: number; loading: boolean; error: string | null }

let audio: HTMLAudioElement | null = null
let state: State = { id: null, playing: false, progress: 0, loading: false, error: null }
const listeners = new Set<() => void>()

const set = (patch: Partial<State>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

function el(): HTMLAudioElement {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'none'
  audio.addEventListener('timeupdate', () => {
    if (audio?.duration) set({ progress: audio.currentTime / audio.duration })
  })
  audio.addEventListener('playing', () => set({ playing: true, loading: false }))
  audio.addEventListener('waiting', () => set({ loading: true }))
  audio.addEventListener('pause', () => set({ playing: false }))
  audio.addEventListener('ended', () => set({ playing: false, progress: 1 }))
  audio.addEventListener('error', () => set({ playing: false, loading: false, error: 'پخش این صدا ممکن نشد.' }))
  return audio
}

export interface PlayableVoice {
  id: string
  url: string
  title?: string
  displayName?: string
}

export function toggleVoice(v: PlayableVoice) {
  const a = el()
  if (state.id === v.id) {
    if (a.paused) void a.play().catch(() => set({ error: 'پخش این صدا ممکن نشد.' }))
    else a.pause()
    return
  }
  a.pause()
  a.src = v.url
  set({ id: v.id, progress: 0, loading: true, error: null })
  void a.play().catch(() => set({ loading: false, playing: false, error: 'پخش این صدا ممکن نشد.' }))
  track('voice_play', { id: v.id })
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: v.title || 'صدایی از آبی',
      artist: v.displayName || 'کافه آبی',
      album: 'صداهای آبی',
      artwork: [{ src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
    })
    navigator.mediaSession.setActionHandler('pause', () => a.pause())
    navigator.mediaSession.setActionHandler('play', () => void a.play())
  }
}

export function seekVoice(id: string, fraction: number) {
  const a = el()
  if (state.id !== id || !a.duration) return
  a.currentTime = Math.max(0, Math.min(1, fraction)) * a.duration
}

export function stopVoice() {
  audio?.pause()
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
const server: State = { id: null, playing: false, progress: 0, loading: false, error: null }

export function usePlayer(): State {
  return useSyncExternalStore(subscribe, () => state, () => server)
}
