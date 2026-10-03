'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSitePath } from '@/i18n/useSitePath'
import { nextTrack, stopAndClear, togglePause, usePlayer } from '@/modules/voices/components/player'
import { CloseIcon, NextIcon, PauseIcon, PlayIcon } from './icons'
import styles from './mini.module.css'

/**
 * When a record is on (or paused), a small navy capsule follows you around the site: the
 * record keeps turning on its little disc while you read the journal or the menu. The disc
 * plays and pauses, the words take you back to the gramophone, then the next record and close.
 * A thin groove along its foot shows how far the record has played.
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
  const title = p.title ?? 'موسیقی آبی'
  const sub = p.error ? p.error : p.loading ? 'سوزن روی صفحه…' : p.playing ? p.artist || 'گرامافون آبی' : 'مکث'
  return (
    <div
      className={styles.mini}
      data-playing={p.playing || undefined}
      data-loading={p.loading || undefined}
      data-error={p.error ? true : undefined}
      role="region"
      aria-label="پخش‌کنندهٔ موسیقی"
      style={{ '--p': p.progress } as React.CSSProperties}
    >
      <button type="button" className={styles.disc} aria-label={p.playing ? `توقف «${title}»` : `پخش «${title}»`} onClick={togglePause}>
        <span className={styles.vinyl} aria-hidden="true">
          <span className={styles.label} style={p.artwork ? { backgroundImage: `url("${p.artwork}")` } : undefined} />
        </span>
        <span className={styles.discKey} aria-hidden="true">
          {p.playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
        </span>
      </button>

      <Link href="/#music" className={styles.info} aria-label={`رفتن به گرامافون: «${title}»`}>
        <span className={styles.title}>{title}</span>
        <span className={styles.sub}>{sub}</span>
      </Link>

      {p.queueSize > 1 && (
        <button type="button" className={styles.btn} data-key aria-label="صفحهٔ بعدی" onClick={nextTrack}>
          <NextIcon size={20} />
        </button>
      )}
      <button type="button" className={styles.btn} data-key aria-label="بستن پخش‌کننده" onClick={stopAndClear}>
        <CloseIcon size={18} />
      </button>

      <span className={styles.groove} aria-hidden="true" />
    </div>
  )
}
