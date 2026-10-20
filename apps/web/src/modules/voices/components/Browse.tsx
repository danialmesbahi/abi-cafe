'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from 'react'
import { formatDuration, toFaDigits } from '@/lib/persian'
import { MOOD_LABELS, MOOD_TAPE } from '../constants'
import type { PublicVoice } from '../queries'
import { SECTION_NAMES, SORT_NAMES, anyHeard, inSection, matches, sectionsOf, type Section, type Sort } from '../tapes'
import { seeVoice } from '../seen'
import { nameOf, titleOf } from './TapeDeck'
import styles from './browse.module.css'

export interface Finding {
  q: string
  section: Section
  sort: Sort
}
export const START: Finding = { q: '', section: 'all', sort: 'new' }
const PAGE = 12

/**
 * «بگرد»: finding a tape among many. One search field; one row of what to look at (all, the
 * café's choices, a theme); one quiet choice of order (the newest, or the most heard); then the
 * tapes as a plain list: the guest's photo or their tape's colour, the title, whose voice, how
 * long, when; the ones this device has heard carry a tick, and (once it has heard any) the others a dot. Nothing pretends to know a
 * guest's taste: there are no accounts. A tape pressed plays at once (the recorder above takes it
 * and carries on down this same list); pressed again it pauses. A dozen at a time.
 */
