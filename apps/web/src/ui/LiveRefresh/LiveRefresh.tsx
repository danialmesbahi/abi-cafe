'use client'

import { usePathname, useRouter } from 'next/navigation'
import { startTransition, useEffect, useRef } from 'react'

const EVERY_MS = 10_000

/** Fired on `window` when the counter changed something this page shows (modules/menu/components/useFreshMenu.ts). */
export const LIVE_EVENT = 'abi:live'

/** The site's live version as last heard from the server; null until the first answer. */
let liveV: number | null = null
let heard: () => void = () => {}
const firstAnswer = new Promise<void>((r) => (heard = r))
const FIRST_WAIT_MS = 1500

/**
 * The CDN edge keeps the shared pages for up to an hour (an Arvan page rule), and it may keep the
 * router's data (`?_rsc=`) as well. So every router request carries the site's live version
 * (`&_v=`): the edge keeps one copy per version, and a refresh after a change at the counter always
 * reaches fresh data. Next checks only `_rsc` against its headers, so the extra key changes
 * nothing else. Router requests at the very start wait briefly for the first live answer.
 */
if (typeof window !== 'undefined') {
  const w = window as Window & { __abiVersioned?: boolean }
  if (!w.__abiVersioned) {
    w.__abiVersioned = true
    const plain = window.fetch.bind(window)
    // waited for once: with the live answer late or failing, router requests go out as before
    const start = Promise.race([firstAnswer, new Promise((r) => setTimeout(r, FIRST_WAIT_MS))])
    window.fetch = async (input, init) => {
      if (typeof input === 'string' || input instanceof URL) {
        const url = new URL(input, location.href)
        if (url.origin === location.origin && url.searchParams.has('_rsc')) {
          if (liveV === null) await start
          if (liveV !== null) {
            url.searchParams.set('_v', String(liveV))
            return plain(url, init)
          }
        }
      }
      return plain(input, init)
    }
  }
}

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
        liveV = v
        heard()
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
