'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ChalkNote } from '@/modules/site/components/ChalkNote'
import styles from './menuHero.module.css'

export type Daypart = 'morning' | 'noon' | 'evening' | 'night'

/** The drink served on the table at each hour (public/brand/table/<slug>.webp). */
export const TABLE_CUP: Record<Daypart, string> = {
  morning: 'cappuccino',
  noon: 'iced-latte',
  evening: 'karak',
  night: 'hot-chocolate',
}

/**
 * «میز آبی»: the café table seen from above, small and quiet. The drink of this hour stands on it
 * (a cappuccino with a whale in its foam in the morning, an iced latte at noon, karak in the late
 * afternoon, a hot chocolate at night when the table turns navy under a lamp) with a few beans and the
 * dhow stamp beside it; the words sit on the open table. It is shorter than a screen, so the menu's
 * bar and the first drinks already show under it. The cup is served once the guest's hour is known
 * (the HTML stays cacheable) and turns a little as the page scrolls. Only transforms and opacity move.
 */
export interface DayMeal {
  key: string
  label: string
  hours: string
  open: boolean
}

export function MenuHero({
  part,
  hello,
  announcement,
  meals = [],
  onMeal,
}: {
  part: Daypart | null
  hello: string
  announcement?: string | null
  /** the day's meals with their hours (breakfast, the café all day, dinner); empty when the kitchen has none */
  meals?: DayMeal[]
  onMeal?: (key: string) => void
}) {
  const ref = useRef<HTMLElement>(null)

  // The scroll writes one CSS variable per frame, at most.
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let visible = true
    const apply = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      el.style.setProperty('--s', Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))).toFixed(3))
    }
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(apply)
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      kick()
    })
    io.observe(el)
    addEventListener('scroll', kick, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener('scroll', kick)
      cancelAnimationFrame(raf)
    }
  }, [])

  const cup = part ? TABLE_CUP[part] : null

  return (
    <header ref={ref} className={styles.table} data-part={part ?? undefined}>
      <span className={styles.lamp} aria-hidden="true" />
      <div className={`wrap ${styles.scene}`}>
        <div className={styles.words}>
          <p className={styles.hello} aria-live="polite">
            {hello}
            <span aria-hidden="true"> ☼</span>
          </p>
          <h1 className={styles.title}>منوی آبی</h1>
          <p className={styles.line}>بنشین، نگاه کن، روی سینی بچین؛ آخر کار سینی را به باریستا نشان بده.</p>
          {meals.length > 0 && (
            <ul className={styles.day} aria-label="وعده‌های امروز">
              {meals.map((m) => (
                <li key={m.key}>
                  <button type="button" className={styles.meal} data-open={m.open || undefined} data-meal={m.key} onClick={() => onMeal?.(m.key)}>
                    <MealMark meal={m.key} />
                    <span>
                      <b>{m.label}</b>
                      <small>{m.hours}</small>
                    </span>
                    {m.open && m.key !== 'always' && <em>الان</em>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.spot} aria-hidden="true">
          <Image className={styles.beans} src="/brand/table/beans.webp" alt="" width={300} height={283} sizes="80px" />
          <Image className={styles.coaster} src="/brand/table/coaster.webp" alt="" width={291} height={300} sizes="70px" />
          {/* The cup waits for the guest's hour; its place is kept so nothing moves when it is served. */}
          {cup && (
            <span key={cup} className={styles.cup}>
              <Image src={`/brand/table/${cup}.webp`} alt="" width={1100} height={1100} sizes="(min-width: 900px) 340px, 40vw" priority />
              <svg className={styles.steam} viewBox="0 0 100 100">
                <path d="M40 70c-8-10 10-14 2-26s8-16 4-24" />
                <path d="M56 74c-6-10 12-14 4-26s6-16 2-22" />
                <path d="M48 60c-6-8 8-12 2-20" />
              </svg>
            </span>
          )}
        </div>

        {announcement && (
          <div className={styles.note}>
            <ChalkNote text={announcement} />
          </div>
        )}
      </div>
    </header>
  )
}

/** The day's signs: the sun on the horizon (breakfast), a cup (the café), a bowl (lunch), the moon over a plate (dinner). */
function MealMark({ meal }: { meal: string }) {
  const p = { width: 26, height: 26, viewBox: '0 0 40 40', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (meal === 'breakfast')
    return (
      <svg {...p}>
        <path d="M6 27h28M12 27a8 8 0 0 1 16 0M20 10v4M9 15l3 3M31 15l-3 3" />
      </svg>
    )
  if (meal === 'lunch')
    return (
      <svg {...p}>
        <path d="M7 20h26a13 9 0 0 1-26 0zM13 33h14M17 14c-1.5-2 1.5-3 0-5M23 14c-1.5-2 1.5-3 0-5" />
      </svg>
    )
  if (meal === 'dinner')
    return (
      <svg {...p}>
        <path d="M27 21a8 8 0 0 1-10-10 8 8 0 1 0 10 10zM7 33h26M12 33c0-4 3-6 8-6s8 2 8 6" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M9 17h18v6a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8zM27 19h2a3 3 0 0 1 0 6h-2M15 12c-1.5-2 1.5-3 0-5M21 12c-1.5-2 1.5-3 0-5" />
    </svg>
  )
}
