'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { timeLeft, type SeasonVM } from '../season'
import { SeasonLayer } from './SeasonLayer'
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
/** how long each card stays before the next (and how long a touch holds it) */
const AUTO_MS = 6500
const HOLD_MS = 12000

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
 * one card decorated for its month (or season, see `seasonTheme`): its garland hung across the
 * top between two corner sprigs, its things sitting on the edge of an empty panel and a fan of
 * its leaves behind it; in the panel, nothing but the drink beside its season, name and clock,
 * and the way to the menu. When a season closes, its card is gone.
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

  // the season turns over by itself: every few seconds the next card (the deck deals, the rail
  // slides). It waits while the mouse is over it, while a key inside has focus, while it is off
  // screen or the tab is hidden, for a while after a finger touches it, and never moves with
  // reduced motion. Nothing to press: the rows (the dots on a phone) and the card's edges still
  // deal by hand.
  const box = useRef<HTMLDivElement>(null)
  const [still, setStill] = useState(true)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [seen, setSeen] = useState(false)
  const [awake, setAwake] = useState(true)
  const touchedAt = useRef(0)
  useEffect(() => {
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches)
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([en]) => setSeen(Boolean(en?.isIntersecting)), { threshold: 0.4 })
    io.observe(el)
    const vis = () => setAwake(!document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [n])
  const running = n > 1 && (deck || !wide) && !still && !hover && !focus && seen && awake
  const next = useRef(() => {})
  next.current = () => (deck ? deal(top + 1) : go(at + 1 >= n ? 0 : at + 1))
  useEffect(() => {
    if (!running) return
    const wait = Math.max(AUTO_MS, touchedAt.current + HOLD_MS - Date.now())
    const t = setTimeout(() => next.current(), wait)
    return () => clearTimeout(t)
  }, [running, top, at, deck])

  if (!n) return null
  const many = n > 1
  const daysLeft = (p: SeasonPick) => {
    const left = now === null ? null : timeLeft(p.season.closesAt, now)
    return left ? (left.days > 0 ? `${toFaDigits(left.days)} روز` : 'امروز آخر') : '–'
  }
  return (
    <div
      ref={box}
      className={s.season}
      data-count={Math.min(n, 3)}
      data-many={n > 3 || undefined}
      data-deck={deck || undefined}
      data-running={running || undefined}
      style={{ '--auto': `${AUTO_MS}ms` } as React.CSSProperties}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') touchedAt.current = Date.now()
      }}
      onFocus={(e) => setFocus(e.target !== e.currentTarget && (e.target as HTMLElement).matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false)
      }}
    >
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
            <span className={s.indexTitle}>این فصل در آبی</span>
            <span className={s.indexCount}>{toFaDigits(n)} آیتم</span>
          </p>
          <ol className={s.indexList}>
            {live.map((p, i) => (
              <li key={p.slug}>
                {/* each row wears its card's own colours; the one in hand is lit, and a thin
                    line under it fills until the next card comes */}
                <button type="button" className={`${s.row} ${t.theme}`} data-theme={p.season.theme} aria-current={i === top || undefined} onClick={() => deal(i)}>
                  <span className={s.swatch} aria-hidden="true" data-tide-on="ink">
                    <Image src={p.art} alt="" width={96} height={96} sizes="3rem" />
                  </span>
                  <span className={s.rowText}>
                    <strong>{p.title}</strong>
                    <small>{p.season.label}</small>
                  </span>
                  <span className={s.rowLeft} suppressHydrationWarning>
                    {daysLeft(p)}
                  </span>
                  {i === top && <span key={top} className={s.rowTime} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* a phone: a dot per card, the one in view a short bar */}
      {many && (
        <div className={s.dots} role="group" aria-label="کارت‌های فصلی">
          {live.map((p, i) => (
            <button key={i === at ? `${p.slug}-${at}` : p.slug} type="button" className={s.dotKey} aria-label={`کارت ${toFaDigits(i + 1)}: ${p.title}`} aria-current={i === at || undefined} onClick={() => go(i)} />
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * The decorations part a little from the panel, like the hero's layers: under the mouse they
 * follow the pointer across the card; on a phone they shift as the card travels up the screen.
 * Writes two CSS variables (--tx, --ty, from -1 to 1) per frame at most, and only while the card
 * is on screen.
 */
function useDepth(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches
    let raf = 0
    let visible = false
    let tx = 0
    let ty = 0
    const apply = () => {
      raf = 0
      if (!mouse) {
        const r = el.getBoundingClientRect()
        ty = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2)))
      }
      el.style.setProperty('--tx', tx.toFixed(3))
      el.style.setProperty('--ty', ty.toFixed(3))
    }
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(apply)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width) * 2 - 1
      ty = ((e.clientY - r.top) / r.height) * 2 - 1
      kick()
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      kick()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      kick()
    })
    io.observe(el)
    if (mouse) {
      el.addEventListener('pointermove', onMove, { passive: true })
      el.addEventListener('pointerleave', onLeave)
    } else addEventListener('scroll', kick, { passive: true })
    return () => {
      io.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      removeEventListener('scroll', kick)
      cancelAnimationFrame(raf)
    }
  }, [ref])
}

