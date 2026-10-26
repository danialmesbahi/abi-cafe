'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

/** Pictures that may arrive late: lazy ones (the site), or every one but a high-priority one (the staff rooms),
 *  and, eager or not, a media-library picture (the first cards) or one a component marks with data-tide-on
 *  (on it or a box around it): those hold their box with the tide until they land. */
const MARKED = '[data-tide-on] img, img[data-tide-on], img[src*="api/media"]:not([fetchpriority="high"]), img[src*="api%2Fmedia"]:not([fetchpriority="high"])'
const LAZY = `img[loading="lazy"], ${MARKED}`
const ANY = `img:not([fetchpriority="high"]), ${MARKED}`
/** Blocks that rise into view, and lists whose rows rise one after another. */
const REVEAL = '[data-reveal]'
/** Pictures from the media library (directly, or through next/image). */
const MEDIA = /prefix(=|%3D)media|api(\/|%2F)media/
const KIDS = '[data-reveal-kids]'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The site's own life (global.css → «arrival»), mounted once in each root layout:
 * - a lazy picture still on its way fades in when it lands; a media-library picture (an item, a
 *   guest's photo) meanwhile shows a faint blue tide (img[data-tide]) in the box it already
 *   holds; pictures already there, or eager ones (the hero, the first cards), are never touched,
 *   so nothing waits on this and nothing shifts;
 * - blocks marked data-reveal (and the rows of a data-reveal-kids list) that start below the fold
 *   rise into place when they come into view; a list that arrives whole (a new tab of it) deals its
 *   rows in one after another, rows added at its end (a «more» key) rise in turn, and rows that
 *   stand in for others in place (a search narrowing) just appear, so typing never flickers;
 * - after a tap on a link, the next page settles in (opacity only: a transform would move the
 *   page's fixed parts).
 * Only attributes React never writes are set (data-settle, data-shown), so re-renders keep them.
 * With reduced motion pictures still get the tide (no animation) and nothing rises.
 * The staff rooms (`every`) wait on every picture, not only lazy ones: they are not indexed and
 * have no hero to protect, and a staff member's photos are what fill their cards.
 */
export function SiteMotion({ every = false }: { every?: boolean }) {
  const path = usePathname()
  const first = useRef(true)

  useEffect(() => {
    const LATE = every ? ANY : LAZY
    const motion = !still()
    let mounted = false

    // the picture comes up over its tide while the tide drains from under it, then both marks go
    const landed = (img: HTMLImageElement) => {
      if (img.dataset.settle !== 'wait') return
      img.dataset.settle = 'arrive'
      window.setTimeout(() => {
        if (img.dataset.settle !== 'arrive') return
        delete img.dataset.settle
        delete img.dataset.tide
      }, 560)
    }
    const onLoad = (e: Event) => {
      if (e.target instanceof HTMLImageElement) landed(e.target)
    }
    const watchImg = (img: HTMLImageElement) => {
      if (img.complete || img.dataset.settle || img.closest('[data-settle-off]')) return
      // next/image's own blurred placeholder, or a picture that already moves by itself
      if (img.style.backgroundImage || getComputedStyle(img).animationName !== 'none') return
      img.dataset.settle = 'wait'
      // a guest's or the café's own picture (an item, a voice's photo, a sleeve), or one a component
      // marks (a meal's table, the Bozorgmehr scene), holds its box with the tide; the house's drawn
      // pieces that float free (season layers, footer art) just fade in when they land
      if (MEDIA.test(img.getAttribute('src') ?? '') || img.closest('[data-tide-on]')) img.dataset.tide = ''
    }

    // 'in' carries the rise's transition; 'there' hands the block back its own transitions (a hover)
    const rise = (el: HTMLElement) => {
      el.dataset.shown = 'in'
      window.setTimeout(() => {
        if (el.dataset.shown === 'in') el.dataset.shown = 'there'
      }, 1200)
    }
    const io = motion
      ? new IntersectionObserver(
          (entries) => {
            // what comes into view together rises one after another
            let k = 0
            for (const e of entries) {
              if (!e.isIntersecting) continue
              const el = e.target as HTMLElement
              el.style.setProperty('--shown-i', String(Math.min(k++, 6)))
              rise(el)
              io!.unobserve(el)
            }
          },
          { rootMargin: '0px 0px -6% 0px' },
        )
      : null
    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.94
    const watchReveal = (el: HTMLElement, i = 0, later = true) => {
      if (!io) return
      // already waiting (the effect ran again, as React's strict mode does): watch it anew
      if (el.dataset.shown === 'wait') return io.observe(el)
      if (el.dataset.shown) return
      if (below(el)) {
        el.dataset.shown = 'wait'
        io.observe(el)
      } else if (mounted && later) {
        // added after the page settled and already in sight: rises at once
        el.style.setProperty('--shown-i', String(Math.min(i, 6)))
        el.dataset.shown = 'wait'
        requestAnimationFrame(() => requestAnimationFrame(() => rise(el)))
      } else {
        el.dataset.shown = 'there'
      }
    }
    // fresh: the list itself just arrived, so every row in sight is dealt in; otherwise only rows past
    // the last one already there rise (a «more» key), and rows standing in for others just appear
    const watchKids = (list: Element, fresh = false) => {
      const kids = Array.from(list.children).filter((k): k is HTMLElement => k instanceof HTMLElement)
      let last = -1
      if (!fresh) kids.forEach((k, j) => k.dataset.shown && (last = j))
      let i = 0
      kids.forEach((kid, j) => {
        // a row still waiting is watched anew too (the effect ran again, as in React's strict mode)
        if (!kid.dataset.shown || kid.dataset.shown === 'wait') watchReveal(kid, i++, fresh || (last >= 0 && j > last))
      })
    }

    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLImageElement>(LATE).forEach(watchImg)
      root.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => watchReveal(el))
      root.querySelectorAll(KIDS).forEach((list) => watchKids(list, mounted))
    }
    scan(document)
    mounted = true

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        if (r.target instanceof Element && r.target.matches(KIDS)) watchKids(r.target)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return
          if (n.matches(LATE)) watchImg(n as HTMLImageElement)
          if (n.matches(REVEAL)) watchReveal(n)
          if (n.matches(KIDS)) watchKids(n, true)
          scan(n)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })
    document.addEventListener('load', onLoad, true)
    document.addEventListener('error', onLoad, true)

    return () => {
      mo.disconnect()
      io?.disconnect()
      document.removeEventListener('load', onLoad, true)
      document.removeEventListener('error', onLoad, true)
    }
  }, [every])

  // the next page settles in after a link was followed (not on the first load: the hero is the LCP)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (still()) return
    const main = document.getElementById('main')
    if (!main) return
    main.dataset.arrive = ''
    const t = window.setTimeout(() => delete main.dataset.arrive, 420)
    return () => window.clearTimeout(t)
  }, [path])

  return null
}
