'use client'

import { useEffect, useState } from 'react'
import { LIVE_EVENT } from '@/ui/LiveRefresh'
import type { MenuCategoryVM, MenuSettingsVM } from '../queries'

interface Menu {
  categories: MenuCategoryVM[]
  settings: MenuSettingsVM
}

/**
 * The menu as it is now, over the copy the page came with. The CDN edge may hand out a menu page
 * made up to an hour ago, and a refresh may be answered from the edge too, so the menu asks the
 * server itself (`/api/public/menu`, never cached): once when it opens, for anything changed after
 * `rendered` (the moment the server made this copy), and again whenever the counter changes
 * something (ui/LiveRefresh.tsx). Until an answer comes, and when nothing changed, the page's own
 * copy stands.
 */
export function useFreshMenu(served: Menu, rendered: number | undefined, locale = 'fa'): Menu {
  const [fresh, setFresh] = useState<Menu | null>(null)

  useEffect(() => {
    let latest = 0
    const ask = async (since?: number) => {
      const n = ++latest
      try {
        const q = new URLSearchParams({ locale, ...(since ? { since: String(since) } : {}) })
        const res = await fetch(`/api/public/menu?${q}`, { cache: 'no-store' })
        if (res.status !== 200 || n !== latest) return
        const { categories, settings } = (await res.json()) as Menu
        if (n === latest && Array.isArray(categories)) setFresh({ categories, settings })
      } catch {
        /* offline: the page's copy stands until the next change */
      }
    }
    if (rendered) void ask(rendered)
    const onLive = () => void ask()
    window.addEventListener(LIVE_EVENT, onLive)
    return () => window.removeEventListener(LIVE_EVENT, onLive)
  }, [rendered, locale])

  return fresh ?? served
}
