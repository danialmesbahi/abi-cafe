'use client'

import { useEffect } from 'react'

const KEYS = '.btn, [data-key]'

/**
 * Every key on the site leans toward the mouse, like the hero's (src/ui/HeroLinks): one
 * listener for the whole page sets --mx/--my (-1…1) on the key under the pointer and lets go
 * when it leaves. Mouse only; touch and reduced motion get the plain key.
 */
export function KeyMagnet() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let current: HTMLElement | null = null
    const release = () => {
      current?.style.removeProperty('--mx')
      current?.style.removeProperty('--my')
      current = null
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = (e.target as Element | null)?.closest?.(KEYS) as HTMLElement | null
      if (el !== current) release()
      if (!el || el.matches(':disabled, [aria-disabled="true"]')) return
      current = el
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)).toFixed(3))
      el.style.setProperty('--my', Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)).toFixed(3))
    }
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', release)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', release)
    }
  }, [])
  return null
}
