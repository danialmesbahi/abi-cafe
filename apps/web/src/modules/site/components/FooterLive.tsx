'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { SiteSetting } from '@/payload-types'
import { Press } from '@/ui/Press'
import { clockFa } from './footerHours'
import styles from './footer.module.css'

type Hours = NonNullable<SiteSetting['hours']>
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

/** Bushehr's clock: weekday name (en) and minutes since midnight. */
function tehranNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tehran',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return {
    day: get('weekday'),
    min: Number(get('hour')) * 60 + Number(get('minute')),
  }
}
const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0)
}

/** One line on whether the café is open right now, from the hours the manager entered. */
function statusLine(hours: Hours): { open: boolean; text: string } | null {
  if (!hours.length) return null
  const { day, min } = tehranNow()
  const today = hours.find((h) => h.days?.includes(day as Hours[number]['days'][number]))
  if (today) {
    const opens = toMin(today.opens)
    const closes = toMin(today.closes) <= opens ? toMin(today.closes) + 1440 : toMin(today.closes)
    if (min >= opens && min < closes) {
      const left = closes - min
      return left <= 60 ? { open: true, text: `باز است؛ ${toFaDigits(left)} دقیقه تا بستن` } : { open: true, text: `الان باز است، تا ${clockFa(today.closes)}` }
    }
    if (min < opens)
      return {
        open: false,
        text: `الان بسته است؛ ${clockFa(today.opens)} باز می‌کنیم`,
      }
  }
  const next = WEEK[(WEEK.indexOf(day as (typeof WEEK)[number]) + 1) % 7]
  const tomorrow = hours.find((h) => h.days?.includes(next as Hours[number]['days'][number]))
  return {
    open: false,
    text: tomorrow ? `الان بسته است؛ فردا ${clockFa(tomorrow.opens)} می‌بینیمت` : 'امروز بسته است',
  }
}

/**
 * The footer itself: the café's ceiling, lit by day and dark after sunset like the hero's sky
 * (same hours as HarborHero; `?sky=night` previews it). Only a data attribute changes.
 */
export function FooterRoom({ children }: { children: ReactNode }) {
  const [night, setNight] = useState(false)
  useEffect(() => {
    const read = () => {
      const forced = new URLSearchParams(location.search).get('sky')
      if (forced) return setNight(forced === 'night')
      const h = Math.floor(tehranNow().min / 60)
      setNight(h >= 19 || h < 5)
    }
    read()
    const t = setInterval(read, 5 * 60_000)
    return () => clearInterval(t)
  }, [])
  return (
    <footer className={styles.footer} data-sky={night ? 'night' : 'day'}>
      {children}
    </footer>
  )
}

/** «Open now, until 11 pm»: computed in the browser so the cached page is never stale. */
export function OpenNow({ hours }: { hours: Hours }) {
  const [s, setS] = useState<ReturnType<typeof statusLine>>(null)
  useEffect(() => {
    setS(statusLine(hours))
    const t = setInterval(() => setS(statusLine(hours)), 60_000)
    return () => clearInterval(t)
  }, [hours])
  return (
    <p className={styles.status} aria-live="polite">
      {s && (
        <>
          <span className={styles.dot} data-open={s.open} aria-hidden="true" />
          {s.text}
        </>
      )}
    </p>
  )
}

/** The whale-tail necklace looped over the whale's snout: pull it and the page goes back up. */
export function Pendant() {
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <Press
      ref={ref}
      className={styles.pendant}
      aria-label="برگرد به بالای صفحه"
      title="برگرد به بالا"
      onClick={() => {
        ref.current?.setAttribute('data-pulled', '')
        setTimeout(() => ref.current?.removeAttribute('data-pulled'), 600)
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
      }}
    >
      <span className={styles.cord} aria-hidden="true" />
      <img src="/brand/footer/pendant.webp" alt="" width={132} height={269} loading="lazy" decoding="async" />
    </Press>
  )
}
