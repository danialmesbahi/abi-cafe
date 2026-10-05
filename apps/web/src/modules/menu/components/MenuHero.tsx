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
 * The whole day on one table, each a layer of its own (public/brand/table/<name>.webp): a Persian
 * breakfast with honey and jam, tea with mint, dates, the café's dinner (a ciabatta sandwich, pasta
 * with its napkin and fork, a salad), a candle, the beans and the dhow stamp. `d` is how far a layer drifts with the pointer and the scroll
 * (near things move more), so the table has depth.
 */
const LAYERS = [
  { name: 'breakfast', w: 300, h: 289, d: 1.2 },
  { name: 'honey', w: 300, h: 196, d: 0.8 },
  { name: 'tea', w: 300, h: 269, d: 1 },
  { name: 'dates', w: 300, h: 296, d: 0.7 },
  { name: 'sandwich', w: 300, h: 232, d: 1.1 },
  { name: 'pasta', w: 300, h: 240, d: 1.3 },
  { name: 'salad', w: 300, h: 252, d: 0.9 },
  { name: 'candle', w: 300, h: 231, d: 0.9 },
  { name: 'beans', w: 300, h: 283, d: 0.6 },
  { name: 'coaster', w: 291, h: 300, d: 0.5 },
] as const

/**
 * «میز آبی»: the café table seen from above, with the whole day on it: breakfast, tea and dates, the
 * drink of this hour in the middle (a cappuccino with a whale in its foam in the morning, an iced latte
 * at noon, karak in the late afternoon, a hot chocolate at night when the table turns navy under a
 * lamp), and the café's dinner (pasta, a ciabatta sandwich, a salad) with a candle. Each thing is a layer that drifts a little with the pointer and the
 * scroll. The words sit on the open table. The cup is served once the guest's hour is known (the HTML
 * stays cacheable). Only transforms and opacity move.
 */
export function MenuHero({ part, hello, announcement }: { part: Daypart | null; hello: string; announcement?: string | null }) {
  const ref = useRef<HTMLElement>(null)

  // The scroll and (with a mouse) the pointer write three CSS variables per frame, at most.
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let px = 0
    let py = 0
    let visible = true
    const apply = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      el.style.setProperty('--s', Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))).toFixed(3))
      el.style.setProperty('--px', px.toFixed(3))
      el.style.setProperty('--py', py.toFixed(3))
    }
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(apply)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      px = (e.clientX / innerWidth) * 2 - 1
      py = (e.clientY / innerHeight) * 2 - 1
      kick()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      kick()
    })
    io.observe(el)
    addEventListener('scroll', kick, { passive: true })
    addEventListener('pointermove', onMove, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener('scroll', kick)
      removeEventListener('pointermove', onMove)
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
        </div>

        <div className={styles.spot} aria-hidden="true">
          {LAYERS.map((l) => (
            <span key={l.name} className={styles.layer} data-layer={l.name} style={{ '--d': l.d } as React.CSSProperties}>
              <Image src={`/brand/table/${l.name}.webp`} alt="" width={l.w} height={l.h} sizes="(min-width: 900px) 200px, 30vw" />
            </span>
          ))}
          {/* The cup waits for the guest's hour; its place is kept so nothing moves when it is served. */}
          {cup && (
            <span key={cup} className={styles.cup}>
              <Image src={`/brand/table/${cup}.webp`} alt="" width={1100} height={1100} sizes="(min-width: 900px) 280px, 38vw" priority />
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
