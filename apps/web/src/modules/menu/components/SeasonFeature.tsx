'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { timeLeft, type SeasonVM } from '../season'
import s from './season.module.css'
import t from './seasonThemes.module.css'

export interface SeasonPick {
  slug: string
  title: string
  category: string
  art: string
  /** a drawn drink stands on its own; scene art fills a round window */
  drawn: boolean
  price?: string
  season: SeasonVM
}

const two = (n: number) => toFaDigits(String(n).padStart(2, '0'))

/** Ticks once a second (the page itself may be cached for minutes; the clock never is). */
function useNow() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

/**
 * «فقط تیرماه»: seasonal items as compact cards under the section's title. The hero stays the
 * only full-width moment of the page; there may be several seasonal items at once, so each is
 * one calm card: its month's (or season's) own print (see `seasonTheme`), the drink beside its
 * season, name and clock, and the way to the menu. When a season closes, its card is gone.
 *
 * Several at once never pile up. On a phone two or more ride a rail swiped by hand (the next
 * card peeks in, dots under it). On a desktop two or three share the row; four or more ride a
 * rail that shows it is one: the next card peeks in under a soft fade, round keys sit on the
 * rail's sides (only where it can move), a mouse can drag it, and a bar under it shows which
 * part is in view («۱ تا ۳ از ۵»).
 */
