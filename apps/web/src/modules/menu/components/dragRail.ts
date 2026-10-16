'use client'

import { useCallback, useEffect, useState, type RefObject } from 'react'

/**
 * A row that slides sideways (the item sheet's specials): a finger swipes it natively; a mouse can
 * drag it too, and a drag never clicks the card it ends on. `step` moves it most of a view toward
 * its end (1) or back (-1), for arrow keys; `atStart`/`atEnd` say which way it can still go.
 * Works right to left (scrollLeft runs 0 → −max there).
 */
export function useDragRail(ref: RefObject<HTMLElement | null>, key?: unknown) {
  const [ends, setEnds] = useState({ atStart: true, atEnd: true })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth
      const x = Math.abs(el.scrollLeft)
      setEnds({ atStart: x <= 2, atEnd: x >= max - 2 })
    }
    let id = -1
    let x0 = 0
    let s0 = 0
    let moved = false
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      id = e.pointerId
      x0 = e.clientX
      s0 = el.scrollLeft
      moved = false
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - x0
      if (!moved && Math.abs(dx) < 5) return
      if (!moved) {
        moved = true
        el.setPointerCapture(id)
        el.dataset.dragging = ''
      }
      el.scrollLeft = s0 - dx
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      id = -1
      delete el.dataset.dragging
      if (!moved) return
      // the click this drag ends with is not a press on a card
      const swallow = (c: Event) => {
        c.stopPropagation()
        c.preventDefault()
      }
      el.addEventListener('click', swallow, { capture: true, once: true })
      setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 0)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.addEventListener('scroll', measure, { passive: true })
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', measure)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [ref, key])

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = ref.current
      if (!el) return
      const rtl = getComputedStyle(el).direction === 'rtl'
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollBy({ left: el.clientWidth * 0.8 * dir * (rtl ? -1 : 1), behavior: smooth ? 'smooth' : 'auto' })
    },
    [ref],
  )

  return { ...ends, step }
}
