'use client'

import Link from 'next/link'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSitePath } from '@/i18n/useSitePath'
import { track } from '@/modules/analytics/client'
import { CardStamp } from '@/modules/members/components/CardStamp'
import { Logo } from '@/ui/Logo'
import { Whale } from '@/ui/Whale'
import { NAV as ALL_NAV } from './nav'
import styles from './chrome.module.css'

/**
 * The header's contents: the logo (home) and every section, always visible. The café's little
 * humpback swims along the capsule's lower edge to the section you are in and rests there,
 * drifting and flicking its fluke, and every few seconds doing one thing from its repertoire
 * (MOVES); on the homepage (or any page outside the sections) it rests under the logo. A tap on
 * it makes it blow big.
 */
// each move's length in ms, matching its animation in chrome.module.css
const MOVES = { blow: 1600, breach: 1600, wave: 1500, wander: 4400 } as const
type Move = keyof typeof MOVES | 'play'

export function SailNav({ hidden = [] }: { hidden?: string[] }) {
  const NAV = ALL_NAV.filter((n) => !hidden.includes(n.key))
  const path = useSitePath()
  const inMenu = path === '/m' || path.startsWith('/m/')
  const here = inMenu ? NAV.findIndex((n) => n.key === 'menu') : NAV.findIndex((n) => path === n.href || path.startsWith(`${n.href}/`))
  // The whale sets off the moment a section is pressed, not when its page arrives; it keeps
  // kicking at its new spot until the page is in.
  const [pending, setPending] = useState<{ to: number; from: string } | null>(null)
  const waiting = pending !== null && pending.from === path
  const active = waiting ? pending.to : here
  const swim = (to: number) => {
    if (to === here) return
    setPending({ to, from: path })
  }

  const bar = useRef<HTMLDivElement>(null)
  const spots = useRef<(HTMLElement | null)[]>([])
  const [whale, setWhale] = useState<{ x: number | null; face: number; k: number }>({ x: null, face: 1, k: 0 })
  // the first spot is placed, not swum to: swimming starts one frame after it
  const [afloat, setAfloat] = useState(false)
  useLayoutEffect(() => {
    if (whale.x === null || afloat) return
    const f = requestAnimationFrame(() => setAfloat(true))
    return () => cancelAnimationFrame(f)
  }, [whale.x, afloat])

  useLayoutEffect(() => {
    const place = () => {
      const el = spots.current[active + 1]
      if (!el) return
      const x = el.offsetLeft + el.offsetWidth / 2
      // the whale's head points left (forward in Persian); it turns around to swim right
      setWhale((w) => (w.x === x ? w : { x, face: w.x === null ? w.face : x > w.x ? -1 : 1, k: w.k + 1 }))
    }
    place()
    const ro = new ResizeObserver(place)
    if (bar.current) ro.observe(bar.current)
    return () => ro.disconnect()
  }, [active])

  // the repertoire: one move every few seconds while it rests, never while a page is on its way,
  // in a hidden tab or with reduced motion; arriving somewhere new starts the wait again
  const [move, setMove] = useState<Move | null>(null)
  const end = useRef<number>(undefined)
  const perform = (m: Move, ms: number) => {
    setMove(m)
    clearTimeout(end.current)
    end.current = window.setTimeout(() => setMove(null), ms)
  }
  useEffect(() => {
    setMove(null)
    if (waiting || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let last: Move | null = null
    let t = window.setTimeout(function next() {
      if (!document.hidden) {
        const pool = (Object.keys(MOVES) as (keyof typeof MOVES)[]).filter((m) => m !== last)
        const m = pool[Math.floor(Math.random() * pool.length)]
        last = m
        perform(m, MOVES[m])
      }
      t = window.setTimeout(next, 6000 + Math.random() * 4000)
    }, 3500 + Math.random() * 2500)
    return () => {
      clearTimeout(t)
      clearTimeout(end.current)
    }
  }, [whale.k, waiting])

  return (
    <div ref={bar} className={styles.bar} data-ready={whale.x !== null || undefined} data-afloat={afloat || undefined} data-busy={waiting || undefined} style={{ '--wx': `${whale.x ?? 0}px` } as React.CSSProperties}>
      <Link
        ref={(el) => void (spots.current[0] = el)}
        href="/"
        className={styles.brand}
        aria-label="کافه آبی، صفحه اول"
        aria-current={path === '/' ? 'page' : undefined}
        onClick={(e) => {
          // already home: the logo takes you back to the top of the page instead
          if (path === '/') {
            e.preventDefault()
            scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
          } else swim(-1)
          track('nav_click', { to: 'home' })
        }}
      >
        <Logo variant="mark" height={32} decorative />
        <span className={`display ${styles.brandWord}`}>کافه آبی</span>
      </Link>

      <nav className={styles.mainNav} aria-label="بخش‌های اصلی">
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href}>
              <Link
                ref={(el) => void (spots.current[i + 1] = el)}
                href={n.href}
                className={styles.navLink}
                aria-current={i === active ? 'page' : undefined}
                onClick={() => {
                  swim(i)
                  track('nav_click', { to: n.key })
                }}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {!hidden.includes('members') && <CardStamp />}

      <span className={styles.whaleLane} aria-hidden="true">
        <span className={styles.whale}>
          <span key={whale.k} className={styles.whaleSwim} style={{ '--face': whale.face } as React.CSSProperties}>
            <span
              className={styles.whaleMove}
              data-move={move ?? undefined}
              onClick={() => {
                if (!matchMedia('(prefers-reduced-motion: reduce)').matches) perform('play', 1400)
              }}
            >
              <Whale size={38} ink="var(--whale-ink)" belly="#fff" />
            </span>
          </span>
        </span>
      </span>
    </div>
  )
}
