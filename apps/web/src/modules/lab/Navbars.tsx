'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Logo } from '@/ui/Logo'
import { Icon, NAV_ITEMS } from './icons'
import { usePhoneScroll, usePhoneScroller } from './Phone'
import s from './navbars.module.css'

/* ───────── shared: the burger and a small peek sheet so no control in the lab is dead */

function Burger({ open, onClick, light }: { open: boolean; onClick: () => void; light?: boolean }) {
  return (
    <button type="button" className={`${s.burger} ${light ? s.burgerLight : ''}`} aria-expanded={open} aria-label={open ? 'بستن فهرست' : 'فهرست'} data-open={open || undefined} onClick={onClick}>
      <span />
    </button>
  )
}

function Peek({ open, onClose }: { open: boolean; onClose: () => void }) {
  const first = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    first.current?.focus({ preventScroll: true })
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <div className={s.peek} data-open={open || undefined} inert={!open}>
      <div className={s.peekScrim} aria-hidden="true" onClick={onClose} />
      <ul className={s.peekCard}>
        {NAV_ITEMS.map((n, i) => (
          <li key={n.key} style={{ '--i': i } as React.CSSProperties}>
            <button ref={i === 0 ? first : undefined} type="button" onClick={onClose}>
              <Icon name={n.key} size={20} />
              {n.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function usePeek() {
  const [open, setOpen] = useState(false)
  return { open, toggle: () => setOpen((o) => !o), close: () => setOpen(false) }
}

/* ───────── 1. the current capsule (the baseline to compare against) */

export function CapsuleNav() {
  const { y, dir } = usePhoneScroll()
  const peek = usePeek()
  const hidden = dir === 1 && y > 120 && !peek.open
  return (
    <>
      <div className={s.capsuleWrap} data-hidden={hidden || undefined}>
        <div className={s.capsule}>
          <Logo variant="paper" height={26} decorative />
          <span className={`display ${s.word}`}>کافه آبی</span>
          <button type="button" className={s.cta}>
            <Icon name="menu" size={16} />
            منو
          </button>
          <Burger light open={peek.open} onClick={peek.toggle} />
          <span className={s.trim} aria-hidden="true" />
        </div>
      </div>
      <Peek open={peek.open} onClose={peek.close} />
    </>
  )
}

/* ───────── 2. «دریچه‌ی لنج»: reading down, the capsule folds into a brass porthole */

export function PortholeNav() {
  const { y, dir } = usePhoneScroll()
  const peek = usePeek()
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    if (y < 40 || dir === -1) setCompact(false)
    else if (dir === 1 && y > 90) setCompact(true)
  }, [y, dir])
  const folded = compact && !peek.open
  return (
    <>
      <div className={s.port} data-compact={folded || undefined}>
        <div className={s.portHull} aria-hidden="true" />
        <div className={s.portBar} inert={folded}>
          <span className={s.portSpacer} />
          <span className={`display ${s.word}`}>کافه آبی</span>
          <button type="button" className={s.cta}>
            <Icon name="menu" size={16} />
            منو
          </button>
          <Burger light open={peek.open} onClick={peek.toggle} />
        </div>
        <button type="button" className={s.porthole} aria-label={folded ? 'باز کردن نوار' : 'کافه آبی، صفحهٔ اول'} onClick={() => setCompact(false)}>
          <span className={s.portGlass}>
            <span className={s.portSea} />
            <Logo variant="paper" height={22} decorative />
          </span>
        </button>
      </div>
      <Peek open={peek.open} onClose={peek.close} />
    </>
  )
}

/* ───────── 3. «لنج»: a small dhow sails to the section you choose, leaving a wake */

const SAIL_ITEMS = NAV_ITEMS.filter((n) => n.key !== 'home')

export function SailNav() {
  const { y, dir } = usePhoneScroll()
  const [active, setActive] = useState(0)
  const [heading, setHeading] = useState<{ x: number; tilt: number; k: number }>({ x: 0, tilt: 0, k: 0 })
  const nav = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const hidden = dir === 1 && y > 120

  useLayoutEffect(() => {
    const place = () => {
      const el = items.current[active]
      if (!el) return
      const x = el.offsetLeft + el.offsetWidth / 2
      setHeading((h) => ({ x, tilt: x < h.x ? -1 : 1, k: h.x === x ? h.k : h.k + 1 }))
    }
    place()
    const ro = new ResizeObserver(place)
    if (nav.current) ro.observe(nav.current)
    return () => ro.disconnect()
  }, [active])

  return (
    <div className={s.capsuleWrap} data-hidden={hidden || undefined}>
      <div ref={nav} className={`${s.capsule} ${s.sailBar}`}>
        <Logo variant="paper" height={24} decorative />
        <ul className={s.sailList}>
          {SAIL_ITEMS.map((n, i) => (
            <li key={n.key}>
              <button ref={(el) => void (items.current[i] = el)} type="button" className={s.sailItem} aria-current={i === active ? 'page' : undefined} onClick={() => setActive(i)}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <span className={s.boatLane} aria-hidden="true">
          <span className={s.boat} style={{ '--bx': `${heading.x}px` } as React.CSSProperties}>
            <span key={heading.k} className={s.boatTilt} style={{ '--tilt': heading.tilt } as React.CSSProperties}>
              <svg viewBox="0 0 32 28" width="24" height="21">
                <path d="M16 2v18" stroke="currentColor" strokeWidth="1.6" />
                <path d="M15 3C9 8 7 14 8 19h7z" fill="var(--cream)" />
                <path d="M17 6c4 3 6 8 5.5 13H17z" fill="#fff" />
                <path d="M3 20h26l-4 6H8z" fill="var(--abi-400)" />
              </svg>
            </span>
            <span key={`w${heading.k}`} className={s.boatWake} data-dir={heading.tilt < 0 ? 'l' : 'r'} />
          </span>
        </span>
      </div>
    </div>
  )
}

/* ───────── 4. «تابلوی آویزان»: the shop sign hangs on two ropes and swings as you scroll */

export function SignNav() {
  const scroller = usePhoneScroller()
  const sign = useRef<HTMLDivElement>(null)
  const { y, dir } = usePhoneScroll()
  const peek = usePeek()
  const hidden = dir === 1 && y > 160 && !peek.open

  useEffect(() => {
    const el = scroller.current
    const sg = sign.current
    if (!el || !sg) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let th = 0
    let w = 0
    let last = el.scrollTop
    let raf = 0
    const step = () => {
      w += -0.05 * th - 0.09 * w
      th = Math.max(-14, Math.min(14, th + w))
      if (Math.abs(th) < 0.02 && Math.abs(w) < 0.02) {
        th = w = 0
        raf = 0
        sg.style.setProperty('--swing', '0deg')
        return
      }
      sg.style.setProperty('--swing', `${th.toFixed(2)}deg`)
      raf = requestAnimationFrame(step)
    }
    const onScroll = () => {
      const yy = el.scrollTop
      w += Math.max(-1.6, Math.min(1.6, (yy - last) * 0.04))
      last = yy
      if (!raf) raf = requestAnimationFrame(step)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [scroller])

  return (
    <>
      <div ref={sign} className={s.sign} data-hidden={hidden || undefined}>
        <span className={s.rope} aria-hidden="true" />
        <span className={s.rope} aria-hidden="true" />
        <div className={s.board}>
          <Logo variant="paper" height={28} decorative />
          <span className={`display ${s.signWord}`}>کافه آبی</span>
          <Burger light open={peek.open} onClick={peek.toggle} />
        </div>
      </div>
      <Peek open={peek.open} onClose={peek.close} />
    </>
  )
}

/* ───────── 5. «افق»: a quiet bar over the hero; the sun crosses the horizon as you read */

export function HorizonNav() {
  const { y, progress } = usePhoneScroll()
  const peek = usePeek()
  return (
    <>
      <div className={s.horizon} data-solid={y > 24 || undefined} style={{ '--p': progress } as React.CSSProperties}>
        <div className={s.hzBg} aria-hidden="true" />
        <div className={s.hzBar}>
          <Logo variant="mark" height={28} decorative />
          <span className={`display ${s.hzWord}`}>کافه آبی</span>
          <Burger open={peek.open} onClick={peek.toggle} />
        </div>
        <div className={s.hzLine} role="progressbar" aria-label="پیشرفت خواندن" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <span className={s.hzWake} />
          <span className={s.sun} />
        </div>
      </div>
      <Peek open={peek.open} onClose={peek.close} />
    </>
  )
}
