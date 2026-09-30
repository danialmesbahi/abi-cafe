'use client'

/* eslint-disable @next/next/no-img-element */
import { useMemo, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { MenuItemVM } from '../queries'
import styles from './menu.module.css'

type Filter = 'all' | 'hot' | 'cold' | 'nocaf'

/** Taste (0–10) → map percent. Horizontal: bitter (start/right in RTL) → sweet. Vertical: gentle (bottom) → strong (top). */
const toPos = (sweet: number, strength: number) => ({ x: 8 + sweet * 8.4, y: 92 - strength * 8.4 })

/**
 * «نقشهٔ طعم». Every drink placed by how strong and how sweet it is, drawn like an old sea
 * chart. Drag the pin to where your taste is today; the three nearest drinks light up.
 * The same items are always available in the list view: this is a way to discover, not
 * the only way in.
 */
export function FlavorMap({ items, onOpen }: { items: MenuItemVM[]; onOpen: (slug: string) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [pin, setPin] = useState({ sweet: 5, strength: 5 })
  const boxRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const mapped = useMemo(() => items.filter((i) => i.strength !== null && i.sweetness !== null && i.status !== 'soldOut'), [items])
  const shown = mapped.filter((i) => (filter === 'all' ? true : filter === 'nocaf' ? i.tags.includes('caffeine-free') : i.temp === filter))

  // Place tokens and relax overlaps once per filter (deterministic, ~40 items max).
  const placed = useMemo(() => {
    const pts = shown.map((i) => ({ i, ...toPos(i.sweetness!, i.strength!) }))
    for (let k = 0; k < 80; k++) {
      for (let a = 0; a < pts.length; a++)
        for (let b = a + 1; b < pts.length; b++) {
          const A = pts[a]!
          const B = pts[b]!
          const dx = B.x - A.x
          const dy = B.y - A.y
          const d = Math.hypot(dx, dy) || 0.01
          const min = 11
          if (d < min) {
            const push = (min - d) / 2
            const ux = dx / d || 0.7
            const uy = dy / d || 0.7
            A.x -= ux * push
            A.y -= uy * push
            B.x += ux * push
            B.y += uy * push
          }
        }
      for (const p of pts) {
        p.x = Math.min(94, Math.max(6, p.x))
        p.y = Math.min(94, Math.max(6, p.y))
      }
    }
    return pts
  }, [shown])

  const nearest = useMemo(
    () =>
      [...shown]
        .map((i) => ({ i, d: Math.hypot(i.sweetness! - pin.sweet, i.strength! - pin.strength) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 3)
        .map((x) => x.i),
    [shown, pin],
  )
  const near = new Set(nearest.map((i) => i.slug))

  const moveTo = (clientX: number, clientY: number) => {
    const r = boxRef.current?.getBoundingClientRect()
    if (!r) return
    let fx = (clientX - r.left) / r.width
    const fy = (clientY - r.top) / r.height
    if (document.dir === 'rtl') fx = 1 - fx
    setPin({ sweet: clamp(((fx * 100 - 8) / 84) * 10), strength: clamp(((92 - fy * 100) / 84) * 10) })
  }
  const pinPos = toPos(pin.sweet, pin.strength)

  return (
    <section className={styles.map} aria-labelledby="map-title">
      <header className={styles.mapHead}>
        <h2 id="map-title" className={styles.mapTitle}>
          نقشهٔ طعم
        </h2>
        <p className={styles.fine}>سنجاق را جایی بگذار که امروز دلت می‌خواهد؛ سه نوشیدنیِ نزدیک روشن می‌شوند.</p>
        <div className={styles.mapFilters} role="group" aria-label="صافی">
          {(
            [
              ['all', 'همه'],
              ['hot', 'گرم'],
              ['cold', 'سرد'],
              ['nocaf', 'بدون کافئین'],
            ] as [Filter, string][]
          ).map(([f, label]) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {label}
            </button>
          ))}
        </div>
      </header>

      <div
        ref={boxRef}
        className={styles.chart}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button[data-token]')) return
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          moveTo(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => dragging.current && moveTo(e.clientX, e.clientY)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <svg className={styles.chartGrid} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[20, 40, 60, 80].map((v) => (
            <g key={v}>
              <line x1={v} x2={v} y1="0" y2="100" />
              <line y1={v} y2={v} x1="0" x2="100" />
            </g>
          ))}
          <line className={styles.axis} x1="50" x2="50" y1="0" y2="100" />
          <line className={styles.axis} y1="50" y2="50" x1="0" x2="100" />
        </svg>
        <svg className={styles.rose} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="none" />
          <path d="M20 3 L23 20 L20 37 L17 20 Z M3 20 L20 17 L37 20 L20 23 Z" />
        </svg>
        <span className={`${styles.quad} ${styles.q1}`}>بیدارباش</span>
        <span className={`${styles.quad} ${styles.q2}`}>انرژیِ شیرین</span>
        <span className={`${styles.quad} ${styles.q3}`}>سبک و ساده</span>
        <span className={`${styles.quad} ${styles.q4}`}>دسرِ نوشیدنی</span>
        <span className={`${styles.axisLabel} ${styles.axTop}`}>پرقدرت</span>
        <span className={`${styles.axisLabel} ${styles.axBottom}`}>ملایم</span>
        <span className={`${styles.axisLabel} ${styles.axStart}`}>تلخ</span>
        <span className={`${styles.axisLabel} ${styles.axEnd}`}>شیرین</span>

        {placed.map(({ i, x, y }) => (
          <button
            key={i.slug}
            type="button"
            data-token
            className={styles.token}
            data-near={near.has(i.slug) || undefined}
            data-temp={i.temp ?? undefined}
            style={{ insetInlineStart: `${x}%`, top: `${y}%` }}
            onClick={() => onOpen(i.slug)}
            aria-label={`${i.title}؛ قدرت ${toFaDigits(i.strength!)}، شیرینی ${toFaDigits(i.sweetness!)} از ۱۰`}
          >
            {i.image ? <img src={`/_next/image?url=${encodeURIComponent(i.image.src)}&w=128&q=70`} alt="" width={56} height={56} loading="lazy" /> : <span className={styles.tokenDot} />}
            <span className={styles.tokenName}>{i.title}</span>
          </button>
        ))}

        <span
          className={styles.pin}
          style={{ insetInlineStart: `${pinPos.x}%`, top: `${pinPos.y}%` }}
          role="slider"
          tabIndex={0}
          aria-label="سلیقهٔ من"
          aria-valuetext={`قدرت ${toFaDigits(Math.round(pin.strength))}، شیرینی ${toFaDigits(Math.round(pin.sweet))} از ۱۰`}
          onKeyDown={(e) => {
            const d = 0.5
            const k = e.key
            if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) return
            e.preventDefault()
            const rtl = document.dir === 'rtl'
            setPin((p) => ({
              sweet: clamp(p.sweet + (k === 'ArrowLeft' ? (rtl ? d : -d) : k === 'ArrowRight' ? (rtl ? -d : d) : 0)),
              strength: clamp(p.strength + (k === 'ArrowUp' ? d : k === 'ArrowDown' ? -d : 0)),
            }))
          }}
        >
          <svg viewBox="0 0 30 40" width="30" height="40" aria-hidden="true">
            <path d="M15 39 C6 26 2 20 2 14 a13 13 0 0 1 26 0 c0 6-4 12-13 25z" fill="#d8412f" stroke="#1b2563" strokeWidth="2.4" />
            <circle cx="15" cy="14" r="5" fill="#fff" />
          </svg>
        </span>
      </div>

      <div className={styles.nearList} aria-live="polite">
        <p className={styles.miniHead}>نزدیک به سلیقهٔ تو</p>
        <ul>
          {nearest.map((i) => (
            <li key={i.slug}>
              <button type="button" onClick={() => onOpen(i.slug)}>
                {i.image && <img src={`/_next/image?url=${encodeURIComponent(i.image.src)}&w=96&q=70`} alt="" width={40} height={40} />}
                <span>{i.title}</span>
              </button>
            </li>
          ))}
          {nearest.length === 0 && <li className={styles.fine}>با این صافی چیزی روی نقشه نیست.</li>}
        </ul>
      </div>
    </section>
  )
}

const clamp = (v: number) => Math.min(10, Math.max(0, v))
