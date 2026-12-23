'use client'

import { useEffect } from 'react'

/** Where a finger keeps its own gesture: typing, a slider, or a sheet that opts out. */
const OWN = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="slider"], [data-no-swipe]'

type Pull = { d: HTMLDialogElement; x0: number; y0: number; h: number; y: number; live: boolean; lastY: number; lastT: number; v: number }

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const clear = (d: HTMLDialogElement) => {
  delete d.dataset.sheetPull
  d.style.removeProperty('transform')
  d.style.removeProperty('transition')
  d.style.removeProperty('--sheet-fade')
}

/** Back to where it was, as if let go of a spring. */
const settle = (d: HTMLDialogElement) => {
  if (reduced()) return clear(d)
  d.style.transition = 'transform 260ms cubic-bezier(0.22, 0.9, 0.24, 1)'
  d.style.transform = ''
  d.style.removeProperty('--sheet-fade')
  setTimeout(() => clear(d), 280)
}

/**
 * Closes the sheet the way Esc does: its own cancel handler decides (most say onClose, the menu's
 * item card goes Back), and a sheet that has none simply closes. A sheet that stays open (one that
 * asks first) comes back up.
 */
const dismiss = (d: HTMLDialogElement) => {
  if (d.dispatchEvent(new Event('cancel', { cancelable: true }))) d.close()
  // closed (the item card's Back takes a moment): put down clean for its next opening
  let n = 0
  const look = () => {
    if (!d.open) clear(d)
    else if (++n < 12) setTimeout(look, 60)
    else settle(d)
  }
  look()
}

/**
 * Every sheet that rises from the bottom of a phone (a modal <dialog> at the screen's foot: the
 * menu's item card, the tray and the die, the counter's sheets, the tickets…) goes back down the
 * way it came when pulled down, as in a phone's own apps: it follows the finger, and once let go
 * it slides away if pulled far or flicked, or springs back. A pull starts only where the sheet has
 * nothing left to scroll up to, so reading a long card stays a plain scroll; fields, sliders and
 * whatever holds its own touch (touch-action: none) keep theirs, and a sheet can opt out with
 * [data-no-swipe]. Centred cards and full-screen views are left alone. With reduced motion the
 * sheet still follows the finger but closes or returns without sliding.
 * While a sheet is open the page behind it holds still (global.css), so a pull never scrolls the
 * page and brings the header back. Mounted once per root layout, beside AppFeel.
 */
export function SheetSwipe() {
  useEffect(() => {
    let pull: Pull | null = null

    const start = (e: TouchEvent) => {
      // a second finger while one pulls: the pull goes on
      if (pull?.live) return
      pull = null
      if (e.touches.length !== 1) return
      const t = e.target instanceof Element ? e.target : null
      const d = t?.closest('dialog')
      if (!t || !d || !d.open || !d.matches(':modal') || t.closest(OWN)) return
      const r = d.getBoundingClientRect()
      const vh = document.documentElement.clientHeight
      if (r.top < 8 || r.bottom < vh - 24 || r.width < innerWidth * 0.8) return
      for (let el: Element | null = t; el; el = el.parentElement) {
        const cs = getComputedStyle(el)
        if (cs.touchAction === 'none') return
        if (el.scrollTop > 0.5 && /auto|scroll/.test(cs.overflowY)) return
        if (el === d) break
      }
      const p = e.touches[0]!
      pull = { d, x0: p.clientX, y0: p.clientY, h: r.height, y: 0, live: false, lastY: p.clientY, lastT: e.timeStamp, v: 0 }
    }

    const move = (e: TouchEvent) => {
      const g = pull
      const p = e.touches[0]
      if (!g || !p) return
      const dx = p.clientX - g.x0
      const dy = p.clientY - g.y0
      if (!g.live) {
        if (!dx && !dy) return
        // across (a row of cards) or up (reading on): the page's own gesture
        if (Math.abs(dx) > Math.abs(dy) || dy < 0 || !e.cancelable) {
          pull = null
          return
        }
        g.live = true
        g.d.dataset.sheetPull = ''
        g.d.style.transition = 'none'
      }
      if (e.cancelable) e.preventDefault()
      g.y = Math.max(0, dy)
      // the speed of the last moves (moves closer than 10ms apart are one move)
      const dt = e.timeStamp - g.lastT
      if (dt >= 10) {
        g.v = 0.7 * ((p.clientY - g.lastY) / dt) + 0.3 * g.v
        g.lastY = p.clientY
        g.lastT = e.timeStamp
      }
      g.d.style.transform = `translate3d(0, ${g.y}px, 0)`
      g.d.style.setProperty('--sheet-fade', String(1 - Math.min(1, g.y / g.h) * 0.85))
    }

    const end = () => {
      const g = pull
      pull = null
      if (!g?.live) return
      const flick = g.v > 0.5 && g.y > 24
      if (!flick && g.y < Math.min(150, g.h * 0.3)) return settle(g.d)
      if (reduced()) return dismiss(g.d)
      g.d.style.transition = `transform ${flick ? 180 : 230}ms cubic-bezier(0.3, 0.6, 0.4, 1)`
      g.d.style.transform = `translate3d(0, ${g.h + 32}px, 0)`
      g.d.style.setProperty('--sheet-fade', '0')
      setTimeout(() => dismiss(g.d), flick ? 170 : 220)
    }

    document.addEventListener('touchstart', start, { passive: true })
    document.addEventListener('touchmove', move, { passive: false })
    document.addEventListener('touchend', end, { passive: true })
    document.addEventListener('touchcancel', end, { passive: true })
    return () => {
      document.removeEventListener('touchstart', start)
      document.removeEventListener('touchmove', move)
      document.removeEventListener('touchend', end)
      document.removeEventListener('touchcancel', end)
    }
  }, [])
  return null
}
