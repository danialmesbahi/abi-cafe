'use client'

import Link from 'next/link'
import { useSitePath } from '@/i18n/useSitePath'

/** The always-visible menu button; it steps aside when you are already reading the menu. */
export function MenuCta({ className }: { className: string }) {
  const path = useSitePath()
  if (path === '/menu' || path === '/m' || path.startsWith('/m/')) return null
  return (
    <Link href="/menu" className={className}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 10h12v4a6 6 0 0 1-6 6h0a6 6 0 0 1-6-6z" />
        <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16" />
        <path d="M9 3c-1 1.2 1 1.8 0 3M13 3c-1 1.2 1 1.8 0 3" />
      </svg>
      منو
    </Link>
  )
}
