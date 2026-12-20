'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useSitePath } from '@/i18n/useSitePath'
import { nextTrack, prevTrack, togglePause, usePlayer, voiceStep } from '@/modules/voices/components/player'
import { Icon } from '@/ui/Icon'
import styles from './mini.module.css'

/** How long the open card waits, untouched, before it folds back into the little record. */
const FOLD_AFTER = 4500

/**
 * When a record is on (or paused) and the gramophone is out of sight, it follows you around the
 * site as a round key in the corner, the twin of the back-to-top key across the page (same size,
 * same line, same navy face on its base and cream rim): a little record turns on it under its
 * tonearm while the music plays, and the rim fills as the record plays. Nothing else covers the page.
 * A tap opens a small card just above it (the title back to the gramophone; previous, play / pause, next);
 * it folds back on its own after a few seconds, as soon as the page scrolls, or with a tap
 * elsewhere. It always appears folded, so browsing on is never in its way.
 * A voice playing gets the same key with a little cassette on it in the tape's colour, once the
 * voices page's recorder is out of sight (previous / next go along that page's tapes).
 */
export function MiniPlayer() {
  const p = usePlayer()
  const path = useSitePath()
  const [gramophoneInView, setInView] = useState(false)
  const [open, setOpen] = useState(false)
  const [held, setHeld] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const voice = p.kind === 'voice'
  const shown = Boolean(p.kind && p.id) && !gramophoneInView

  // The full gramophone (or, for a voice, the voices page's recorder) is on screen: no need for the small one.
  useEffect(() => {
    const el = document.getElementById(voice ? 'tapes-player' : 'music')
    if (!el) return setInView(false)
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [path, voice])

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
  const title = p.title ?? (voice ? 'صدایی از آبی' : 'موسیقی آبی')
  const sub = p.error ? p.error : p.loading ? (voice ? 'نوار در ضبط صوت…' : 'سوزن روی صفحه…') : p.playing ? (voice ? `از ${p.artist || 'بی‌نام'}` : p.artist || 'گرامافون آبی') : 'مکث'
  const steps = voice ? p.voiceSteps : p.queueSize > 1
  return (
    <div
      ref={root}
      className={styles.mini}
      data-open={open || undefined}
      data-playing={p.playing || undefined}
      data-loading={p.loading || undefined}
      data-error={p.error ? true : undefined}
      role="region"
      aria-label={voice ? 'پخش‌کننده صداها' : 'پخش‌کننده موسیقی'}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
    >
      <div className={styles.card} id="mini-card" inert={!open}>
        <Link href={voice ? `/voices#v-${p.id}` : '/#music'} className={styles.info} aria-label={voice ? `رفتن به ضبط صوت: «${title}»` : `رفتن به گرامافون: «${title}»`}>
          <span className={styles.title}>{title}</span>
          <span className={styles.sub}>{sub}</span>
        </Link>
        {/* like the deck's keys, left to right in every language: previous, play / pause, next */}
        <div className={styles.keys}>
          <button type="button" className="btn btn--blue btn--round" aria-label={voice ? 'نوار قبلی' : 'صفحه قبلی'} disabled={!steps} onClick={() => (voice ? voiceStep(-1) : prevTrack())}>
            <Icon name="prev" size={20} />
          </button>
          <button type="button" className={`btn btn--cream btn--round ${styles.play}`} aria-label={p.playing ? (voice ? 'مکث' : 'توقف موسیقی') : voice ? 'پخش' : 'پخش موسیقی'} onClick={togglePause}>
            {p.playing ? <Icon name="pause" size={22} /> : <Icon name="play" size={22} />}
          </button>
          <button type="button" className="btn btn--blue btn--round" aria-label={voice ? 'نوار بعدی' : 'صفحه بعدی'} disabled={!steps} onClick={() => (voice ? voiceStep(1) : nextTrack())}>
            <Icon name="next" size={20} />
          </button>
        </div>
      </div>

      <button
        type="button"
        data-puck
        className={`btn btn--round ${styles.puck}`}
        aria-expanded={open}
        aria-controls="mini-card"
        aria-label={`«${title}»، ${p.playing ? 'در حال پخش' : 'مکث'}`}
        onClick={() => setOpen((o) => !o)}
      >
        {/* how far the record has played: the same cream rim as the back-to-top key's */}
        <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
          <circle className={styles.track} cx="24" cy="24" r="21" pathLength={1} />
          <circle className={styles.fill} cx="24" cy="24" r="21" pathLength={1} style={{ strokeDashoffset: 1 - p.progress }} />
        </svg>
        {voice ? (
          <span className={styles.tape} style={p.tint ? ({ '--shell': p.tint } as React.CSSProperties) : undefined} aria-hidden="true">
            <i />
            <i />
          </span>
        ) : (
          <>
            <span className={styles.vinyl} aria-hidden="true">
              <span className={styles.label} style={p.artwork ? { backgroundImage: `url("${p.artwork}")` } : undefined} />
            </span>
            <span className={styles.arm} aria-hidden="true" />
          </>
        )}
        {!p.playing && !p.loading && (
          <span className={styles.paused} aria-hidden="true">
            <Icon name="pause" size={10} />
          </span>
        )}
      </button>
    </div>
  )
}
