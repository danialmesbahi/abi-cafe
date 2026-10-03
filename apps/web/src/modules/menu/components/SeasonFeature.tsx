'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { timeLeft, type SeasonVM } from '../season'
import s from './season.module.css'

export interface SeasonPick {
  slug: string
  title: string
  category: string
  art: string
  /** a drawn drink stands on the painted ground; scene art fills the frame */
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
 * «فقط تیرماه» on the café's own wall: a seasonal item hangs as the exhibit of the moment, a
 * painting in a black frame with a white mat under a spotlight, like the portraits in the café.
 * Its gallery label says how long the season has left; once it closes, the frame comes down.
 */
export function SeasonFeature({ picks, showPrices }: { picks: SeasonPick[]; showPrices: boolean }) {
  const now = useNow()
  const live = now === null ? picks : picks.filter((p) => timeLeft(p.season.closesAt, now))
  if (!live.length) return null
  return (
    <div className={s.exhibits}>
      {live.map((p, i) => (
        <Exhibit key={p.slug} pick={p} now={now} showPrices={showPrices} ground={GROUNDS[i % GROUNDS.length]!} />
      ))}
    </div>
  )
}

/** the painted grounds of the café's portrait wall */
const GROUNDS = ['saffron', 'blue', 'vermilion'] as const

function Exhibit({ pick, now, showPrices, ground }: { pick: SeasonPick; now: number | null; showPrices: boolean; ground: (typeof GROUNDS)[number] }) {
  const left = now === null ? null : timeLeft(pick.season.closesAt, now)
  const open = Date.parse(pick.season.opensAt)
  const close = Date.parse(pick.season.closesAt)
  const gone = now === null ? 0 : Math.min(1, Math.max(0, (now - open) / (close - open)))
  const final = left !== null && left.days < 3
  return (
    <article className={s.exhibit} data-final={final || undefined} aria-labelledby={`season-${pick.slug}`}>
      <Link href={`/menu?item=${encodeURIComponent(pick.slug)}`} className={s.frame} data-ground={ground} data-drawn={pick.drawn || undefined} tabIndex={-1} aria-hidden="true">
        <span className={s.mat}>
          <span className={s.canvas}>
            <Image src={pick.art} alt="" width={520} height={520} sizes="(min-width: 860px) 30rem, 78vw" />
          </span>
        </span>
      </Link>

      <div className={s.label}>
        <p className={s.tag}>
          <span className={s.dot} aria-hidden="true" />
          آیتم فصلی
          <span className={s.sep}>•</span>
          <strong>{pick.season.label}</strong>
        </p>
        <h3 id={`season-${pick.slug}`} className={s.name}>
          {pick.title}
        </h3>
        <p className={s.cat}>{pick.category}</p>
        {pick.season.note && <p className={s.note}>{pick.season.note}</p>}

        <div className={s.time}>
          <div className={s.left} role="timer" aria-label={left ? `${toFaDigits(left.days)} روز و ${toFaDigits(left.hours)} ساعت مانده` : 'زمان باقی‌مانده'}>
            <span className={s.days} suppressHydrationWarning>
              {left ? toFaDigits(left.days) : '–'}
            </span>
            <span className={s.unit}>روز</span>
            <span className={s.clock} dir="ltr" suppressHydrationWarning aria-hidden="true">
              {left ? `${two(left.hours)}:${two(left.minutes)}:${two(left.seconds)}` : '--:--:--'}
            </span>
            <span className={s.unit}>مانده</span>
          </div>
          {/* the season, from its first day to its last: how much of it is already gone */}
          <div className={s.track} aria-hidden="true">
            <span className={s.gone} style={{ '--gone': gone } as React.CSSProperties} suppressHydrationWarning />
          </div>
          <p className={s.ends}>
            <span>{pick.season.firstDay}</span>
            <span>{pick.season.lastDay}</span>
          </p>
          <p className={s.never}>بعد از {pick.season.lastDay} دیگر سرو نمی‌شود، هیچ‌وقت.</p>
        </div>

        <div className={s.foot}>
          <Link href={`/menu?item=${encodeURIComponent(pick.slug)}`} className={s.go}>
            تا هست، بچشش
            <span className="arrow arrow--fwd" aria-hidden="true" />
          </Link>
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
