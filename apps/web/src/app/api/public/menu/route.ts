import { isLocale } from '@/i18n/config'
import { lastChange, liveVersion } from '@/lib/live'
import { tehranDate } from '@/lib/tehran'
import { apiGate } from '@/modules/engine/server'
import { getMenu } from '@/modules/menu/queries'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' }

type Menu = Awaited<ReturnType<typeof getMenu>>
const KEY = Symbol.for('abi.freshMenu')
const g = globalThis as typeof globalThis & { [KEY]?: Map<string, Promise<Menu>> }

/**
 * GET /api/public/menu?locale=fa[&since=ms] → `{ at, categories, settings }`, the menu as it is
 * now. The CDN edge keeps the menu page for up to an hour (Arvan's shortest page-rule time on
 * the free plan), so an open or freshly opened menu asks here for what changed since its copy was
 * made (modules/menu/components/useFreshMenu.ts): a sold-out key, a price, the day's line reach
 * guests at once without clearing the edge. With `since` and nothing changed after it: 204.
 *
 * Read from the database once per change (kept in this process's memory, keyed by the live
 * version), never cached by the browser, the worker or the CDN (/api/* is not in the page rule).
 */
export async function GET(req: Request) {
  const closed = await apiGate('menu', 'GET')
  if (closed) return closed
  const url = new URL(req.url)
  const locale = url.searchParams.get('locale') ?? 'fa'
  if (!isLocale(locale)) return Response.json({ error: 'locale' }, { status: 400, headers: NO_STORE })
  const since = Number(url.searchParams.get('since'))
  const at = lastChange()
  if (since > 0 && at <= since) return new Response(null, { status: 204, headers: NO_STORE })

  const cache = (g[KEY] ??= new Map())
  const key = `${locale}:${liveVersion()}:${at}:${tehranDate()}`
  let menu = cache.get(key)
  if (!menu) {
    cache.clear()
    menu = getMenu(locale)
    cache.set(key, menu)
    menu.catch(() => cache.delete(key))
  }
  return Response.json({ at, ...(await menu) }, { headers: NO_STORE })
}
