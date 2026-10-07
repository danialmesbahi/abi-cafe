'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { track } from '@/modules/analytics/client'
import type { Emblem } from '../constants'
import type { MenuItemVM } from '../queries'
import { ItemCard } from './ItemCard'
import styles from './menu.module.css'
import p from './picks.module.css'
import { addToTray } from './trayStore'
import { defaultPicks, pickOf } from '../choices'

/**
 * The day's picks on the homepage, as the very cards of the menu (same coaster, name, price, +),
 * so the homepage and the menu are one place. A card opens the item in the menu; + puts a
 * single-version drink straight on the table's tray (the same tray the menu shows), and one
 * with versions opens in the menu to choose.
 */
export function HomePicks({ items, showPrices }: { items: (MenuItemVM & { emblem: Emblem })[]; showPrices: boolean }) {
  const router = useRouter()
  const [added, setAdded] = useState<{ id: number; title: string } | null>(null)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(null), 3200)
    return () => clearTimeout(t)
  }, [added])

  const open = (slug: string) => router.push(`/menu?item=${encodeURIComponent(slug)}`)
  const add = (item: MenuItemVM, _from: HTMLElement | null, pick = pickOf(item, defaultPicks(item))) => {
    addToTray({ slug: item.slug, title: item.title, variant: pick.label, price: pick.price, art: item.image?.thumb })
    track('menu_tray_add', { slug: item.slug, variant: pick.label ?? '', via: 'home' })
    setAdded({ id: Date.now(), title: item.title })
  }

  return (
    <>
      <ul className={`${styles.grid} ${p.grid}`}>
        {items.map((it) => (
          <ItemCard key={it.id} item={it} emblem={it.emblem} showPrices={showPrices} onOpen={open} onAdd={add} />
        ))}
      </ul>
      <p className={p.added} role="status" aria-live="polite" data-visible={added ? true : undefined} key={added?.id}>
        {added && (
          <>
            «{added.title}» روی سینی رفت.
            <Link href="/menu" className={p.addedLink} data-key>
              دیدن سینی
            </Link>
          </>
        )}
      </p>
    </>
  )
}
