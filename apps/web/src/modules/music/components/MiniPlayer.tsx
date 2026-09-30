'use client'

import { useSitePath } from '@/i18n/useSitePath'
import { useEffect, useState } from 'react'
import { stopAndClear, togglePause, usePlayer } from '@/modules/voices/components/player'
import styles from './mini.module.css'

/**
 * When a record is on (or paused), a small spinning disc follows you around the site:
 * the café's music keeps playing while you read the journal or the menu.
 */
export function MiniPlayer() {
  const p = usePlayer()
  const path = useSitePath()
  const [gramophoneInView, setInView] = useState(false)

  // The full gramophone is on screen: no need for the small one.
  useEffect(() => {
    const el = document.getElementById('music')
    if (!el) return setInView(false)
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [path])

  if (p.kind !== 'track' || !p.id || gramophoneInView) return null
  const onHome = path === '/'
  return (
    <div className={styles.mini} data-home={onHome || undefined} data-playing={p.playing || undefined} role="region" aria-label="پخش‌کنندهٔ موسیقی">
      <button
        type="button"
        className={styles.disc}
        aria-label={p.playing ? `توقف «${p.title ?? ''}»` : `پخش «${p.title ?? ''}»`}
        onClick={togglePause}
      >
        <span className={styles.vinyl} aria-hidden="true" />
        <span className={styles.icon} aria-hidden="true">
          {p.playing ? '❚❚' : '▶'}
        </span>
      </button>
      <span className={styles.title}>{p.title}</span>
      <button type="button" className={styles.close} aria-label="بستن پخش‌کننده" onClick={stopAndClear}>
        ×
      </button>
    </div>
  )
}
