'use client'

import { usePathname, useRouter } from 'next/navigation'
import { startTransition, useEffect, useRef } from 'react'

const EVERY_MS = 10_000

/** Fired on `window` when the counter changed something this page shows (modules/menu/components/useFreshMenu.ts). */
export const LIVE_EVENT = 'abi:live'

/**
 * Keeps an open page in step with the counter. While the page is in front it asks the site's
 * live version (`/api/public/live`, lib/live.ts) every few seconds, and at once when it comes back
 * to the front, the network returns or the browser restores it from history. When the version
 * has moved (an item sold out, a price, the day's board, a voice let in), the page refreshes in
 * place: the server's fresh copy flows in, while the tray, the scroll and an open card stay put.
 * The refresh also forgets the router's stored copies of the other pages, so the next tap is fresh.
 * A page the CDN edge kept from before the latest change (`rendered` is when the server made it)
 * refreshes the moment it opens. A refresh may itself be answered from the edge, so pages whose
 * live parts matter (the menu) also ask the server directly when LIVE_EVENT fires.
 * A game in play and a voice being recorded are never interrupted.
 */
export function LiveRefresh({ rendered = 0 }: { rendered?: number }) {
  const router = useRouter()
  const pathname = usePathname()
  const path = useRef(pathname)
  path.current = pathname

  useEffect(() => {
    let seen: number | null = null
    let asking = false
    let stale = false

    const refresh = () => {
      if (/\/games(\/|$)/.test(path.current) || document.querySelector('[data-recording]')) {
        stale = true
        return
      }
      stale = false
      window.dispatchEvent(new Event(LIVE_EVENT))
      startTransition(() => router.refresh())
    }
    const ask = async () => {
      if (document.visibilityState !== 'visible' || asking) return
      if (stale) refresh()
      asking = true
      try {
        const res = await fetch('/api/public/live', { cache: 'no-store' })
        if (!res.ok) return
        const { v, at } = (await res.json()) as { v: number; at?: number }
        if (seen !== null ? v !== seen : rendered > 0 && (at ?? 0) > rendered) refresh()
        seen = v
      } catch {
        /* offline: the next ask catches up */
      } finally {
        asking = false
      }
    }

    void ask()
    const timer = setInterval(ask, EVERY_MS)
    const onShow = () => void ask()
    document.addEventListener('visibilitychange', onShow)
    window.addEventListener('online', onShow)
    window.addEventListener('pageshow', onShow)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onShow)
      window.removeEventListener('online', onShow)
      window.removeEventListener('pageshow', onShow)
    }
  }, [router, rendered])

  return null
}