function Card({ pick, now, showPrices }: { pick: SeasonPick; now: number | null; showPrices: boolean }) {
  const left = now === null ? null : timeLeft(pick.season.closesAt, now)
  const open = Date.parse(pick.season.opensAt)
  const close = Date.parse(pick.season.closesAt)
  const gone = now === null ? 0 : Math.min(1, Math.max(0, (now - open) / (close - open)))
  const final = left !== null && left.days < 3
  const href = `/menu?item=${encodeURIComponent(pick.slug)}`
  const theme = pick.season.theme
  const ref = useRef<HTMLElement>(null)
  useDepth(ref)
  return (
    <article ref={ref} className={`${s.card} ${t.theme} lift-card lift-card--shine`} data-theme={theme} data-key-zone data-final={final || undefined} aria-labelledby={`season-${pick.slug}`}>
      {/* the month's (or the season's) decorations around the card's edges: a fan of leaves and
          two sprigs at the bottom corners behind the panel, then (after the panel) the garland,
          the top corner sprigs, its things on the panel's edge and the bottom strip in front of
          it; the panel itself stays empty for the drink and the words */}
      <SeasonLayer theme={theme} piece="back" className={s.back} />
      <SeasonLayer theme={theme} piece="corner" className={s.foot1} />
      <SeasonLayer theme={theme} piece="corner" className={s.foot2} />
      <div className={s.panel}>
        {/* the season's word on its ribbon, across the top of the panel */}
        <p className={s.kicker}>
          <span className={s.dot} aria-hidden="true" />
          {/* a narrow card says only its season on the ribbon (the words stay for screen readers) */}
          <span className={s.kickWord}>
            آیتم فصلی
            <span className={s.sep} aria-hidden="true">
              •
            </span>
          </span>
          <strong>{pick.season.label}</strong>
        </p>
        <div className={s.art} data-drawn={pick.drawn || undefined} aria-hidden="true" data-tide-on="ink">
          <Image src={pick.art} alt="" width={320} height={320} sizes="(min-width: 640px) 11rem, 8rem" className={s.img} />
        </div>

        {/* the drink and its name are one pair; the clock runs underneath */}
        <div className={s.head}>
          <h3 id={`season-${pick.slug}`} className={s.name}>
            <Link href={href} className={s.nameLink}>
              {pick.title}
            </Link>
          </h3>
          {pick.season.note && <p className={s.note}>{pick.season.note}</p>}
        </div>

        <div className={s.body}>
          {/* the clock: days, hours, minutes and seconds side by side in one little frame */}
          <div className={s.clock} role="timer" aria-label={left ? `${toFaDigits(left.days)} روز و ${toFaDigits(left.hours)} ساعت مانده` : 'زمان باقی‌مانده'}>
            {(
              [
                [left ? toFaDigits(left.days) : '–', 'روز'],
                [left ? two(left.hours) : '--', 'ساعت'],
                [left ? two(left.minutes) : '--', 'دقیقه'],
                [left ? two(left.seconds) : '--', 'ثانیه'],
              ] as const
            ).map(([n, unit], i) => (
              <span key={unit} className={s.unit} data-days={i === 0 || undefined} aria-hidden="true">
                <b suppressHydrationWarning>{n}</b>
                <small>{unit}</small>
              </span>
            ))}
          </div>
          {/* the season from its first day to its last: how much of it is already gone */}
          <div className={s.track} aria-hidden="true">
            <span className={s.gone} style={{ '--gone': gone } as React.CSSProperties} suppressHydrationWarning />
          </div>
          <p className={s.never}>بعد از {pick.season.lastDay} دیگر سرو نمی‌شود.</p>

          <div className={s.foot}>
            {/* the name's link covers the whole card; this is its visible handle */}
            <Button as="span" className={s.go} aria-hidden="true">
              تا هست، بچشش
              <span className="arrow arrow--fwd" />
            </Button>
            {showPrices && pick.price && (
              <span className={`num ${s.price}`}>
                {pick.price} <small>تومان</small>
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={s.trim} aria-hidden="true">
        <SeasonLayer theme={theme} piece="garland" className={s.garland} />
        <SeasonLayer theme={theme} piece="corner" className={`${s.corner} ${s.cornerR}`} />
        <SeasonLayer theme={theme} piece="corner" className={`${s.corner} ${s.cornerL}`} />
        <SeasonLayer theme={theme} piece="perch" className={s.perch} />
        <SeasonLayer theme={theme} piece="strip" className={s.strip} />
      </div>
    </article>
  )
}

/**
 * The homepage's seasonal card made small, for the menu's «فقط این فصل» line: the same frame in
 * its month's colours and the same decorations in the same layers (the fan and the bottom sprigs
 * behind the panel; the garland between the two top sprigs, its things on the panel's edge and
 * the bottom strip in front), only on a lower crown and floor. In the stitched panel, as on the
 * big card: the name with the season on its ribbon and its last day on the start side, the drink
 * at the end. The whole card opens the item.
 */
export function SeasonTile({ theme, title, label, lastDay, art, drawn, onOpen }: { theme: SeasonVM['theme']; title: string; label: string; lastDay: string; art: React.ReactNode; drawn: boolean; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  useDepth(ref)
  return (
    <button ref={ref} type="button" className={`${s.card} ${s.tile} ${t.theme} lift-card lift-card--shine`} data-theme={theme} onClick={onOpen}>
      <SeasonLayer theme={theme} piece="back" className={s.back} />
      <SeasonLayer theme={theme} piece="corner" className={s.foot1} />
      <SeasonLayer theme={theme} piece="corner" className={s.foot2} />
      <span className={s.tilePanel}>
        <span className={s.tileWords}>
          <b>{title}</b>
          <span className={s.tileRibbon}>
            <span className={s.dot} aria-hidden="true" />
            {label}
          </span>
          <small>تا {lastDay}</small>
        </span>
        <span className={s.tileArt} data-drawn={drawn || undefined} aria-hidden="true" data-tide-on="ink">
          {art}
        </span>
      </span>
      <span className={s.trim} aria-hidden="true">
        <SeasonLayer theme={theme} piece="garland" className={s.garland} />
        <SeasonLayer theme={theme} piece="corner" className={`${s.corner} ${s.cornerR}`} />
        <SeasonLayer theme={theme} piece="corner" className={`${s.corner} ${s.cornerL}`} />
        <SeasonLayer theme={theme} piece="perch" className={s.perch} />
        <SeasonLayer theme={theme} piece="strip" className={s.strip} />
      </span>
    </button>
  )
}

/** A menu item card (ItemCard) that is seasonal wears its month: this class on the card gives it
 *  the frame and the stitched panel in the month's colours (season.module.css, .item). */
export const seasonCardClass = `${s.item} ${t.theme} lift-card--shine`

/** The same on the menu's horizontal cards (ItemRow): the month on the very make of every other
 *  card there, its dress laid lightly over the rim (season.module.css, .flat). */
export const seasonRowClass = `${seasonCardClass} ${s.flat}`

/** Every other menu item card wears the same frame and stitched panel in the café's own blue
 *  (theme «house»), without a season's decorations or the warm light that passes over a special card. */
export const houseCardClass = `${s.item} ${t.theme}`

/** The seasonal card's decorations on a menu item card, from the same pieces and in the same
 *  layers as the homepage card: the fan and the bottom sprigs behind the panel, the garland
 *  between the two top sprigs and the strip along the bottom in front of it. */
export function SeasonDress({ theme }: { theme: SeasonVM['theme'] }) {
  return (
    <>
      <SeasonLayer theme={theme} piece="back" className={s.back} />
      <SeasonLayer theme={theme} piece="corner" className={s.foot1} />
      <SeasonLayer theme={theme} piece="corner" className={s.foot2} />
      <span className={s.trim} aria-hidden="true">
        <SeasonLayer theme={theme} piece="garland" className={s.garland} />
        <SeasonLayer theme={theme} piece="corner" className={`${s.corner} ${s.cornerR}`} />
        <SeasonLayer theme={theme} piece="corner" className={`${s.corner} ${s.cornerL}`} />
        <SeasonLayer theme={theme} piece="strip" className={s.strip} />
      </span>
    </>
  )
}

/** The season's word on its ribbon with the red signal, as on the big card. */
export function SeasonRibbon({ label }: { label: string }) {
  return (
    <span className={s.itemRibbon}>
      <span className={s.dot} aria-hidden="true" />
      {label}
    </span>
  )
}

/** One line for the menu's item sheet:«۱۲ روز و ۵ ساعت مانده؛ بعد از ۳۱ تیر دیگر سرو نمی‌شود.» */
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
