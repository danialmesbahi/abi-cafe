'use client'

/* eslint-disable @next/next/no-img-element */
import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { formatDayMonth, formatDuration, toFaDigits } from '@/lib/persian'
import { MOOD_LABELS, MOOD_TAPE, THEME_LABELS } from '../constants'
import type { PublicVoice } from '../queries'
import { Cassette } from './Cassette'
import styles from './listen.module.css'

/** Where the empty cassette window sits on /brand/voices/deck.webp (measured from the drawing). */
export const DECK_WINDOW = { x: 49.33, y: 49.38, w: 40.08, h: 31.03 }
export const DECK_LIGHT = { x: 80.23, y: 37.44 }

/** How sending a tape went: copied, or the link shown to copy by hand (no clipboard on this page). */
export type Shared = 'copied' | 'manual' | null

export const nameOf = (v: Pick<PublicVoice, 'displayName'>) => v.displayName || 'بی‌نام'
export const titleOf = (v: Pick<PublicVoice, 'title' | 'theme'>) => v.title || THEME_LABELS[v.theme]

/**
 * «ضبط صوت آبی»: the café's cassette recorder (a house drawing) with the tape that is on now in
 * its window. The reels turn while the voice plays and the tape winds from one spool to the
 * other; a swipe across it (or the arrow keys) ejects the tape and puts the next one in.
 */
export function Recorder({ voice, playing, progress, onStep }: { voice: PublicVoice | null; playing: boolean; progress: number; onStep: (dir: 1 | -1) => void }) {
  const swipe = useRef<{ x: number; y: number } | null>(null)
  return (
    <div
      className={styles.machine}
      dir="ltr"
      onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={(e) => {
        const s = swipe.current
        swipe.current = null
        if (!s) return
        const dx = e.clientX - s.x
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) onStep(dx < 0 ? 1 : -1)
      }}
    >
      <img
        className={styles.machineArt}
        src="/brand/voices/deck.webp"
        srcSet="/brand/voices/deck-760.webp 746w, /brand/voices/deck-1100.webp 1100w, /brand/voices/deck.webp 1492w"
        sizes="(min-width: 760px) 480px, 80vw"
        alt="ضبط صوت آبی"
        width={1492}
        height={970}
        draggable={false}
      />
      <div className={styles.window} style={{ insetInlineStart: `${DECK_WINDOW.x}%`, insetBlockStart: `${DECK_WINDOW.y}%`, width: `${DECK_WINDOW.w}%`, height: `${DECK_WINDOW.h}%` }}>
        {voice && (
          <div className={styles.slot} key={voice.id}>
            <Cassette shell={MOOD_TAPE[voice.mood]} title={titleOf(voice)} name={nameOf(voice)} photo={voice.photo?.url} playing={playing} progress={progress} />
          </div>
        )}
      </div>
      <span className={styles.light} data-on={playing || undefined} style={{ insetInlineStart: `${DECK_LIGHT.x}%`, insetBlockStart: `${DECK_LIGHT.y}%` }} aria-hidden="true" />
    </div>
  )
}

/**
 * What is on now, under the recorder: the guest's photo (if they left one; pressed, it opens large), the title, whose
 * voice it is (press the name for all their tapes), what it is and when it came, the café's note;
 * then the tape's groove to seek along, and the keys: the tape before, play or pause, the tape
 * after. Beside the title, a key to send it to someone.
 */
