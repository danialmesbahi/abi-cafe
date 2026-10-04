'use client'

import Image from 'next/image'
import { useEffect, useRef, type ReactNode } from 'react'
import { ChalkNote } from '@/modules/site/components/ChalkNote'
import type { MenuItemVM } from '../queries'
import styles from './menuHero.module.css'

export type Daypart = 'morning' | 'noon' | 'evening' | 'night'

/** The drink served on the table at each hour (public/brand/table/<slug>.webp), and the menu item it opens. */
export const TABLE_CUP: Record<Daypart, string> = {
  morning: 'cappuccino',
  noon: 'iced-latte',
  evening: 'karak',
  night: 'hot-chocolate',
}

/**
 * «میز آبی»: the café table seen from above. The drink of this hour stands in front of you (a
 * cappuccino with a whale in its foam in the morning, an iced latte at noon, karak in an estekan in
 * the evening, a hot chocolate at night under a lamp), a few things lie around it; the words and the
 * tools sit on the open table, and a key at its edge leads down into the menu. The cup is served once
 * the guest's hour is known (the HTML stays cacheable), turns a little as the page scrolls, and its
 * tag opens that drink. Only transforms and opacity move.
 */
export function MenuHero({
  part,
  hello,
  announcement,
  cupItem,
  onOpenCup,
  onBrowse,
  children,
}: {
  part: Daypart | null
  hello: string
  announcement?: string | null
  cupItem: MenuItemVM | null
  onOpenCup: (slug: string) => void
  onBrowse: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  // Scroll (and, with a mouse, the pointer) write two CSS variables per frame, at most.
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let px = 0
    let visible = true
    const apply = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      el.style.setProperty('--s', Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))).toFixed(3))
      el.style.setProperty('--px', px.toFixed(3))
    }
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(apply)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      px = (e.clientX / innerWidth) * 2 - 1
      kick()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = Boolean(en?.isIntersecting)
      kick()
    })
    io.observe(el)
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('scroll', kick, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener('pointermove', onMove)
      removeEventListener('scroll', kick)
      cancelAnimationFrame(raf)
    }
  }, [])

  const cup = part ? TABLE_CUP[part] : null
  const canOpen = cupItem && cupItem.status === 'available'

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
          {announcement && <ChalkNote text={announcement} />}
          {children}
        </div>

        <div className={styles.spot}>
          <span className={styles.props} aria-hidden="true">
            <Image className={styles.beans} src="/brand/table/beans.webp" alt="" width={300} height={283} sizes="120px" />
            <Image className={styles.coaster} src="/brand/table/coaster.webp" alt="" width={291} height={300} sizes="110px" />
            <Image className={styles.cardamom} src="/brand/table/cardamom.webp" alt="" width={300} height={228} sizes="110px" />
            <Image className={styles.sugar} src="/brand/table/sugar.webp" alt="" width={290} height={300} sizes="90px" />
          </span>
          {/* The cup waits for the guest's hour; its place is kept so nothing moves when it is served. */}
          {cup && (
            <span key={cup} className={styles.cup} aria-hidden="true">
              <Image src={`/brand/table/${cup}.webp`} alt="" width={1100} height={1100} sizes="(min-width: 900px) 560px, 74vw" priority />
              <svg className={styles.steam} viewBox="0 0 100 100">
                <path d="M40 70c-8-10 10-14 2-26s8-16 4-24" />
                <path d="M56 74c-6-10 12-14 4-26s6-16 2-22" />
                <path d="M48 60c-6-8 8-12 2-20" />
              </svg>
            </span>
          )}
          {cupItem && canOpen && (
            <button type="button" key={`tag-${cupItem.slug}`} className={styles.tag} data-key onClick={() => onOpenCup(cupItem.slug)}>
              <span className={styles.tagWords}>
                <small>پیشنهاد این ساعت</small>
                <b>{cupItem.title}</b>
              </span>
              <span className={styles.tagKey} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
      {/* the way down: the menu starts right under the table */}
      <button type="button" className={styles.browse} data-key onClick={onBrowse}>
        <span>بریم سراغ منو</span>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 5v13M6 12l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <span className={styles.trim} aria-hidden="true" />
    </header>
  )
}
