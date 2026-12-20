'use client'

import { useEffect, useState } from 'react'
import s from './backtotop.module.css'

/**
 * Back to the top: once the page has been read a little way down, a small navy key appears in
 * the corner; its rim fills as you go further down the page. One press sails back up.
 * On the menu it keeps its corner: the menu's dock sits between it and the mini player, on their line.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false)
  const [gone, setGone] = useState(0)

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - innerHeight
      setShown(scrollY > innerHeight * 1.2)
      setGone(max > 0 ? Math.min(1, scrollY / max) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const up = () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
    // keyboard users land at the top too
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <button type="button" className={s.top} data-key data-shown={shown || undefined} aria-label="برگشت به بالای صفحه" tabIndex={shown ? 0 : -1} aria-hidden={!shown || undefined} onClick={up}>
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className={s.ring}>
        <circle cx="24" cy="24" r="21" pathLength={1} className={s.track} />
        <circle cx="24" cy="24" r="21" pathLength={1} className={s.fill} style={{ strokeDashoffset: 1 - gone }} />
      </svg>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={s.arrow}>
        <path d="M12 19V6M6 11.5 12 5.5l6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
