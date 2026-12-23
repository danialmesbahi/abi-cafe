import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, locales } from '@/i18n/config'
import { sectionOfPath } from '@/modules/engine/sections'
import { guestModeNow, snapshot } from '@/modules/engine/state'

/**
 * Routing proxy.
 *  1. Default-locale URLs have no prefix: /menu is internally /fa/menu (rewrite, not redirect).
 *     Explicit /fa/... is permanently redirected to the clean URL (one canonical per page).
 *  2. QR short links render their page directly, with no redirect round-trip on café wifi:
 *       /m, /m/<code>             → menu        (code = table / poster / campaign)
 *       /s/<survey>, /s/<survey>/<code> → survey
 *     The client records the scan and swaps the address bar to the canonical URL.
 */
/**
 * Session reads on plain http from a network address (staff phones on the café Wi-Fi): browsers
 * send neither Origin nor Sec-Fetch-Site there (Sec-Fetch-* exists only on secure origins), so
 * Payload would ignore the session cookie. Reads (GET/HEAD) change nothing, so they are marked
 * same-origin; writes keep their Origin header, which Payload still checks against its list.
 */
function withSessionHeaders(req: NextRequest, extra?: Record<string, string>) {
  const h = new Headers(req.headers)
  if ((req.method === 'GET' || req.method === 'HEAD') && !h.get('origin') && !h.get('sec-fetch-site')) h.set('sec-fetch-site', 'same-origin')
  for (const [k, v] of Object.entries(extra ?? {})) h.set(k, v)
  return h
}

/**
 * «موتورخانه» (/counter/engine) answers a plain 404 to anyone but its owner, before any of the
 * counter is drawn: the owner named on the server (ENGINE_OWNER), signed in. Asked of Payload
 * itself on this machine; anything unexpected counts as "no".
 */