export function SeasonFeature({ picks, showPrices }: { picks: SeasonPick[]; showPrices: boolean }) {
  const now = useNow()
  const live = now === null ? picks : picks.filter((p) => timeLeft(p.season.closesAt, now))
  const rail = useRef<HTMLUListElement>(null)
  const [view, setView] = useState({ at: 0, from: 0, to: 0, start: true, end: false, off: 0, width: 1 })
  const viewRef = useRef(view)
  viewRef.current = view
  const dragged = useRef(false)

  // where the rail stands: the card at its start edge, the cards wholly in view, how much of
  // the rail lies before and inside the view, and whether it can still move either way
  const measure = useCallback(() => {
    const ul = rail.current
    if (!ul) return
    const cs = getComputedStyle(ul)
    const rtl = cs.direction === 'rtl'
    const pad = parseFloat(cs.paddingInlineStart || '0')
    const box = ul.getBoundingClientRect()
    let at = 0
    let best = Infinity
    let from = -1
    let to = -1
    Array.from(ul.children).forEach((li, i) => {
      const r = li.getBoundingClientRect()
      const d = Math.abs((rtl ? box.right - r.right : r.left - box.left) - pad)
      if (d < best) {
        best = d
        at = i
      }
      if (r.left >= box.left - 2 && r.right <= box.right + 2) {
        if (from < 0) from = i
        to = i
      }
    })
    const max = ul.scrollWidth - ul.clientWidth
    const pos = Math.abs(ul.scrollLeft)
    setView({
      at,
      from: Math.max(0, from),
      to: Math.max(0, to),
      start: pos < 4,
      end: max - pos < 4,
      off: ul.scrollWidth ? pos / ul.scrollWidth : 0,
      width: ul.scrollWidth ? ul.clientWidth / ul.scrollWidth : 1,
    })
  }, [])
  useEffect(() => {
    measure()
    const ul = rail.current
    if (!ul) return
    const ro = new ResizeObserver(measure)
    ro.observe(ul)
    return () => ro.disconnect()
  }, [measure, live.length])

  // bring card i to the rail's start edge (the rail moves; the page never does)
  const go = (i: number) => {
    const ul = rail.current
    const li = ul?.children[Math.max(0, Math.min(live.length - 1, i))] as HTMLElement | undefined
    if (!ul || !li) return
    const rtl = getComputedStyle(ul).direction === 'rtl'
    const pad = parseFloat(getComputedStyle(ul).paddingInlineStart || '0')
    const box = ul.getBoundingClientRect()
    const r = li.getBoundingClientRect()
    const delta = rtl ? r.right - (box.right - pad) : r.left - (box.left + pad)
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    ul.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' })
  }

  // a mouse can grab the rail and pull it, like a finger; a drag never opens the card under it
  const grab = (e: React.PointerEvent<HTMLUListElement>) => {
    const ul = rail.current
    if (!ul || e.pointerType !== 'mouse' || e.button !== 0 || ul.scrollWidth <= ul.clientWidth) return
    const x0 = e.clientX
    const s0 = ul.scrollLeft
    dragged.current = false
    const move = (m: PointerEvent) => {
      const dx = m.clientX - x0
      if (!dragged.current && Math.abs(dx) < 6) return
      if (!dragged.current) {
        dragged.current = true
        ul.dataset.dragging = ''
      }
      ul.scrollLeft = s0 - dx
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      if (!dragged.current) return
      delete ul.dataset.dragging
      measure()
      // settle on the card nearest the start edge
      requestAnimationFrame(() => go(viewRef.current.at))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  if (!live.length) return null
  const n = live.length
  const many = n > 1
  return (
    <div
      className={s.season}
      data-count={Math.min(n, 3)}
      data-many={n > 3 || undefined}
      data-more-start={(many && !view.start) || undefined}
      data-more-end={(many && !view.end) || undefined}
    >
      <div className={s.railBox}>
        <ul
          ref={rail}
          className={s.cards}
          aria-label="آیتم‌های فصلی"
          onScroll={measure}
          onPointerDown={grab}
          onClickCapture={(e) => {
            if (!dragged.current) return
            dragged.current = false
            e.preventDefault()
            e.stopPropagation()
          }}
        >
          {live.map((p, i) => (
            <li key={p.slug} aria-label={many ? `${toFaDigits(i + 1)} از ${toFaDigits(n)}` : undefined}>
              <Card pick={p} now={now} showPrices={showPrices} />
            </li>
          ))}
        </ul>
        {many && (
          <>
            <button type="button" className={s.sideKey} data-side="start" data-key aria-label="کارت‌های قبلی" disabled={view.start} onClick={() => go(view.at - 1)}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className={s.sideKey} data-side="end" data-key aria-label="کارت‌های بعدی" disabled={view.end} onClick={() => go(view.at + 1)}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>
      {many && (
        <div className={s.railNav}>
          {/* a phone: a dot per card, the one in view a short bar */}
          <div className={s.dots} role="group" aria-label="کارت‌های فصلی">
            {live.map((p, i) => (
              <button key={p.slug} type="button" className={s.dotKey} aria-label={`کارت ${toFaDigits(i + 1)}: ${p.title}`} aria-current={i === view.at || undefined} onClick={() => go(i)} />
            ))}
          </div>
          {/* a desktop: which part of the rail is in view, in words and as a bar */}
          <div className={s.where}>
            <span className={s.whereText}>
              {view.from === view.to ? `کارت ${toFaDigits(view.from + 1)}` : `${toFaDigits(view.from + 1)} تا ${toFaDigits(view.to + 1)}`} از {toFaDigits(n)}
            </span>
            <span className={s.whereBar} aria-hidden="true">
              <span className={s.whereThumb} style={{ '--off': view.off, '--w': view.width } as React.CSSProperties} />
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

function Card({ pick, now, showPrices }: { pick: SeasonPick; now: number | null; showPrices: boolean }) {
  const left = now === null ? null : timeLeft(pick.season.closesAt, now)
  const open = Date.parse(pick.season.opensAt)
  const close = Date.parse(pick.season.closesAt)
  const gone = now === null ? 0 : Math.min(1, Math.max(0, (now - open) / (close - open)))
  const final = left !== null && left.days < 3
  const href = `/menu?item=${encodeURIComponent(pick.slug)}`
  return (
    <article className={`${s.card} ${t.theme}`} data-theme={pick.season.theme} data-key-zone data-final={final || undefined} aria-labelledby={`season-${pick.slug}`}>
      {/* the month's (or the season's) own print, in its own frame (nothing is laid over it) */}
      <div className={s.scene} aria-hidden="true">
        <Image src={`/brand/seasons/${pick.season.theme}.webp`} alt="" fill sizes="(min-width: 900px) 40rem, 92vw" className={s.sceneImg} />
      </div>
      <div className={s.art} data-drawn={pick.drawn || undefined} aria-hidden="true">
        <Image src={pick.art} alt="" width={320} height={320} sizes="(min-width: 640px) 11rem, 8rem" className={s.img} />
      </div>

      {/* the drink and its words are one pair: season, name and clock beside the drink */}
      <div className={s.head}>
        <p className={s.kicker}>
          <span className={s.dot} aria-hidden="true" />
          آیتم فصلی
          <span className={s.sep} aria-hidden="true">
            •
          </span>
          <strong>{pick.season.label}</strong>
        </p>
        <h3 id={`season-${pick.slug}`} className={s.name}>
          <Link href={href} className={s.nameLink}>
            {pick.title}
          </Link>
        </h3>
        {pick.season.note && <p className={s.note}>{pick.season.note}</p>}

        <div className={s.clock} role="timer" aria-label={left ? `${toFaDigits(left.days)} روز و ${toFaDigits(left.hours)} ساعت مانده` : 'زمان باقی‌مانده'}>
          <span className={s.days} aria-hidden="true" suppressHydrationWarning>
            {left ? toFaDigits(left.days) : '–'}
          </span>
          <span className={s.daysLabel} aria-hidden="true">
            روز
          </span>
          <span className={s.hms} dir="ltr" aria-hidden="true" suppressHydrationWarning>
            {left ? `${two(left.hours)}:${two(left.minutes)}:${two(left.seconds)}` : '--:--:--'}
          </span>
          <span className={s.daysLabel} aria-hidden="true">
            مانده
          </span>
        </div>
      </div>

      <div className={s.body}>
        {/* the season from its first day to its last: how much of it is already gone */}
        <div className={s.track} aria-hidden="true">
          <span className={s.gone} style={{ '--gone': gone } as React.CSSProperties} suppressHydrationWarning />
        </div>
        <p className={s.never}>بعد از {pick.season.lastDay} دیگر سرو نمی‌شود.</p>

        <div className={s.foot}>
          {/* the name's link covers the whole card; this is its visible handle */}
          <span className={s.go} data-key aria-hidden="true">
            تا هست، بچشش
            <span className="arrow arrow--fwd" />
          </span>
          {showPrices && pick.price && (
            <span className={`num ${s.price}`}>
              {pick.price} <small>تومان</small>
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

/** One line for the menu's item sheet: «۱۲ روز و ۵ ساعت مانده؛ بعد از ۳۱ تیر دیگر سرو نمی‌شود.» */
export function SeasonLeft({ season }: { season: SeasonVM }) {
  const now = useNow()
  const left = now === null ? null : timeLeft(season.closesAt, now)
  return (
    <div className={s.sheetLine}>
      <strong className={s.sheetLabel}>
        <span className={s.dot} aria-hidden="true" />
        {season.label}
      </strong>
      <span suppressHydrationWarning>
        {now === null
          ? `تا ${season.lastDay}`
          : left
            ? left.days > 0
              ? `${toFaDigits(left.days)} روز و ${toFaDigits(left.hours)} ساعت مانده`
              : `فقط ${toFaDigits(left.hours)} ساعت و ${toFaDigits(left.minutes)} دقیقه مانده`
            : 'فصلش تمام شد'}
        ؛ بعد از {season.lastDay} دیگر سرو نمی‌شود.
      </span>
      {season.note && <p className={s.sheetNote}>{season.note}</p>}
    </div>
  )
}
