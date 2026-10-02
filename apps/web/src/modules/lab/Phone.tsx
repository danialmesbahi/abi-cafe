'use client'

/* eslint-disable @next/next/no-img-element */
import { createContext, useContext, useEffect, useRef, useState, type RefObject } from 'react'
import s from './phone.module.css'

/**
 * A small phone with its own scrolling page, so headers, docks and menus can be tried the
 * way they will really be used: thumb-scrolled, tapped, opened and closed.
 */
const ScrollerCtx = createContext<RefObject<HTMLDivElement | null>>({ current: null })

export function Phone({ label, children, page = 'harbor' }: { label: string; children: React.ReactNode; page?: 'harbor' | 'menu' }) {
  const scroller = useRef<HTMLDivElement>(null)
  return (
    <div className={s.phone} role="group" aria-label={label}>
      <div ref={scroller} className={s.screen} tabIndex={0} aria-label={`صفحه‌ی نمونه، ${label}`}>
        {page === 'harbor' ? <HarborPage /> : <MenuPage />}
      </div>
      <ScrollerCtx.Provider value={scroller}>{children}</ScrollerCtx.Provider>
      <span className={s.island} aria-hidden="true" />
    </div>
  )
}

export const usePhoneScroller = () => useContext(ScrollerCtx)

/** Scroll position and last direction inside the phone (rAF-throttled). */
export function usePhoneScroll() {
  const ref = useContext(ScrollerCtx)
  const [state, setState] = useState({ y: 0, dir: 0 as -1 | 0 | 1, progress: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let last = 0
    let raf = 0
    const read = () => {
      raf = 0
      const y = el.scrollTop
      const max = Math.max(1, el.scrollHeight - el.clientHeight)
      const dy = y - last
      const progress = Math.min(1, Math.max(0, y / max))
      if (Math.abs(dy) > 4) {
        last = y
        setState({ y, dir: dy > 0 ? 1 : -1, progress })
      } else setState((st) => (st.y === y ? st : { ...st, y, progress }))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [ref])
  return state
}

const ITEMS = ['latte', 'espresso', 'cappuccino', 'hot-chocolate', 'cake-of-the-day', 'cinnamon-tea']

function HarborPage() {
  return (
    <div className={s.page}>
      <div className={s.hero}>
        <img src="/brand/hero/cloud-1.webp" alt="" className={s.cloud} />
        <img src="/brand/hero/dhow.webp" alt="" className={s.dhow} />
        <p className={`display ${s.heroLine}`}>آبی منتظرته</p>
        <span className={s.sea} />
      </div>
      <Filler />
    </div>
  )
}

function MenuPage() {
  return (
    <div className={s.page}>
      <div className={s.menuHead}>
        <p className={`display ${s.menuTitle}`}>منوی آبی</p>
      </div>
      <Filler />
    </div>
  )
}

function Filler() {
  return (
    <div className={s.filler}>
      <div className={s.shelf}>
        {ITEMS.map((i) => (
          <div key={i} className={s.coaster}>
            <img src={`/brand/items/${i}.webp`} alt="" loading="lazy" />
          </div>
        ))}
      </div>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className={s.textBlock}>
          <span style={{ inlineSize: '62%' }} />
          <span />
          <span />
          <span style={{ inlineSize: '78%' }} />
        </div>
      ))}
    </div>
  )
}
