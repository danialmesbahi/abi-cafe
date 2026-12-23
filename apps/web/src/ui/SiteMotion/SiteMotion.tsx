'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

/** Pictures that may arrive late: lazy ones (the site), or every one but a high-priority one (the staff rooms),
 *  and, eager or not, a media-library picture or one a component marks with data-tide-on (on it, or on the
 *  frame around it): those hold their box with the skeleton until they land. A sharper picture laid over
 *  one already there (data-over: the item sheet's drawing over the row's) never waits. */
const MARKED = '[data-tide-on] img:not([data-over]), img[data-tide-on], img[src*="api/media"]:not([fetchpriority="high"]), img[src*="api%2Fmedia"]:not([fetchpriority="high"])'
const LAZY = `img[loading="lazy"], ${MARKED}`
const ANY = `img:not([fetchpriority="high"]), ${MARKED}`
/** Blocks that rise into view, and lists whose rows rise one after another. */
const REVEAL = '[data-reveal]'
/** Pictures from the media library (directly, or through next/image). */
const MEDIA = /prefix(=|%3D)media|api(\/|%2F)media/
const KIDS = '[data-reveal-kids]'
/** The whale a drawing waits with (global.css → .skel-whale). */
const WHALE = '<svg viewBox="-2 0 48 28"><g class="skel-body"><path class="skel-fluke" d="M36.4 10.6Q34 8.6 33 4Q36 5.6 38 7.2Q40.4 5 43.6 5.2Q41.8 9.4 37.6 11Z"/><path d="M1.2 15.8Q2.4 11.8 9.4 10.6Q19.6 9.2 27.4 11.4Q31.8 12.4 36.6 9.6L37.6 10.8Q33.4 14.6 27 17.6Q17.6 21.8 9 20.6Q2.2 19.6 1.2 15.8Z"/><path d="M24.6 11 27.2 9.4 27.8 11.6Z"/><path class="skel-flipper" d="M12.4 18.2Q16.8 22.6 24.2 24.6Q20.6 20.6 16.4 17.8Z"/></g></svg>'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The site's own life (global.css → «arrival»), mounted once in each root layout:
 * - a lazy picture still on its way fades in when it lands; a media-library picture (a guest's
 *   photo) meanwhile shows the skeleton (img[data-tide]) in the box it already holds, and a picture
 *   in a frame marked data-tide-on (the menu's cards, rows and item sheet) leaves the skeleton to
 *   the frame (data-tide="box"), so moving the drawing in its frame never moves the skeleton. A
 *   picture whose source changes in place (the item sheet going to the next item) waits again.
 *   Pictures already there, or high-priority ones (the hero), are never touched, so nothing waits
 *   on this and nothing shifts;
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

    // the frame whose skeleton a picture is waiting in (data-tide="box")
    const frames = new WeakMap<HTMLImageElement, HTMLElement>()
    // a drawing's frame (data-tide-on="ink") waits with the café's whale swimming round in it
    // (global.css → .skel-whale); it goes with the frame's skeleton
    // Only a whale in sight swims (data-swim): a long menu waits with a hundred of them below the
    // fold, and every one swimming at once is hundreds of animations redrawn on every frame of a scroll
    const swim = motion
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              const w = e.target as HTMLElement
              if (e.isIntersecting) w.dataset.swim = ''
              else delete w.dataset.swim
            }
          },
          { rootMargin: '120px 0px' },
        )
      : null
    const whaleIn = (frame: HTMLElement) => {
      if (frame.dataset.tideOn !== 'ink' || frame.querySelector(':scope > .skel-whale')) return
      const w = document.createElement('span')
      w.className = 'skel-whale'
      w.setAttribute('aria-hidden', 'true')
      // the header's humpback (ui/Whale), without its spout, its tail and flipper free to move
      w.innerHTML = WHALE
      frame.append(w)
      swim?.observe(w)
    }
    const whaleOut = (frame: HTMLElement) => {
      const w = frame.querySelector(':scope > .skel-whale')
      if (!w) return
      swim?.unobserve(w)
      w.remove()
    }
    // the picture comes up over its skeleton while the skeleton drains from under it, then the marks go
    // (a framed picture that moves by itself, as the item sheet's is set down, keeps its own motion:
    // only its frame's skeleton drains)
    const landed = (img: HTMLImageElement) => {
      const s = img.dataset.settle
      if (s !== 'wait' && s !== 'framed') return
      img.dataset.settle = s === 'wait' ? 'arrive' : 'landed'
      const frame = frames.get(img)
      if (frame?.dataset.tide === 'box') frame.dataset.tide = 'drain'
      window.setTimeout(() => {
        if (frame?.dataset.tide === 'drain') {
          delete frame.dataset.tide
          whaleOut(frame)
        }
        if (img.dataset.settle === 'landed') delete img.dataset.settle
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
      // next/image's own blurred placeholder
      if (img.style.backgroundImage) return
      const frame = img.parentElement?.closest<HTMLElement>('[data-tide-on]')
      const framed = frame && !img.hasAttribute('data-tide-on') && !img.hasAttribute('aria-hidden')
      // a picture that already moves by itself: only a frame around it can wait for it
      const moving = getComputedStyle(img).animationName !== 'none'
      if (moving && !framed) return
      img.dataset.settle = moving ? 'framed' : 'wait'
      // a picture in a marked frame (an item's card, row or sheet, a meal's table) leaves the skeleton
      // to its frame; one marked itself (the whale's counter scene) or from the media library (a voice's
      // photo, a sleeve) holds its own box with it; the house's drawn pieces that float free (season
      // layers, which are aria-hidden, footer art) just fade in when they land
      if (framed && frame) {
        frames.set(img, frame)
        frame.dataset.tide = 'box'
        whaleIn(frame)
      } else if (img.hasAttribute('data-tide-on') || (!frame && MEDIA.test(img.getAttribute('src') ?? ''))) img.dataset.tide = ''
    }
    // the same <img> given another picture (React keeps the element): it waits again
    const resrc = (img: HTMLImageElement) => {
      if (img.complete || !img.matches(LATE)) return
      delete img.dataset.settle
      delete img.dataset.tide
      watchImg(img)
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
    const srcs = new MutationObserver((records) => records.forEach((r) => r.target instanceof HTMLImageElement && resrc(r.target)))
    srcs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['src'] })
    document.addEventListener('load', onLoad, true)
    document.addEventListener('error', onLoad, true)

    return () => {
      mo.disconnect()
      srcs.disconnect()
      io?.disconnect()
      swim?.disconnect()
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
