'use client'

import { useEffect, type RefObject } from 'react'

/**
 * Wide screens: a column held beside the side panel (the prices ledger, the menu room's stage)
 * scrolls in its own frame, so its rows end at the frame's top edge and nothing shows in the gap
 * above the board held there. But the page goes first: until the page head has scrolled away
 * the frame stays still and the page moves; once the frame has reached its held line it is
 * marked `data-free`, and only then does it scroll (its CSS gives it `overflow-y: auto` there).
 * Coming back up, the frame scrolls to its top and then hands the scroll on to the page.
 */
export function useHeldFrame(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const check = () => {
      frame = 0
      // the shell is zoomed on a big monitor (counter.module.css): the held line is drawn that much lower
      const zoom = (el as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1
      const held = (parseFloat(getComputedStyle(el).top) || 0) * zoom
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const free = el.getBoundingClientRect().top <= held + 2 || atEnd
      if (free !== el.hasAttribute('data-free')) el.toggleAttribute('data-free', free)
    }
    const soon = () => {
      frame ||= requestAnimationFrame(check)
    }
    check()
    addEventListener('scroll', soon, { passive: true })
    addEventListener('resize', soon)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', soon)
      removeEventListener('resize', soon)
    }
  }, [ref])
}
