'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './chrome.module.css'

/**
 * The floating header tucks away while you read downward and returns the moment you
 * scroll up (or reach the top). Pure class toggle; the bar itself is server-rendered.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const last = useRef(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = scrollY
        const dy = y - last.current
        if (Math.abs(dy) > 6) {
          setHidden(dy > 0 && y > 160)
          last.current = y
        }
        setScrolled(y > 12)
      })
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Sticky things below the header (the menu's coaster rail) follow it up and down.
  useEffect(() => {
    const html = document.documentElement
    if (hidden) html.dataset.headerHidden = ''
    else delete html.dataset.headerHidden
  }, [hidden])

  return (
    <header className={styles.header} data-hidden={hidden || undefined} data-scrolled={scrolled || undefined} onFocusCapture={() => setHidden(false)}>
      {children}
    </header>
  )
}
