'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

/**
 * One listener for the whole page: the browser offers its install sheet once (Android, Chrome and
 * Edge on a computer), and every key that installs Abi (the footer's, the homepage's section,
 * the staff space's) shares that one offer, even a key that mounts after it arrived.
 */
let offer: InstallPrompt | null = null
let installed = false
const subs = new Set<() => void>()
const tell = () => subs.forEach((f) => f())
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    offer = e as InstallPrompt
    tell()
  })
  window.addEventListener('appinstalled', () => {
    offer = null
    installed = true
    tell()
  })
}
const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}

/**
 * Where this visitor stands with Abi's app:
 * - `unknown`: before the page knows (server render, first paint), or while Android's offer may still come;
 * - `app`: already opened as the installed app, so nothing to offer;
 * - `prompt`: the browser's own install sheet is one tap away;
 * - `ios`: iPhone or iPad, installed from the share sheet (`safari` says whether it is Safari);
 * - `android`: Android without an offer (Firefox, an old browser): from the browser's menu;
 * - `other`: a computer whose browser has no install sheet;
 * - `done`: just installed.
 */
export type InstallState = 'unknown' | 'app' | 'prompt' | 'ios' | 'android' | 'other' | 'done'

export function useInstall() {
  const hasOffer = useSyncExternalStore(subscribe, () => Boolean(offer), () => false)
  const justInstalled = useSyncExternalStore(subscribe, () => installed, () => false)
  const [device, setDevice] = useState<{ app: boolean; ios: boolean; safari: boolean; android: boolean } | null>(null)
  const [waited, setWaited] = useState(false)

  useEffect(() => {
    const ua = navigator.userAgent
    const ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
    setDevice({
      app: matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true,
      ios,
      safari: ios && !/crios|fxios|edgios|opios|gsa\//i.test(ua),
      android: /android/i.test(ua),
    })
    // Chrome sends its offer a moment after the page settles; until then the key's place stays quiet
    const t = setTimeout(() => setWaited(true), 1500)
    return () => clearTimeout(t)
  }, [])

  let state: InstallState = 'unknown'
  if (justInstalled) state = 'done'
  else if (!device) state = 'unknown'
  else if (device.app) state = 'app'
  else if (hasOffer) state = 'prompt'
  else if (device.ios) state = 'ios'
  else if (!waited) state = 'unknown'
  else state = device.android ? 'android' : 'other'

  const install = async () => {
    const p = offer
    if (!p) return
    await p.prompt()
    const { outcome } = await p.userChoice
    offer = null
    if (outcome === 'accepted') installed = true
    tell()
  }

  return { state, safari: device?.safari ?? false, install }
}