export function NowPlaying({
  voice,
  playing,
  loading,
  progress,
  error,
  count,
  shared,
  onToggle,
  onStep,
  onSeek,
  onShare,
  onPerson,
  onPhoto,
  plays,
}: {
  voice: PublicVoice
  playing: boolean
  loading: boolean
  progress: number
  error: string | null
  count: number
  shared: Shared
  onToggle: () => void
  onStep: (dir: 1 | -1) => void
  onSeek: (fraction: number) => void
  onShare: () => void
  onPerson: (name: string) => void
  onPhoto: () => void
  /** How many times it has been heard (the server's count and this visit's plays). */
  plays: number
}) {
  const seek = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    onSeek((e.clientX - r.left) / r.width)
  }
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') onSeek(progress + 0.05)
    if (e.key === 'ArrowLeft') onSeek(progress - 0.05)
  }
  return (
    <div className={styles.now}>
      <div className={styles.info} key={voice.id}>
        {voice.photo && (
          <button type="button" className={styles.duo} onClick={onPhoto} aria-label={`دیدن عکس ${nameOf(voice)} در اندازه بزرگ`}>
            <img src={voice.photo.url} alt="" width={voice.photo.width} height={voice.photo.height} draggable={false} decoding="async" />
            <span className={styles.zoom} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        )}
        <div className={styles.words}>
          <p className={styles.kind}>
            {THEME_LABELS[voice.theme]} • <time dateTime={voice.createdAt}>{formatDayMonth(voice.createdAt)}</time>
            {plays > 0 && <> • {toFaDigits(plays)} بار شنیده شده</>}
          </p>
          <h2 id="now-title" className={styles.title}>
            {titleOf(voice)}
          </h2>
          <p className={styles.meta}>
            <button type="button" className={styles.person} onClick={() => onPerson(voice.displayName)} disabled={!voice.displayName}>
              از {nameOf(voice)}
            </button>
            <span className={styles.feel} style={{ '--shell': MOOD_TAPE[voice.mood] } as React.CSSProperties}>
              {MOOD_LABELS[voice.mood]}
            </span>
            {voice.featured && <span className={styles.chosen}>برگزیده آبی</span>}
          </p>
        </div>
        <button type="button" className={`btn btn--round btn--ghost ${styles.share}`} onClick={onShare} aria-label="فرستادن این نوار برای کسی">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      {voice.caption && (
        <p className={styles.note}>
          <span>آبی نوشته:</span> {voice.caption}
        </p>
      )}

      <div className={styles.groove} dir="ltr">
        <span className="num">{formatDuration(progress * voice.durationMs)}</span>
        <div
          className={styles.track}
          role="slider"
          tabIndex={0}
          aria-label="جای پخش"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          aria-valuetext={`${formatDuration(progress * voice.durationMs)} از ${formatDuration(voice.durationMs)}`}
          onPointerDown={seek}
          onKeyDown={keys}
          style={{ '--p': progress } as React.CSSProperties}
        >
          <span />
        </div>
        <span className="num">{formatDuration(voice.durationMs)}</span>
      </div>

      <div className={styles.keys} dir="ltr">
        <button type="button" className="btn btn--round btn--ghost" style={{ '--btn-size': '50px' } as React.CSSProperties} onClick={() => onStep(-1)} aria-label="نوار قبلی" disabled={count < 2}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M11 6v12l-8-6zM20 6v12l-8-6z" fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          className="btn btn--clay btn--round"
          style={{ '--btn-size': '68px' } as React.CSSProperties}
          onClick={onToggle}
          aria-label={playing ? 'مکث' : 'پخش'}
          aria-pressed={playing}
        >
          {loading ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : playing ? (
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          )}
        </button>
        <button type="button" className="btn btn--round btn--ghost" style={{ '--btn-size': '50px' } as React.CSSProperties} onClick={() => onStep(1)} aria-label="نوار بعدی" disabled={count < 2}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M13 6v12l8-6zM4 6v12l8-6z" fill="currentColor" />
          </svg>
        </button>
      </div>
      {shared === 'copied' && (
        <p className={styles.copied} role="status">
          نشانی این نوار کپی شد؛ برای هر کس بخواهی بفرستش.
        </p>
      )}
      {shared === 'manual' && (
        <label className={styles.manual}>
          <span>این نشانی را نگه دار و برای هر کس بخواهی بفرست:</span>
          <input className="input" readOnly value={`${location.origin}/voices#v-${voice.id}`} onFocus={(e) => e.currentTarget.select()} autoFocus />
        </label>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
