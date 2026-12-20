'use client'

import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { HOME_SECTIONS, HOME_SECTION_LABELS, type HomeSection } from '@/modules/site/sections'
import { faNum } from '@/lib/persian'
import keys from '../../components/counter.module.css'
import styles from './window.module.css'

/** a pane of the room: the harbour on top, then the sections below it */
export type Part = 'hero' | HomeSection
/** what a row of the map says about its section: who fills it, and a few words of what is in it */
export interface Status {
  tag?: { text: string; tone: 'hand' | 'auto' | 'away' }
  line: string
}

export const sectionLabel = (k: HomeSection) => HOME_SECTION_LABELS[k].fa
const chevron = (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 15l6-6 6 6" />
  </svg>
)

/** Move the bands (and the panes beside them) with a short glide where the browser can, never when motion is turned down. */
export function glide(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return update()
  doc.startViewTransition(() => flushSync(update))
}

/**
 * «نقشه صفحه»: the homepage from top to bottom as the side panel's rows. A row takes you to its
 * pane; the two keys beside it move its section one place up or down (the harbour is the door and
 * stays on top). A row lights while its pane is in view, and wears a saffron dot while it holds
 * a change that is not on the site yet. On a phone the map is folded to a strip of pills that
 * jump, and opens to move.
 */
export function PageMap({
  order,
  onChange,
  say,
  current,
  onJump,
  changed,
  status,
  open,
  onOpen,
}: {
  order: HomeSection[]
  onChange: (next: HomeSection[]) => void
  say: (text: string, undo?: () => void) => void
  current: Part
  onJump: (p: Part) => void
  changed: Set<Part | 'order'>
  status: Record<Part, Status>
  open: boolean
  onOpen: (open: boolean) => void
}) {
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
    say(`«${sectionLabel(k)}» حالا بخش ${faNum(to + 2)} است، ${to === 0 ? 'درست زیر بندر' : `بعد از «${sectionLabel(next[to - 1]!)}»`}.`, () => glide(() => onChange(before)))
  }

  const row = (p: Part, n: number, name: string) => {
    const s = status[p]
    return (
      <button type="button" className={styles.go} aria-current={current === p ? 'location' : undefined} onClick={() => onJump(p)}>
        <span className={styles.no}>{faNum(n)}</span>
        <span className={styles.what}>
          <strong>{name}</strong>
          <small>
            {s.tag && (
              <span className={styles.tag} data-tone={s.tag.tone}>
                {s.tag.text}
              </span>
            )}
            <span className={styles.whatLine}>{s.line}</span>
          </small>
        </span>
        {changed.has(p) && <span className={styles.dot} role="img" aria-label="تغییری که هنوز روی سایت نرفته" />}
      </button>
    )
  }

  return (
    <section className={styles.map} data-open={open || undefined} aria-labelledby="map-title">
      <div className={styles.mapHead}>
        <h2 id="map-title" className={styles.mapTitle}>
          نقشه صفحه
        </h2>
        <span className={styles.mapNote}>{changed.has('order') ? <b>ترتیب عوض شده</b> : 'از بالا به پایین'}</span>
        <button type="button" className={`${keys.cBtn} ${styles.mapKey}`} aria-expanded={open} aria-controls="map-bands" onClick={() => onOpen(!open)}>
          {open ? 'بستن' : 'ترتیب بخش‌ها'}
        </button>
      </div>

      {/* phones, folded: the sections as pills that take you to them */}
      <ul className={styles.jumps} aria-label="رفتن به بخش">
        {(['hero', ...order] as Part[]).map((p, i) => (
          <li key={p}>
            <button type="button" className={styles.jump} aria-current={current === p ? 'location' : undefined} onClick={() => onJump(p)}>
              <span>{faNum(i + 1)}</span>
              {p === 'hero' ? 'بندر آبی' : sectionLabel(p)}
              {changed.has(p) && <i className={styles.dot} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>

      <ol ref={list} id="map-bands" className={styles.bands}>
        <li className={styles.band} data-k="hero">
          {row('hero', 1, 'بندر آبی')}
          <span className={styles.pin}>همیشه بالا</span>
        </li>
        {order.map((k, i) => (
          <li key={k} className={styles.band} data-k={k} style={{ viewTransitionName: `abi-band-${k}` } as React.CSSProperties}>
            {row(k, i + 2, sectionLabel(k))}
            <span className={styles.moves}>
              <button type="button" className={styles.move} data-dir="up" data-move={`${k}-up`} disabled={i === 0} onClick={() => move(k, 'up')} aria-label={`«${sectionLabel(k)}» یکی بالاتر`}>
                {chevron}
              </button>
              <button
                type="button"
                className={styles.move}
                data-dir="down"
                data-move={`${k}-down`}
                disabled={i === order.length - 1}
                onClick={() => move(k, 'down')}
                aria-label={`«${sectionLabel(k)}» یکی پایین‌تر`}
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
          className={`${keys.cBtn} ${styles.orderReset}`}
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
