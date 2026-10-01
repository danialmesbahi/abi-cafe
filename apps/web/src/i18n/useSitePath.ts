'use client'

import { usePathname } from 'next/navigation'
import { defaultLocale } from './config'

/**
 * The visitor-facing path. Static pages are prerendered at their internal locale path
 * (/fa/menu) but served at the clean URL (/menu); strip the default-locale prefix so the
 * server render and the hydrated client agree.
 */
export function useSitePath(): string {
  const p = usePathname() || '/'
  const prefix = `/${defaultLocale}`
  if (p === prefix) return '/'
  return p.startsWith(`${prefix}/`) ? p.slice(prefix.length) : p
}
