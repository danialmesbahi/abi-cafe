import { after } from 'next/server'
import { revalidatePath } from 'next/cache'
import type { PayloadRequest } from 'payload'
import { locales, href } from '@/i18n/config'

const JOURNAL_LISTS = ['/[locale]/journal/page/[n]', '/[locale]/journal/category/[slug]', '/[locale]/journal/category/[slug]/page/[n]']

/**
 * Invalidate statically generated pages after CMS changes.
 * Paths are site paths without the locale prefix ('/menu', '/journal/x').
 *
 * `revalidatePath` marks pages stale (stale-while-revalidate), so the next visitor would
 * still receive the old copy once. We therefore re-request the affected pages right after
 * the response is sent (`after`), so the first guest scanning a table QR after an edit
 * already gets the fresh menu.
 *
 * Safe to call from scripts (seed) where there is no Next.js request context.
 */
export function revalidateSite(paths: string[], req?: PayloadRequest) {
  if (req?.context?.disableRevalidate) return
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
    } catch {
      /* outside Next.js runtime */
    }
  }
  try {
    revalidatePath('/sitemap.xml')
    revalidatePath('/llms.txt')
  } catch {
    /* noop */
  }
  // Warm through the app's own port (not the public domain, which may not resolve from inside a container).
  const origin = process.env.INTERNAL_URL || `http://127.0.0.1:${process.env.PORT || 3000}`
  try {
    after(async () => {
      await Promise.allSettled(warm.map((p) => fetch(`${origin}${p}`, { headers: { 'x-abi-warm': '1' }, cache: 'no-store' })))
    })
  } catch {
    /* not inside a request scope */
  }
}
