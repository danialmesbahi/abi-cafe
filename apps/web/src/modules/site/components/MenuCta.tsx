'use client'

import Link from 'next/link'
import { useSitePath } from '@/i18n/useSitePath'

/** The always-visible menu button; it steps aside when you are already reading the menu. */
export function MenuCta({ className }: { className: string }) {
  const path = useSitePath()
  if (path === '/menu' || path.startsWith('/m')) return null
  return (
    <Link href="/menu" className={className}>
      منو
    </Link>
  )
}
