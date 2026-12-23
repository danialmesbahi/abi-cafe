import { after } from 'next/server'
import { revalidatePath } from 'next/cache'
import type { PayloadRequest } from 'payload'
import { locales, href } from '@/i18n/config'
import { bumpLive, markChanged } from './live'
import { pingIndexNow } from './indexnow'

const WARM_DELAY_MS = 1500
const WARM_TRIES = 25
const JOURNAL_LISTS = [
  '/[locale]/journal/page/[n]',
  '/[locale]/journal/category/[slug]',
  '/[locale]/journal/category/[slug]/page/[n]',
  '/[locale]/journal/author/[slug]',
  '/[locale]/journal/tag/[slug]',
]
const MENU_ITEMS = '/[locale]/menu/[slug]'

/**
 * Asks for a page until the fresh copy is saved. The first ask after a revalidation is answered
 * with the old copy (`x-nextjs-cache: STALE`) while the new one renders, so open pages are told
 * to refresh (bumpLive) only once the next ask is no longer stale.
 */
async function warmPage(url: string) {
  for (let i = 0; i < WARM_TRIES; i++) {
    const res = await fetch(url, { headers: { 'x-abi-warm': '1' }, cache: 'no-store' })
    await res.arrayBuffer().catch(() => undefined)
    if (res.headers.get('x-nextjs-cache') !== 'STALE') return
    await new Promise((r) => setTimeout(r, 400))
  }
}

/**
 * Invalidate statically generated pages after CMS changes.
 * Paths are site paths without the locale prefix ('/menu', '/journal/x').
 *
 * `revalidatePath` marks pages stale (stale-while-revalidate), so the next visitor would
 * still receive the old copy once. We therefore re-request the affected pages shortly after
 * the response is sent (`after`), so the first guest scanning a table QR after an edit
 * already gets the fresh menu.
 *
 * Once the fresh pages are built, the live version moves (lib/live.ts), so pages guests already
 * have open refresh themselves to the new copy.
 *
 * Safe to call from scripts (seed) where there is no Next.js request context.
 */
export function revalidateSite(paths: string[], req?: PayloadRequest, { mark = true }: { mark?: boolean } = {}) {
  if (req?.context?.disableRevalidate) return
  // (not for the new day's rebuild: an edge copy from before midnight is at most a minute old)
  if (mark) markChanged()
  // and Bing, ChatGPT search and the others hear of the change (lib/indexnow.ts)
  if (mark) pingIndexNow(paths)
  const warm: string[] = []
  for (const locale of locales) {
    for (const p of paths) {
      try {
        revalidatePath(`/${locale}${p === '/' ? '' : p}`)
        warm.push(href(locale, p))
      } catch {
        return // outside Next.js runtime (CLI / seed): nothing to revalidate
      }
    }
  }
  // The journal's other lists (its sections and later pages) are built ahead too: whenever the
  // journal changes, every one of them is made fresh.
  if (paths.includes('/journal')) {
    try {
      for (const route of JOURNAL_LISTS) revalidatePath(route, 'page')
      revalidatePath('/journal/feed.xml')
    } catch {
      /* outside Next.js runtime */
    }
  }
  // and every item's own page (menu/[slug]) with the menu
  if (paths.includes('/menu')) {
    try {
      revalidatePath(MENU_ITEMS, 'page')
    } catch {
      /* outside Next.js runtime */
    }
  }
  try {
    revalidatePath('/sitemap.xml')
    revalidatePath('/llms.txt')
    revalidatePath('/llms-full.txt')
  } catch {
    /* noop */
  }
  // Warm through the app's own port (not the public domain, which may not resolve from inside a container).
  const origin = process.env.INTERNAL_URL || `http://127.0.0.1:${process.env.PORT || 3000}`
  try {
    after(async () => {
      // A render already under way when the next edit lands is joined by the requests after it and
      // saved as fresh, with the data from before that edit (a new section, then its first item,
      // saved a moment apart). So the warming waits a moment for edits that come together.
      await new Promise((r) => setTimeout(r, WARM_DELAY_MS))
      await Promise.allSettled(warm.map((p) => warmPage(`${origin}${p}`)))
      bumpLive()
    })
  } catch {
    /* not inside a request scope */
    bumpLive()
  }
}
