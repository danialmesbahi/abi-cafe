'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useSitePath } from '@/i18n/useSitePath'
import { nextTrack, stopAndClear, togglePause, usePlayer } from '@/modules/voices/components/player'
import { CloseIcon, NextIcon, PauseIcon, PlayIcon } from './icons'
import styles from './mini.module.css'

/** How long the open card waits, untouched, before it folds back into the little record. */
const FOLD_AFTER = 4500

/**
 * When a record is on (or paused) and the gramophone is out of sight, it follows you around the
 * site as a little record in the corner: it turns under its tonearm while the music plays, and a
 * thin cream groove around it fills as the record plays. Nothing else covers the page.
 * A tap opens it into a small card (the title back to the gramophone, play / pause, next, close);
 * it folds back on its own after a few seconds, as soon as the page scrolls, or with a tap
 * elsewhere. It always appears folded, so browsing on is never in its way.
 */
export function MiniPlayer() {
  const p = usePlayer()
  const path = useSitePath()
  const [gramophoneInView, setInView] = useState(false)
  const [open, setOpen] = useState(false)
  const [held, setHeld] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const shown = p.kind === 'track' && Boolean(p.id) && !gramophoneInView

  // The full gramophone is on screen: no need for the small one.
  useEffect(() => {
    const el = document.getElementById('music')
    if (!el) return setInView(false)
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [path])

  // Out of sight, it starts folded again.
  useEffect(() => {
    if (!shown) setOpen(false)
  }, [shown])

  // Open, it folds back by itself: after a while untouched, on scroll, on a tap elsewhere, Escape.
  useEffect(() => {
    if (!open || held) return
    const t = setTimeout(() => setOpen(false), FOLD_AFTER)
    return () => clearTimeout(t)
  }, [open, held, p.playing])
  useEffect(() => {
    if (!open) return
    const y0 = scrollY
    const onScroll = () => Math.abs(scrollY - y0) > 24 && setOpen(false)
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      root.current?.querySelector<HTMLElement>('[data-puck]')?.focus()
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pointerdown', onDown)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('pointerdown', onDown)
      removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!shown) return null
  const title = p.title ?? 'موسیقی آبی'
  const sub = p.error ? p.error : p.loading ? 'سوزن روی صفحه…' : p.playing ? p.artist || 'گرامافون آبی' : 'مکث'
  return (
    <div
      ref={root}
      className={styles.mini}
      data-open={open || undefined}
      data-playing={p.playing || undefined}
      data-loading={p.loading || undefined}
      data-error={p.error ? true : undefined}
      role="region"
      aria-label="پخش‌کننده موسیقی"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
    >
      <div className={styles.card} id="mini-card" inert={!open}>
        <div className={styles.cardIn}>
          <Link href="/#music" className={styles.info} aria-label={`رفتن به گرامافون: «${title}»`}>
            <span className={styles.title}>{title}</span>
            <span className={styles.sub}>{sub}</span>
          </Link>
          <button type="button" className={styles.play} aria-label={p.playing ? 'توقف موسیقی' : 'پخش موسیقی'} onClick={togglePause}>
            {p.playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          </button>
          {p.queueSize > 1 && (
            <button type="button" className={styles.btn} aria-label="صفحه بعدی" onClick={nextTrack}>
              <NextIcon size={18} />
            </button>
          )}
          <button type="button" className={styles.btn} aria-label="بستن پخش‌کننده" onClick={stopAndClear}>
            <CloseIcon size={16} />
          </button>
        </div>
      </div>

      <button
        type="button"
        data-puck
        className={styles.puck}
        aria-expanded={open}
        aria-controls="mini-card"
        aria-label={`«${title}»، ${p.playing ? 'در حال پخش' : 'مکث'}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg className={styles.groove} viewBox="0 0 64 64" aria-hidden="true">
          <circle className={styles.grooveTrack} cx="32" cy="32" r="30" />
          <circle className={styles.grooveFill} cx="32" cy="32" r="30" pathLength={1} style={{ strokeDashoffset: 1 - p.progress }} />
        </svg>
        <span className={styles.vinyl} aria-hidden="true">
          <span className={styles.label} style={p.artwork ? { backgroundImage: `url("${p.artwork}")` } : undefined} />
        </span>
        <span className={styles.arm} aria-hidden="true" />
        {!p.playing && !p.loading && (
          <span className={styles.paused} aria-hidden="true">
            <PauseIcon size={12} />
          </span>
        )}
      </button>
    </div>
  )
}
