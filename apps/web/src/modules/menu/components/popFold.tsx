'use client'

import { useEffect, type RefObject } from 'react'

/**
 * The menu's windows (popups.module.css): as a phone's sheet is read, its cloth folds into the bar.
 * Sets --s (how far it has folded, px) and --p (0 to 1) on the dialog; nothing where the cloth
 * does not fold (a desktop's item card).
 */
export function useFold(ref: RefObject<HTMLDialogElement | null>, key: unknown) {
  useEffect(() => {
    const d = ref.current
    if (!d || !key) return
    let raf = 0
    const set = () => {
      raf = 0
      const cloth = d.querySelector<HTMLElement>('[data-cloth]')
      const fold = cloth ? -parseFloat(getComputedStyle(cloth).top) : 0
      if (!(fold > 0)) {
        d.style.removeProperty('--s')
        d.style.removeProperty('--p')
        return
      }
      const s = Math.min(Math.max(d.scrollTop, 0), fold)
      d.style.setProperty('--s', `${s}px`)
      d.style.setProperty('--p', (s / fold).toFixed(3))
    }
    const later = () => {
      if (!raf) raf = requestAnimationFrame(set)
    }
    d.scrollTop = 0
    set()
    d.addEventListener('scroll', later, { passive: true })
    addEventListener('resize', later)
    return () => {
      d.removeEventListener('scroll', later)
      removeEventListener('resize', later)
      cancelAnimationFrame(raf)
    }
  }, [ref, key])
}

/** The close key's ×. */
export const closeIcon = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 3l10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)

/**
 * The menu's close key, the one on an item's sheet: a solid round key in the sheet's key colour
 * (the café's navy unless a card's dress says otherwise) with the ×. One component, so every sheet
 * that closes like the menu (the guest's card sheets too) is this very key; `className` only places
 * and sizes it.
 */
export function CloseKey({ onClick, className = '', label = 'بستن' }: { onClick: () => void; className?: string; label?: string }) {
  return (
    <button type="button" className={`btn btn--round ${className}`} onClick={onClick} aria-label={label}>
      {closeIcon}
    </button>
  )
}