export function Browse({
  all,
  heard,
  bumped,
  onPhoto,
  finding,
  setFinding,
  currentId,
  playing,
  onPlay,
}: {
  all: PublicVoice[]
  heard: ReadonlySet<string>
  /** Plays started here since the page loaded (the counts from the server are a little behind). */
  bumped: Readonly<Record<string, number>>
  onPhoto: (v: PublicVoice) => void
  finding: Finding
  setFinding: (f: Finding) => void
  currentId: string | null
  playing: boolean
  onPlay: (v: PublicVoice, from: PublicVoice[]) => void
}) {
  const sections = useMemo(() => sectionsOf(all), [all])
  // what this device has not heard is marked only once it has heard something
  const marks = heard.size > 0
  const sortable = useMemo(() => anyHeard(all), [all])
  const list = useMemo(() => inSection(all, finding.section, sortable ? finding.sort : 'new').filter((v) => matches(v, finding.q)), [all, sortable, finding])
  // a new section or order is a new shelf: the list mounts afresh and its rows are dealt in
  // (ui/SiteMotion.tsx); a search narrows the same shelf in place. «More» starts over with either,
  // in the same render, so the rows never show at the old length first.
  const shelfKey = `${finding.section}|${finding.sort}`
  const findKey = `${shelfKey}|${finding.q}`
  const [more, setMore] = useState({ key: findKey, n: PAGE })
  const shown = more.key === findKey ? more.n : PAGE
  const setShown = (f: (n: number) => number) => setMore({ key: findKey, n: f(shown) })

  // a tape counts as seen once most of its row has been on the screen (the counter's «دیده شده»)
  const shelf = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const ol = shelf.current
    if (!ol || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.voice
          if (e.isIntersecting && id) (seeVoice(id), io.unobserve(e.target))
        }
      },
      { threshold: 0.6 },
    )
    ol.querySelectorAll('[data-voice]').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [list, shown])

  return (
    <section className={styles.browse} id="shelf" aria-labelledby="browse-title">
      <h2 id="browse-title" className={styles.h2}>
        در نوارها بگرد
      </h2>

      <label className={styles.search}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="sr-only">جستجو در نوارها</span>
        <input type="search" value={finding.q} onChange={(e) => setFinding({ ...finding, q: e.target.value })} placeholder="اسم، عنوان، یا یک کلمه…" enterKeyHint="search" />
        {finding.q && (
          <button type="button" className={styles.clear} onClick={() => setFinding({ ...finding, q: '' })} aria-label="پاک کردن جستجو">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </label>

      <div className={styles.chips} role="group" aria-label="دسته‌ها">
        {sections.map((s) => (
          <button key={s} type="button" className={styles.chip} aria-pressed={finding.section === s} onClick={() => setFinding({ ...finding, section: s })}>
            {SECTION_NAMES[s]}
          </button>
        ))}
      </div>

      <div className={styles.bar}>
        <p className={styles.found} aria-live="polite">
          {toFaDigits(list.length)} نوار
          {finding.q.trim() && <> برای «{finding.q.trim()}»</>}
        </p>
        {sortable && (
          <div className={styles.sort} role="group" aria-label="ترتیب">
            {(Object.keys(SORT_NAMES) as Sort[]).map((o) => (
              <button key={o} type="button" aria-pressed={finding.sort === o} onClick={() => setFinding({ ...finding, sort: o })}>
                {SORT_NAMES[o]}
              </button>
            ))}
          </div>
        )}
      </div>

      {list.length === 0 ? (
        <p className={styles.none}>
          نواری با این مشخصات پیدا نشد.{' '}
          <button type="button" className={styles.reset} onClick={() => setFinding(START)}>
            همه نوارها را نشانم بده
          </button>
        </p>
      ) : (
        <>
          <ol key={shelfKey} ref={shelf} className={styles.list} data-reveal-kids>
            {list.slice(0, shown).map((v) => {
              const on = currentId === v.id
              const was = heard.has(v.id)
              return (
                <li key={v.id} className={styles.item} data-voice={v.id}>
                  <button
                    type="button"
                    className={styles.row}
                    data-on={on || undefined}
                    aria-pressed={on && playing}
                    onClick={() => onPlay(v, list)}
                    aria-label={`پخش نوار «${titleOf(v)}» از ${nameOf(v)}، ${MOOD_LABELS[v.mood]}${v.plays + (bumped[v.id] ?? 0) > 0 ? `، ${toFaDigits(v.plays + (bumped[v.id] ?? 0))} بار شنیده شده` : ''}${was ? '، شنیده‌ای' : marks ? '، هنوز نشنیده‌ای' : ''}`}
                  >
                    <RowFace voice={v} plays={v.plays + (bumped[v.id] ?? 0)} on={on} playing={on && playing} heard={was} marks={marks} />
                  </button>
                  {v.photo && (
                    <button type="button" className={styles.coverKey} onClick={() => onPhoto(v)} aria-label={`دیدن عکس «${titleOf(v)}» در اندازه بزرگ`}>
                      <span className={styles.zoom} aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="12" height="12">
                          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
          {list.length > shown && (
            <button type="button" className={`btn btn--ghost ${styles.more}`} onClick={() => setShown((n) => n + PAGE)}>
              نوارهای بیشتر ({toFaDigits(list.length - shown)})
            </button>
          )}
        </>
      )}
    </section>
  )
}

/** One tape in a list: its cover (the guest's photo, or their tape in its colour), title, its feeling (its colour named), whose voice, how long, how many times heard; whether this device has heard it. */
export function RowFace({
  voice,
  plays = voice.plays,
  on = false,
  playing = false,
  heard = false,
  marks = false,
}: {
  voice: PublicVoice
  plays?: number
  on?: boolean
  playing?: boolean
  heard?: boolean
  marks?: boolean
}) {
  return (
    <>
      <span className={styles.cover} style={{ '--shell': MOOD_TAPE[voice.mood] } as React.CSSProperties} data-photo={voice.photo ? '' : undefined} aria-hidden="true">
        {voice.photo ? (
          <img src={voice.photo.url} alt="" draggable={false} decoding="async" loading="lazy" />
        ) : (
          <svg viewBox="0 0 40 26" className={styles.glyph}>
            <rect x="1.2" y="1.2" width="37.6" height="23.6" rx="3.5" />
            <rect x="5" y="4.5" width="30" height="8" rx="1.5" className={styles.glyphLabel} />
            <circle cx="13.5" cy="18" r="3" />
            <circle cx="26.5" cy="18" r="3" />
          </svg>
        )}
        {on && (
          <span className={styles.eq} data-playing={playing || undefined}>
            <i />
            <i />
            <i />
          </span>
        )}
      </span>
      <span className={styles.words} aria-hidden="true">
        <span className={styles.title}>{titleOf(voice)}</span>
        <span className={styles.meta}>
          <span className={styles.feel} style={{ '--shell': MOOD_TAPE[voice.mood] } as React.CSSProperties}>
            {MOOD_LABELS[voice.mood]}
          </span>{' '}
          • {nameOf(voice)} • {on && playing ? 'در حال پخش' : formatDuration(voice.durationMs)}
          {plays > 0 && (
            <span className={styles.plays}>
              {' '}
              •{' '}
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              {toFaDigits(plays)}
            </span>
          )}
        </span>
      </span>
      {heard ? (
        <span className={styles.heard} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          شنیده‌ای
        </span>
      ) : (
        marks && <span className={styles.fresh} aria-hidden="true" title="هنوز نشنیده‌ای" />
      )}
    </>
  )
}
