'use client'

import { useEffect } from 'react'
import { applyMode, MODE_KEY } from '@/lib/theme'

/** Follows the device while it changes (a phone at sunset) and the other tabs of this browser. */
export function ThemeMode() {
  useEffect(() => {
    applyMode()
    const os = matchMedia('(prefers-color-scheme: dark)')
    const onOs = () => applyMode()
    const onStorage = (e: StorageEvent) => {
      if (e.key === MODE_KEY || e.key === null) applyMode()
    }
    os.addEventListener('change', onOs)
    addEventListener('storage', onStorage)
    return () => {
      os.removeEventListener('change', onOs)
      removeEventListener('storage', onStorage)
    }
  }, [])
  return null
}
