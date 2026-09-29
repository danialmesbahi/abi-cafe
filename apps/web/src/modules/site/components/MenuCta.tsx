'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** The always-visible menu button; it steps aside when you are already reading the menu. */
export function MenuCta({ className }: { className: string }) {
  const path = usePathname()
  if (path === '/menu' || path.startsWith('/m')) return null
  return (
    <Link href="/menu" className={className}>
      منو
    </Link>
  )
}
