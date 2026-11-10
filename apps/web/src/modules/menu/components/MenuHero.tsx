'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { preload } from 'react-dom'
import { ChalkNote } from '@/modules/site/components/ChalkNote'
import { toFaDigits } from '@/lib/persian'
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
 * The things on the cloth (public/brand/table/<name>.webp, drawn at one scale: a 26 cm plate is 474 px).
 * The two plates, with the cup between them, are the café's whole day: a Persian breakfast, the drink
 * of the hour and its dinner (pasta); a phone shows only these. A desktop lays the rest of a real table
 * of the café (design/references/15.jpg): the napkin with its fork and knife, a saucer of dates, the
 * glass of water with a pothos cutting and the bamboo napkin box. `d` is how far a layer drifts with
 * the pointer and the scroll (near things move more), so the cloth has depth.
 */
const LAYERS = [
  { name: 'plate-breakfast', w: 478, h: 466, d: 1.1, phone: true },
  { name: 'plate-pasta', w: 474, h: 465, d: 1.3, phone: true },
  { name: 'napkin-cutlery', w: 321, h: 449, d: 1.2, phone: false },
  { name: 'dates-saucer', w: 302, h: 298, d: 0.9, phone: false },
  { name: 'pothos', w: 472, h: 443, d: 0.6, phone: false },
  { name: 'napkin-box', w: 279, h: 278, d: 0.7, phone: false },
] as const

/**
 * «رومیزی آبی»: the café's own tablecloth (sky-blue gingham with a crochet lace edge, drawn from
 * design/references/15.jpg) seen from above, with the printed menu card and a table laid on it:
 * breakfast, the drink of this hour in the middle (a cappuccino with a whale in its foam in the
 * morning, an iced latte at noon, karak in the late afternoon, a hot chocolate at night when the cloth
 * dims under a lamp) and the café's dinner. The menu's bar starts just under the lace. Each thing
 * drifts a little with the pointer and the scroll. The cup is served once the guest's hour is known
 * (the HTML stays cacheable). Only transforms and opacity move.
 * With prices shown, a price slip is tucked under the card, where every guest sees it first: the
 * VAT the counter adds to each order (a stamp) and the price unit («تنظیمات کافه» → منوی مهمان‌ها).
 */
export function MenuHero({
  part,
  hello,
  announcement,
  taxPercent = 0,
  unitNote,
}: {
  part: Daypart | null
  hello: string
  announcement?: string | null
  /** shown only with prices on; 0 = no VAT line */
  taxPercent?: number
  unitNote?: string
}) {
  const ref = useRef<HTMLElement>(null)
  // the cloth is the menu's largest paint (a CSS background, found late without this): fetched with the page
  preload('/brand/table/cloth-gingham-2.webp', { as: 'image', fetchPriority: 'high' })
  preload('/brand/table/cloth-lace-2.webp', { as: 'image' })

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
          {/* the café's printed menu card, set down on the cloth */}
          <div className={styles.card}>
            <p className={styles.hello} aria-live="polite">
              {hello}
              <span aria-hidden="true"> ☼</span>
            </p>
            <h1 className={styles.title}>منوی آبی</h1>
            <p className={styles.line}>روی سینی بچین و آخر کار به باریستا نشانش بده.</p>
          </div>
          {(taxPercent > 0 || unitNote) && (
            <p className={styles.slip} data-tax-note={taxPercent > 0 || undefined}>
              {taxPercent > 0 && (
                <span className={`num ${styles.stamp}`}>
                  {toFaDigits(taxPercent)}٪
                </span>
              )}
              <span>
                {taxPercent > 0 && <b>مالیات بر ارزش افزوده به جمع سفارش اضافه می‌شود.</b>}
                {unitNote && <small>{unitNote}</small>}
              </span>
            </p>
          )}
          {announcement && (
            <div className={styles.note}>
              <ChalkNote text={announcement} />
            </div>
          )}
        </div>

        <div className={styles.spot} aria-hidden="true">
          {LAYERS.map((l) => (
            <span key={l.name} className={styles.layer} data-layer={l.name} data-desk-only={l.phone ? undefined : ''} style={{ '--d': l.d } as React.CSSProperties}>
              {/* the breakfast plate is the first thing painted on a phone: fetched first, never lazily */}
              <Image src={`/brand/table/${l.name}.webp`} alt="" width={l.w} height={l.h} sizes="(min-width: 900px) 200px, 30vw" priority={l.name === 'plate-breakfast'} loading={l.phone ? 'eager' : 'lazy'} />
            </span>
          ))}
          {/* The cup waits for the guest's hour; its place is kept so nothing moves when it is served. */}
          {cup && (
            <span key={cup} className={styles.cup}>
              <Image src={`/brand/table/${cup}.webp`} alt="" width={1100} height={1100} sizes="(min-width: 900px) 170px, 22vw" priority />
              <svg className={styles.steam} viewBox="0 0 100 100">
                <path d="M40 70c-8-10 10-14 2-26s8-16 4-24" />
                <path d="M56 74c-6-10 12-14 4-26s6-16 2-22" />
                <path d="M48 60c-6-8 8-12 2-20" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
