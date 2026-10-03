'use client'

import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'
import { useSitePath } from '@/i18n/useSitePath'
import { track } from '@/modules/analytics/client'
import { Lenj } from '@/ui/Lenj'
import { Logo } from '@/ui/Logo'
import { NAV } from './nav'
import styles from './chrome.module.css'

/**
 * The header's contents: the logo (home) and every section, always visible. A small lenj
 * sails along the capsule's lower edge to the section you are in and moors there; on the
 * homepage (or any page outside the sections) it rests under the logo.
 */
export function SailNav() {
  const path = useSitePath()
  const inMenu = path === '/m' || path.startsWith('/m/')
  const here = inMenu ? NAV.findIndex((n) => n.key === 'menu') : NAV.findIndex((n) => path === n.href || path.startsWith(`${n.href}/`))
  // The boat sets sail the moment a section is pressed, not when its page arrives; it rocks
  // at the new mooring until the page is in.
  const [pending, setPending] = useState<{ to: number; from: string } | null>(null)
  const waiting = pending !== null && pending.from === path
  const active = waiting ? pending.to : here
  const sail = (to: number) => {
    if (to === here) return
    setPending({ to, from: path })
  }

  const bar = useRef<HTMLDivElement>(null)
  const spots = useRef<(HTMLElement | null)[]>([])
  const [boat, setBoat] = useState<{ x: number | null; face: number; k: number }>({ x: null, face: 1, k: 0 })
  // the first mooring is placed, not sailed to: sailing starts one frame after it
  const [afloat, setAfloat] = useState(false)
  useLayoutEffect(() => {
    if (boat.x === null || afloat) return
    const f = requestAnimationFrame(() => setAfloat(true))
    return () => cancelAnimationFrame(f)
  }, [boat.x, afloat])

  useLayoutEffect(() => {
    const place = () => {
      const el = spots.current[active + 1]
      if (!el) return
      const x = el.offsetLeft + el.offsetWidth / 2
      // the lenj's bow points left (forward in Persian); it turns around to sail right
      setBoat((b) => (b.x === x ? b : { x, face: b.x === null ? b.face : x > b.x ? -1 : 1, k: b.k + 1 }))
    }
    place()
    const ro = new ResizeObserver(place)
    if (bar.current) ro.observe(bar.current)
    return () => ro.disconnect()
  }, [active])

  return (
    <div ref={bar} className={styles.bar} data-ready={boat.x !== null || undefined} data-afloat={afloat || undefined} data-busy={waiting || undefined} style={{ '--bx': `${boat.x ?? 0}px` } as React.CSSProperties}>
      <Link
        ref={(el) => void (spots.current[0] = el)}
        href="/"
        className={styles.brand}
        aria-label="کافه آبی، صفحهٔ اول"
        aria-current={path === '/' ? 'page' : undefined}
        onClick={(e) => {
          // already home: the logo sails back to the top of the page instead
          if (path === '/') {
            e.preventDefault()
            scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
          } else sail(-1)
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
                  sail(i)
                  track('nav_click', { to: n.key })
                }}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <span className={styles.boatLane} aria-hidden="true">
        <span className={styles.boat}>
          <span key={boat.k} className={styles.boatHeel} style={{ '--face': boat.face } as React.CSSProperties}>
            <Lenj size={28} ink="var(--abi-900)" sail="#fff" />
          </span>
        </span>
      </span>
    </div>
  )
}
