'use client'

import type { KeyboardEvent, PointerEvent } from 'react'
import { formatDuration, formatDayMonth } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { MOOD_INK, MOOD_LABELS, THEME_LABELS } from '../constants'
import type { PublicVoice } from '../queries'
import { seekVoice, toggleVoice, usePlayer } from './player'
import styles from './voices.module.css'

/**
 * One voice = one line of ink. Tap the play button to listen; tap/drag along the line
 * to seek; arrow keys seek by 5%. Colour is the mood the speaker chose.
 */
export function VoiceLine({ voice, index = 0, tone = 'light', compact = false }: { voice: PublicVoice; index?: number; tone?: 'light' | 'dark'; compact?: boolean }) {
  const p = usePlayer()
  const active = p.id === voice.id
  const playing = active && p.playing
  const ink = MOOD_INK[voice.mood] ?? 'var(--tile)'
  const label = voice.title || (voice.displayName ? `صدای ${voice.displayName}` : 'صدایی از آبی')

  const seekFromPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (!active) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    seekVoice(voice.id, document.dir === 'rtl' ? x : x) // waveform always runs left→right in time
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!active) return
    if (e.key === 'ArrowRight') seekVoice(voice.id, p.progress + 0.05)
    if (e.key === 'ArrowLeft') seekVoice(voice.id, p.progress - 0.05)
  }

  return (
    <article
      className={`${styles.line} ${compact ? styles.compact : ''} ${voice.featured ? styles.featured : ''}`}
      data-tone={tone}
      data-active={active || undefined}
      style={{ '--ink-line': ink, '--i': index, '--offset': `${(hash(voice.id) % 7) * 1.2}%` } as React.CSSProperties}
      aria-label={label}
    >
      <button
        type="button"
        className={styles.play}
        onClick={() => toggleVoice({ id: voice.id, url: voice.url, title: voice.title, displayName: voice.displayName })}
        aria-pressed={playing}
        aria-label={playing ? `توقف ${label}` : `پخش ${label}`}
      >
        {active && p.loading ? <span className={styles.spinner} aria-hidden="true" /> : playing ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className={styles.meta}>
        <h3 className={styles.title}>{label}</h3>
        <p className={styles.sub}>
          <span className={styles.mood}>{MOOD_LABELS[voice.mood]}</span>
          <span aria-hidden="true">، </span>
          <span>{THEME_LABELS[voice.theme]}</span>
          <span aria-hidden="true">، </span>
          <span className="num">{formatDuration(voice.durationMs)}</span>
          {!compact && (
            <>
              <span aria-hidden="true">، </span>
              <time dateTime={voice.createdAt}>{formatDayMonth(voice.createdAt)}</time>
            </>
          )}
        </p>
        {voice.caption && !compact && <p className={styles.caption}>{voice.caption}</p>}
      </div>

      <div
        className={styles.wave}
        dir="ltr"
        role="slider"
        tabIndex={active ? 0 : -1}
        aria-label="موقعیت پخش"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round((active ? p.progress : 0) * 100)}
        onPointerDown={seekFromPointer}
        onKeyDown={onKey}
      >
        <Waveform
          peaks={voice.peaks}
          progress={active ? p.progress : 0}
          color={ink}
          rest={tone === 'dark' ? 'rgb(246 239 228 / 0.28)' : 'color-mix(in oklab, var(--ink) 20%, transparent)'}
          height={compact ? 44 : 64}
        />
      </div>
      {active && p.error && (
        <p className={styles.error} role="alert">
          {p.error}
        </p>
      )}
    </article>
  )
}

function hash(s: string) {
  let h = 0
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M8 5v14l11-7z" fill="currentColor" />
  </svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
  </svg>
)