async function isEngineOwner(req: NextRequest): Promise<boolean> {
  const owner = (process.env.ENGINE_OWNER ?? '').trim().toLowerCase()
  const cookie = req.headers.get('cookie')
  if (!owner || (process.env.ENGINE_TOTP_SECRET ?? '').length < 16 || !cookie) return false
  try {
    const res = await fetch(`http://127.0.0.1:${process.env.PORT || '3000'}/api/users/me`, {
      headers: { cookie, 'sec-fetch-site': 'same-origin' },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) return false
    const { user } = (await res.json()) as { user?: { username?: string; email?: string; active?: boolean } | null }
    if (!user || user.active === false) return false
    return [user.username, user.email].some((v) => typeof v === 'string' && v.toLowerCase() === owner)
  } catch {
    return false
  }
}

/**
 * Guest pages: the browser keeps a copy but asks again every time (an unchanged page is a 304).
 * Without this, Next's ISR header (`s-maxage=…, stale-while-revalidate=<a year>`) lets a phone's
 * browser show its old copy of the menu, and the router's refresh, until a hard refresh.
 * Next keeps a Cache-Control that is already set (send-payload), so this one wins.
 */
const PAGE_HEADERS = { 'Cache-Control': 'public, no-cache' }

/**
 * Pages that are the same for everyone are also kept for ten minutes by the CDN's edges, and an
 * edge may hand out an older copy for an hour while it fetches a fresh one (s-maxage,
 * stale-while-revalidate; the browser still asks every time). A minute was too short for a café's
 * traffic: nearly every first visit missed the edge and waited on the whole trip. A guest in Bushehr, a visitor abroad and Googlebot then get
 * the page from the nearest ArvanCloud edge instead of the trip through the Germany bridge to the
 * Iran server. A copy from before a change refreshes itself as it opens (ui/LiveRefresh.tsx).
 * Never kept: the router's data for client-side moves, the pages that depend on who is
 * looking (a game pass, «کارت آبی», the guest's own shelf in the journal), and a section switched off or under repair.
 */
const EDGE_HEADERS = { 'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600' }
const PERSONAL = new Set(['games', 'members'])
/** pages of an open section that are one guest's own (their shelf in the journal) */
const OWN_PAGE = /^\/journal\/mine\/?$/
function pageHeaders(req: NextRequest, path: string) {
  if (req.method !== 'GET' || req.headers.has('rsc') || req.headers.has('next-router-prefetch') || req.nextUrl.searchParams.has('_rsc')) return PAGE_HEADERS
  const section = sectionOfPath(path)
  return (section && PERSONAL.has(section)) || OWN_PAGE.test(path) ? PAGE_HEADERS : EDGE_HEADERS
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Public demo (PUBLIC_DEMO=true, e.g. shared through a tunnel): the CMS and its APIs are not
  // reachable from outside; only the public endpoints and file downloads the site itself uses.
  if (pathname.startsWith('/admin') || pathname.startsWith('/api')) {
    if (process.env.PUBLIC_DEMO === 'true' && !/^\/api\/(public\/|[a-z-]+\/file\/)/.test(pathname)) {
      return new NextResponse('Not found', { status: 404 })
    }
    // The raw Payload panel is closed to everyone, the keeper included: all staff work happens in
    // «پشت پیشخوان». Its pages send people to the counter; the REST API under /api stays open.
    if (pathname.startsWith('/admin')) {
      const url = req.nextUrl.clone()
      url.pathname = '/counter'
      url.search = ''
      return NextResponse.redirect(url, 307)
    }
    return NextResponse.next({ request: { headers: withSessionHeaders(req) } })
  }

  // «پشت پیشخوان»: the staff space has its own layout; pages read their path for guards.
  if (pathname === '/counter' || pathname.startsWith('/counter/')) {
    if (process.env.PUBLIC_DEMO === 'true') return new NextResponse('Not found', { status: 404 })
    if ((pathname === '/counter/engine' || pathname.startsWith('/counter/engine/')) && !(await isEngineOwner(req))) {
      // the very same 404 as any other unknown counter address, so nothing tells it apart
      const url = req.nextUrl.clone()
      url.pathname = '/counter/__none'
      return NextResponse.rewrite(url, { request: { headers: withSessionHeaders(req, { 'x-counter-path': '/counter/__none' }) } })
    }
    return NextResponse.next({ request: { headers: withSessionHeaders(req, { 'x-counter-path': pathname }) } })
  }

  const [, first] = pathname.split('/')
  if (first === defaultLocale) {
    const url = req.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }
  if (first && (locales as readonly string[]).includes(first)) {
    return NextResponse.next({ headers: pageHeaders(req, pathname.slice(first.length + 1) || '/') })
  }

  // The journal's later pages moved from ?page=2 to /page/2 (so they can be built ahead).
  const pageNo = req.nextUrl.searchParams.get('page')
  if (pageNo && /^\/journal(\/category\/[^/]+)?\/?$/.test(pathname)) {
    const url = req.nextUrl.clone()
    url.searchParams.delete('page')
    url.pathname = Number(pageNo) > 1 ? `${pathname.replace(/\/$/, '')}/page/${Number(pageNo)}` : pathname
    return NextResponse.redirect(url, 308)
  }

  let target = pathname
  if (/^\/m(\/[^/]{1,40})?\/?$/.test(pathname)) target = '/menu'
  else {
    const s = pathname.match(/^\/s\/([^/]{1,80})(\/[^/]{1,40})?\/?$/)
    if (s) target = `/surveys/${s[1]}`
  }

  const url = req.nextUrl.clone()
  url.pathname = `/${defaultLocale}${target === '/' ? '' : target}`

  // «موتورخانه»: a section switched off is not there (the site's own 404); one under repair answers
  // 503 with Retry-After, so search engines keep it and come back. The switches live in this
  // process (filled at start and on every change); until they are, the section's layout decides.
  const section = snapshot() ? sectionOfPath(target) : null
  if (section) {
    const mode = guestModeNow(section)
    if (mode === 'off') {
      url.pathname = `/${defaultLocale}/__off`
      return NextResponse.rewrite(url, { headers: PAGE_HEADERS })
    }
    if (mode === 'maintenance') return NextResponse.rewrite(url, { status: 503, headers: { ...PAGE_HEADERS, 'Retry-After': '3600' } })
  }
  return NextResponse.rewrite(url, { headers: pageHeaders(req, target) })
}

export const config = {
  // Pages (everything except the CMS, APIs, Next internals, metadata routes and files with
  // extensions), plus the CMS and APIs themselves for the public-demo lock above.
  matcher: [
    '/((?!admin|api|_next|brand|robots\\.txt|sitemap\\.xml|llms\\.txt|manifest\\.webmanifest|.*\\.[a-zA-Z0-9]+$).*)',
    '/admin/:path*',
    '/api/:path*',
    '/counter',
    '/counter/:path*',
  ],
}
