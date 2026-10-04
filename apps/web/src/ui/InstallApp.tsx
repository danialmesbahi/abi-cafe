'use client'

import { useEffect, useState } from 'react'
import styles from './serviceworker.module.css'

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

const LABEL = {
  site: { key: 'نصب «کافه آبی» روی گوشی', done: '«کافه آبی» روی صفحه‌ی گوشی‌ات نشست.' },
  counter: { key: 'نصب «پیشخوان» روی گوشی', done: '«پیشخوان» روی صفحه‌ی گوشی‌ات نشست.' },
} as const

/**
 * Install one of Abi's two apps (the site, or the staff space) on this phone or computer.
 * Where the browser offers it (Android, Chrome and Edge on a desktop) a key opens its own
 * install sheet; on an iPhone, Safari has no such sheet, so one line says where to tap.
 * Already installed (opened as the app itself): nothing is shown.
 */
export function InstallApp({ app }: { app: 'site' | 'counter' }) {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)
  const [ios, setIos] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
    if (standalone) return
    const ua = navigator.userAgent
    setIos(/iphone|ipad|ipod/i.test(ua) && /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua))
    const offer = (e: Event) => {
      e.preventDefault()
      setPrompt(e as InstallPrompt)
    }
    const installed = () => {
      setPrompt(null)
      setDone(true)
    }
    window.addEventListener('beforeinstallprompt', offer)
    window.addEventListener('appinstalled', installed)
    return () => {
      window.removeEventListener('beforeinstallprompt', offer)
      window.removeEventListener('appinstalled', installed)
    }
  }, [])

  if (done) return <p className={styles.installNote}>{LABEL[app].done}</p>
  if (prompt) {
    return (
      <button
        type="button"
        className={`btn ${styles.install}`}
        onClick={async () => {
          await prompt.prompt()
          const { outcome } = await prompt.userChoice
          setPrompt(null)
          if (outcome === 'accepted') setDone(true)
        }}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {LABEL[app].key}
      </button>
    )
  }
  if (ios) {
    return (
      <p className={styles.installNote}>
        برای نصب روی آیفون: در سافاری دکمه‌ی اشتراک را بزن و «Add to Home Screen» را انتخاب کن.
      </p>
    )
  }
  return null
}
