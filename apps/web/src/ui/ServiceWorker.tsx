'use client'

import { useEffect, useState } from 'react'
import styles from './serviceworker.module.css'

/** Someone is in the middle of something: typing, recording, a sheet or dialog open. */
const busy = () => Boolean(document.activeElement?.closest('input, textarea, select, [contenteditable]') || document.querySelector('dialog[open], [data-recording]'))

/**
 * Registers one of Abi's two service workers (lib/pwa.ts) and keeps the app on the newest
 * release. A new release installs at once; then
 *  - `auto` (the site): the page reloads itself when nobody is in the middle of something
 *    (right away, or as soon as the app is left in the background);
 *  - `ask` (the staff space, where a room may hold unsaved work): a strip offers «تازه کن».
 * The browser also checks for a release whenever the app comes back to the front.
 * Only in production (a dev server would fight its own reloads), and only in a secure context.
 */
export function ServiceWorker({ url, scope, mode }: { url: string; scope: string; mode: 'auto' | 'ask' }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator) || !window.isSecureContext) return
    const sw = navigator.serviceWorker
    const hadController = Boolean(sw.controller)
    let reg: ServiceWorkerRegistration | undefined
    let last = 0
    sw.register(url, { scope, updateViaCache: 'none' })
      .then((r) => (reg = r))
      .catch(() => {})

    const check = () => {
      if (document.visibilityState !== 'visible' || Date.now() - last < 60_000) return
      last = Date.now()
      reg?.update().catch(() => {})
    }
    let reloading = false
    const reload = () => {
      if (reloading) return
      reloading = true
      location.reload()
    }
    const whenCalm = () => {
      if (document.visibilityState === 'hidden' || !busy()) return reload()
      const onHide = () => document.visibilityState === 'hidden' && reload()
      document.addEventListener('visibilitychange', onHide)
    }
    const changed = () => {
      // the first worker taking over a fresh visit is not a new release
      if (!hadController) return
      if (mode === 'auto') whenCalm()
      else setReady(true)
    }
    sw.addEventListener('controllerchange', changed)
    document.addEventListener('visibilitychange', check)
    return () => {
      sw.removeEventListener('controllerchange', changed)
      document.removeEventListener('visibilitychange', check)
    }
  }, [url, scope, mode])

  if (!ready) return null
  return (
    <div className={styles.strip} role="status">
      <span>نسخه‌ی تازه‌ی پیشخوان آمد.</span>
      <button type="button" className={styles.key} data-key onClick={() => location.reload()}>
        تازه کن
      </button>
    </div>
  )
}
