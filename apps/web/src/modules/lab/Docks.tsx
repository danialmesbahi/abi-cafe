'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Icon, NAV_ITEMS } from './icons'
import s from './docks.module.css'

/** Rounded so server and browser print the same coordinates. */
const r2 = (n: number) => Math.round(n * 100) / 100

/** Centre of the active item inside its bar, kept in sync with resizes. */
function useActiveX(active: number) {
  const bar = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLElement | null)[]>([])
  const [x, setX] = useState<number | null>(null)
  useLayoutEffect(() => {
    const place = () => {
      const el = items.current[active]
      if (el) setX(el.offsetLeft + el.offsetWidth / 2)
    }
    place()
    const ro = new ResizeObserver(place)
    if (bar.current) ro.observe(bar.current)
    return () => ro.disconnect()
  }, [active])
  return { bar, items, x }
}

/* ───────── 1. «سینی»: a navy tray; the chosen section sits raised on a cream coaster */

export function TrayDock() {
  const [active, setActive] = useState(1)
  const { bar, items, x } = useActiveX(active)
  return (
    <nav className={s.trayWrap} aria-label="بخش‌ها">
      <div ref={bar} className={s.tray} data-ready={x !== null || undefined} style={{ '--tx': `${x ?? 0}px` } as React.CSSProperties}>
        <span className={s.coaster} aria-hidden="true">
          <span key={active} className={s.coasterIcon}>
            <Icon name={NAV_ITEMS[active].key} size={22} />
          </span>
        </span>
        {NAV_ITEMS.map((n, i) => (
          <button key={n.key} ref={(el) => void (items.current[i] = el)} type="button" className={s.trayItem} aria-current={i === active ? 'page' : undefined} onClick={() => setActive(i)}>
            <span className={s.trayIcon}>
              <Icon name={n.key} size={21} />
            </span>
            <span className={s.trayLabel}>{n.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

/* ───────── 2. «موج»: the bar's top edge is the sea; the chosen icon floats like a buoy */

export function WaveDock() {
  const [active, setActive] = useState(0)
  const [splash, setSplash] = useState(0)
  return (
    <nav className={s.waveWrap} aria-label="بخش‌ها">
      <svg className={s.waveEdge} viewBox="0 0 600 16" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 8Q25 0 50 8T100 8T150 8T200 8T250 8T300 8T350 8T400 8T450 8T500 8T550 8T600 8V16H0Z" />
      </svg>
      <div className={s.waveBar}>
        {NAV_ITEMS.map((n, i) => (
          <button
            key={n.key}
            type="button"
            className={s.waveItem}
            aria-current={i === active ? 'page' : undefined}
            onClick={() => {
              setActive(i)
              setSplash((k) => k + 1)
            }}
          >
            <span className={s.buoy}>
              <Icon name={n.key} size={22} />
              {i === active && splash > 0 && (
                <span key={splash} className={s.bubbles} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </span>
            <span className={s.waveLabel}>{n.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

/* ───────── 3. «سکان»: one ship's wheel under the thumb; turn it and the sections fan out */

export function WheelDock() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const wheel = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    first.current?.focus({ preventScroll: true })
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        wheel.current?.focus()
      }
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [open])
  const n = NAV_ITEMS.length
  return (
    <div className={s.helm} data-open={open || undefined}>
      <div className={s.helmScrim} aria-hidden="true" onClick={() => setOpen(false)} />
      <ul className={s.fan} inert={!open}>
        {NAV_ITEMS.map((item, i) => {
          const a = 336 - (132 / (n - 1)) * i // right → left (RTL) across the upper half
          return (
            <li key={item.key} style={{ '--a': `${a}deg`, '--i': i } as React.CSSProperties}>
              <button
                ref={i === 0 ? first : undefined}
                type="button"
                className={s.fanItem}
                aria-current={i === active ? 'page' : undefined}
                onClick={() => {
                  setActive(i)
                  setOpen(false)
                }}
              >
                <Icon name={item.key} size={22} />
                <span>{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <button ref={wheel} type="button" className={s.wheel} aria-expanded={open} aria-label={open ? 'بستن بخش‌ها' : `بخش‌ها، الان: ${NAV_ITEMS[active].label}`} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4
            return (
              <g key={i}>
                <line x1={r2(50 + 14 * Math.cos(a))} y1={r2(50 + 14 * Math.sin(a))} x2={r2(50 + 46 * Math.cos(a))} y2={r2(50 + 46 * Math.sin(a))} />
                <circle cx={r2(50 + 46 * Math.cos(a))} cy={r2(50 + 46 * Math.sin(a))} r="4.5" />
              </g>
            )
          })}
          <circle cx="50" cy="50" r="31" className={s.rim} />
          <circle cx="50" cy="50" r="11" className={s.hub} />
        </svg>
        <span className={s.wheelNow}>
          <Icon name={NAV_ITEMS[active].key} size={18} />
        </span>
      </button>
    </div>
  )
}

/* ───────── 4. «کپسول شناور»: the header's capsule, mirrored at the bottom with a sliding pill */

export function PillDock() {
  const [active, setActive] = useState(2)
  const { bar, items, x } = useActiveX(active)
  return (
    <nav className={s.pillWrap} aria-label="بخش‌ها">
      <div ref={bar} className={s.pillBar} data-ready={x !== null || undefined} style={{ '--px': `${x ?? 0}px` } as React.CSSProperties}>
        <span className={s.pill} aria-hidden="true" />
        {NAV_ITEMS.map((n, i) => (
          <button key={n.key} ref={(el) => void (items.current[i] = el)} type="button" className={s.pillItem} aria-current={i === active ? 'page' : undefined} onClick={() => setActive(i)}>
            <Icon name={n.key} size={21} />
            <span className={s.pillLabel}>{n.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
