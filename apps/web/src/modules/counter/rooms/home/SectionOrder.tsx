'use client'

import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { HOME_SECTIONS, HOME_SECTION_LABELS, type HomeSection } from '@/modules/site/sections'
import { faNum } from '../kit'
import styles from './order.module.css'

/** what each band holds, in a few words */
const HOLDS: Record<HomeSection, string> = {
  today: 'پیشنهادهای امروز و آیتم‌های فصلی',
  music: 'گرامافون و صفحه‌هایش',
  wall: 'دیوار پرتره‌ها و حرف هنرمند',
  phone: 'پیام صوتی و صداهای آبی',
  instagram: 'تازه‌ترین پست‌های اینستاگرام و دعوت به دنبال کردن',
  journal: 'نوشته‌های مجله (اگر نوشته‌ای باشد)',
  visit: 'نشانی، ساعت‌ها و دعوت به نظرسنجی',
}

const label = (k: HomeSection) => HOME_SECTION_LABELS[k].fa
const chevron = (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 15l6-6 6 6" />
  </svg>
)

/** Swap the bands with a short glide where the browser can, never when motion is turned down. */
function glide(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return update()
  doc.startViewTransition(() => flushSync(update))
}

/**
 * «برش صفحه»: the homepage cut through from top to bottom, each section a band in its own
 * colours, so the page's rhythm (dark next to dark, paper next to paper) shows at a glance.
 * The harbour is pinned on top; every band below moves up or down one place per tap.
 */
export function SectionOrder({ order, onChange, say }: { order: HomeSection[]; onChange: (next: HomeSection[]) => void; say: (text: string, undo?: () => void) => void }) {
  const list = useRef<HTMLOListElement>(null)
  const keep = useRef<{ k: HomeSection; dir: 'up' | 'down' } | null>(null)
  const isDefault = order.every((k, i) => k === HOME_SECTIONS[i])

  // keep the finger's focus on the band it moved, even when that key just went quiet at an end
  useEffect(() => {
    const want = keep.current
    if (!want || !list.current) return
    keep.current = null
    const pick = (dir: string) => list.current!.querySelector<HTMLButtonElement>(`[data-move="${want.k}-${dir}"]`)
    const btn = pick(want.dir)
    ;(btn && !btn.disabled ? btn : pick(want.dir === 'up' ? 'down' : 'up'))?.focus()
  }, [order])

  const move = (k: HomeSection, dir: 'up' | 'down') => {
    const from = order.indexOf(k)
    const to = from + (dir === 'up' ? -1 : 1)
    if (to < 0 || to >= order.length) return
    const before = order
    const next = [...order]
    next.splice(from, 1)
    next.splice(to, 0, k)
    keep.current = { k, dir }
    glide(() => onChange(next))
    say(`«${label(k)}» حالا بخش ${faNum(to + 2)} است، ${to === 0 ? 'درست زیر بندر' : `بعد از «${label(next[to - 1]!)}»`}.`, () => glide(() => onChange(before)))
  }

  return (
    <section className={styles.cut} aria-labelledby="order-title">
      <div className={styles.head}>
        <h2 id="order-title" className={styles.title}>
          ترتیب بخش‌ها
        </h2>
        <p className={styles.hint}>صفحه‌ی اول از بالا به پایین. هر بخش را بالاتر یا پایین‌تر ببر؛ پنجره‌های پایین هم همین ترتیب را می‌گیرند.</p>
      </div>

      <ol ref={list} className={styles.bands}>
        <li className={styles.band} data-k="hero">
          <span className={styles.no}>{faNum(1)}</span>
          <span className={styles.what}>
            <strong>بندر آبی</strong>
            <small>تیتر، جمله و تخته‌ی امروز؛ در ورودی همیشه بالاست</small>
          </span>
          <span className={styles.pin}>سنجاق</span>
        </li>
        {order.map((k, i) => (
          <li key={k} className={styles.band} data-k={k} style={{ viewTransitionName: `abi-band-${k}` } as React.CSSProperties}>
            <span className={styles.no}>{faNum(i + 2)}</span>
            <span className={styles.what}>
              <strong>{label(k)}</strong>
              <small>{HOLDS[k]}</small>
            </span>
            <span className={styles.moves}>
              <button type="button" className={styles.move} data-dir="up" data-move={`${k}-up`} disabled={i === 0} onClick={() => move(k, 'up')} aria-label={`«${label(k)}» یکی بالاتر`}>
                {chevron}
              </button>
              <button
                type="button"
                className={styles.move}
                data-dir="down"
                data-move={`${k}-down`}
                disabled={i === order.length - 1}
                onClick={() => move(k, 'down')}
                aria-label={`«${label(k)}» یکی پایین‌تر`}
              >
                {chevron}
              </button>
            </span>
          </li>
        ))}
      </ol>

      {!isDefault && (
        <button
          type="button"
          className={styles.reset}
          onClick={() => {
            const before = order
            glide(() => onChange([...HOME_SECTIONS]))
            say('ترتیب اصلی برگشت.', () => glide(() => onChange(before)))
          }}
        >
          برگرداندن به ترتیب اصلی
        </button>
      )}
    </section>
  )
}
