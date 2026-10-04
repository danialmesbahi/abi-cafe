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
 * Several at once never pile up:
 *  - a phone: two or more ride a rail swiped by hand (the next card peeks in, dots under it);
 *  - a desktop, two or three: they share the row;
 *  - a desktop, four or more: the season's deck. The card in hand lies on top, the next ones
 *    under it, turned a little, like postcards on the café's table (their own colours show at
 *    the edges, so you see at once that there are more and how many). Beside the deck the
 *    season's list names every one (its colour, drink, name, season, days left), the one in
 *    hand marked. A row, the keys under the list, a card's edge behind the top one, the arrow
 *    keys or a throw with the mouse deal the next card: the top one slides off to the side and
 *    slips under the deck while the rest move up.
 */
export function SeasonFeature({ picks, showPrices }: { picks: SeasonPick[]; showPrices: boolean }) {
  const now = useNow()
  const live = now === null ? picks : picks.filter((p) => timeLeft(p.season.closesAt, now))
  const n = live.length
  const rail = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)
  const dragged = useRef(false)

  // the deck is a desktop's (four or more); a phone keeps its rail
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = matchMedia('(min-width: 900px)')
    const sync = () => setWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  const deck = wide && n > 3

  // the deck: which card is in hand, and how the last move went (for the dealing motion)
  const [top, setTop] = useState(0)
  const [move, setMove] = useState<{ card: number; dir: 1 | -1; id: number } | null>(null)
  const deal = (to: number) => {
    if (!n) return
    const next = ((to % n) + n) % n
    if (next === top) return
    // one step forward throws the top card under the deck; one back brings the bottom one up
    const dir: 1 | -1 = next === (top + 1) % n ? 1 : next === (top - 1 + n) % n ? -1 : 1
    setMove({ card: dir === 1 ? top : next, dir, id: Date.now() })
    setTop(next)
  }
  useEffect(() => {
    if (!move) return
    const t = setTimeout(() => setMove(null), 700)
    return () => clearTimeout(t)
  }, [move])

  // the rail (a phone): which card is at its start edge
  const measure = useCallback(() => {
    const ul = rail.current
    if (!ul || deck) return
    const cs = getComputedStyle(ul)
    const rtl = cs.direction === 'rtl'
    const pad = parseFloat(cs.paddingInlineStart || '0')
    const box = ul.getBoundingClientRect()
    let best = Infinity
    let i0 = 0
    Array.from(ul.children).forEach((li, i) => {
      const r = li.getBoundingClientRect()
      const d = Math.abs((rtl ? box.right - r.right : r.left - box.left) - pad)
      if (d < best) {
        best = d
        i0 = i
      }
    })
    setAt(i0)
  }, [deck])
  useEffect(() => {
    measure()
    const ul = rail.current
    if (!ul) return
    const ro = new ResizeObserver(measure)
    ro.observe(ul)
    return () => ro.disconnect()
  }, [measure, n])

  // bring card i to the rail's start edge (the rail moves; the page never does)
  const go = (i: number) => {
    const ul = rail.current
    const li = ul?.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined
    if (!ul || !li) return
    const rtl = getComputedStyle(ul).direction === 'rtl'
    const pad = parseFloat(getComputedStyle(ul).paddingInlineStart || '0')
    const box = ul.getBoundingClientRect()
    const r = li.getBoundingClientRect()
    const delta = rtl ? r.right - (box.right - pad) : r.left - (box.left + pad)
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    ul.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' })
  }

  // a mouse (or a finger on a big tablet) can throw the top card aside; a throw never opens it
  const grab = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!deck || e.button !== 0) return
    const x0 = e.clientX
    dragged.current = false
    const up = (u: PointerEvent) => {
      window.removeEventListener('pointerup', up)
      const dx = u.clientX - x0
      if (Math.abs(dx) < 40) return
      dragged.current = true
      // the cards lie right to left: a throw to the left deals the next one
      deal(dx < 0 ? top + 1 : top - 1)
    }
    window.addEventListener('pointerup', up)
  }

  if (!n) return null
  const many = n > 1
  const daysLeft = (p: SeasonPick) => {
    const left = now === null ? null : timeLeft(p.season.closesAt, now)
    return left ? (left.days > 0 ? `${toFaDigits(left.days)} روز` : 'امروز آخر') : '–'
  }
  return (
    <div className={s.season} data-count={Math.min(n, 3)} data-many={n > 3 || undefined} data-deck={deck || undefined}>
      <ul
        ref={rail}
        className={s.cards}
        aria-label="آیتم‌های فصلی"
        aria-roledescription={deck ? 'دسته کارت' : undefined}
        tabIndex={deck ? 0 : undefined}
        onScroll={measure}
        onPointerDown={grab}
        onKeyDown={(e) => {
          if (!deck) return
          if (e.key === 'ArrowLeft') deal(top + 1)
          else if (e.key === 'ArrowRight') deal(top - 1)
          else return
          e.preventDefault()
        }}
        onClickCapture={(e) => {
          if (!dragged.current) return
          dragged.current = false
          e.preventDefault()
          e.stopPropagation()
        }}
      >
        {live.map((p, i) => {
          const pos = (i - top + n) % n
          const moving = move?.card === i ? move : null
          return (
            <li
              key={p.slug}
              data-pos={n > 3 ? Math.min(pos, 3) : undefined}
              data-deal={moving ? (moving.dir === 1 ? 'out' : 'in') : undefined}
              aria-label={many ? `${toFaDigits(i + 1)} از ${toFaDigits(n)}` : undefined}
              inert={deck && pos > 0 ? true : undefined}
              onClick={deck && pos > 0 ? () => deal(i) : undefined}
            >
              <Card pick={p} now={now} showPrices={showPrices} />
            </li>
          )
        })}
      </ul>

      {/* a desktop's deck: the season's list beside it, every card named, the one in hand marked */}
      {n > 3 && (
        <nav className={s.index} aria-label="فهرست آیتم‌های فصلی">
          <p className={s.indexHead}>
            آیتم‌های فصلی <span>• {toFaDigits(n)} تا</span>
          </p>
          <ol className={s.indexList}>
            {live.map((p, i) => (
              <li key={p.slug}>
                <button type="button" className={s.row} aria-current={i === top || undefined} onClick={() => deal(i)}>
                  <span className={`${s.swatch} ${t.theme}`} data-theme={p.season.theme} aria-hidden="true">
                    <Image src={p.art} alt="" width={64} height={64} sizes="2.5rem" />
                  </span>
                  <span className={s.rowText}>
                    <strong>{p.title}</strong>
                    <small>{p.season.label}</small>
                  </span>
                  <span className={s.rowLeft} suppressHydrationWarning>
                    {daysLeft(p)}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className={s.indexFoot}>
            <button type="button" className={s.pageKey} data-key aria-label="کارت قبلی" onClick={() => deal(top - 1)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className={s.whereText} aria-live="polite">
              {toFaDigits(top + 1)} از {toFaDigits(n)}
            </span>
            <button type="button" className={s.pageKey} data-key aria-label="کارت بعدی" onClick={() => deal(top + 1)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </nav>
      )}

      {/* a phone: a dot per card, the one in view a short bar */}
      {many && (
        <div className={s.dots} role="group" aria-label="کارت‌های فصلی">
          {live.map((p, i) => (
            <button key={p.slug} type="button" className={s.dotKey} aria-label={`کارت ${toFaDigits(i + 1)}: ${p.title}`} aria-current={i === at || undefined} onClick={() => go(i)} />
          ))}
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
    <article className={`${s.card} ${t.theme} lift-card lift-card--shine`} data-theme={pick.season.theme} data-key-zone data-final={final || undefined} aria-labelledby={`season-${pick.slug}`}>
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
