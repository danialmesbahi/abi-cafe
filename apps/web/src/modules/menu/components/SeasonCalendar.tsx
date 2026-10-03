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
  /** a drawn drink stands on a tiled plate; scene art fills the frame */
  drawn: boolean
  price?: string
  season: SeasonVM
}

const pad = (n: number) => toFaDigits(String(n).padStart(2, '0'))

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
 * «فقط تیرماه»: seasonal items as pages of a Persian wall calendar, torn off one by one. Each
 * sheet counts down to the moment its season closes for good; when it does, the sheet is gone.
 */
export function SeasonCalendar({ picks, showPrices }: { picks: SeasonPick[]; showPrices: boolean }) {
  const now = useNow()
  const live = now === null ? picks : picks.filter((p) => timeLeft(p.season.closesAt, now))
  if (!live.length) return null
  return (
    <div className={s.calendars}>
      {live.map((p) => (
        <Sheet key={p.slug} pick={p} now={now} showPrices={showPrices} />
      ))}
    </div>
  )
}

function Sheet({ pick, now, showPrices }: { pick: SeasonPick; now: number | null; showPrices: boolean }) {
  const left = now === null ? null : timeLeft(pick.season.closesAt, now)
  const units = [
    { v: left?.days, label: 'روز' },
    { v: left?.hours, label: 'ساعت' },
    { v: left?.minutes, label: 'دقیقه' },
    { v: left?.seconds, label: 'ثانیه' },
  ]
  const lastDays = left !== null && left.days < 3
  return (
    <article className={s.card} data-last={lastDays || undefined} aria-labelledby={`season-${pick.slug}`}>
      <div className={s.art} data-drawn={pick.drawn || undefined}>
        <span className={s.plate}>
          <Image src={pick.art} alt="" width={420} height={420} sizes="(min-width: 960px) 26rem, 80vw" />
        </span>
      </div>

      <div className={s.sheet}>
        <span className={s.rings} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <header className={s.band}>
          <span className={s.bandKicker}>آیتم فصلی</span>
          <strong className={s.bandLabel}>{pick.season.label}</strong>
        </header>
        <div className={s.body}>
          <p className={s.cat}>{pick.category}</p>
          <h3 id={`season-${pick.slug}`} className={s.name}>
            {pick.title}
          </h3>
          {pick.season.note && <p className={s.note}>{pick.season.note}</p>}

          <div className={s.clock} role="timer" aria-label={left ? `${toFaDigits(left.days)} روز و ${toFaDigits(left.hours)} ساعت مانده` : 'زمان باقی‌مانده'}>
            {units.map((u) => (
              <span key={u.label} className={s.unit} aria-hidden="true">
                <span className={s.digits} suppressHydrationWarning>
                  {u.v === undefined ? '--' : pad(u.v)}
                </span>
                <span className={s.unitLabel}>{u.label}</span>
              </span>
            ))}
          </div>
          <p className={s.last}>
            {lastDays ? 'روزهای آخر است. ' : ''}بعد از <strong>{pick.season.lastDay}</strong> دیگر سرو نمی‌شود، هیچ‌وقت.
          </p>

          <div className={s.foot}>
            <Link href={`/menu?item=${encodeURIComponent(pick.slug)}`} className={s.go}>
              تا تمام نشده، بچشش
              <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
            {showPrices && pick.price && (
              <span className={`num ${s.price}`}>
                {pick.price} <small>تومان</small>
              </span>
            )}
          </div>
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
    <div className={s.left}>
      <strong className={s.leftLabel}>{season.label}</strong>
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
      {season.note && <p className={s.leftNote}>{season.note}</p>}
    </div>
  )
}
