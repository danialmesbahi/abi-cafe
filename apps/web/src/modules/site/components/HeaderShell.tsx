'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './chrome.module.css'

/**
 * The floating header tucks away while you read downward and returns the moment you
 * scroll up (or reach the top). Pure class toggle; the bar itself is server-rendered.
 * A page can hold it tucked away (`html[data-header-hold]`): the menu does on a phone while its own
 * bar is at the top, so the header doesn't drop in over it when you scroll back up.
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
        // a sheet is open (the menu's item card, the tray…): the header stays as it was under it
        if (document.querySelector('dialog:modal')) last.current = y
        else if (Math.abs(dy) > 6) {
          setHidden(y > 160 && (dy > 0 || 'headerHold' in document.documentElement.dataset))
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
