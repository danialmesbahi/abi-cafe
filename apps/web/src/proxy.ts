import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, locales } from '@/i18n/config'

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
 * The claims inside the session cookie, read without verifying the signature: good enough to
 * choose where to send someone, never to grant anything (Payload verifies on every request).
 */
function tokenClaims(req: NextRequest): { keys?: string[]; roles?: string[]; active?: boolean } | null {
  const token = req.cookies.get('payload-token')?.value
  const body = token?.split('.')[1]
  if (!body) return null
  try {
    const json = atob(body.replace(/-/g, '+').replace(/_/g, '/'))
    const claims = JSON.parse(json) as { exp?: number; keys?: string[]; roles?: string[]; active?: boolean }
    if (claims.exp && claims.exp * 1000 < Date.now()) return null
    return claims
  } catch {
    return null
  }
}
const holdsKeeperKey = (c: { keys?: string[]; roles?: string[]; active?: boolean }) =>
  c.active !== false && (c.keys?.length ? c.keys.includes('staff') : Boolean(c.roles?.includes('admin')))

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Public demo (PUBLIC_DEMO=true, e.g. shared through a tunnel): the CMS and its APIs are not
  // reachable from outside; only the public endpoints and file downloads the site itself uses.
  if (pathname.startsWith('/admin') || pathname.startsWith('/api')) {
    if (process.env.PUBLIC_DEMO === 'true' && !/^\/api\/(public\/|[a-z-]+\/file\/)/.test(pathname)) {
      return new NextResponse('Not found', { status: 404 })
    }
    // One door for staff: the panel's own sign-in page sends people to «در آبی» and back.
    if (pathname === '/admin/login') {
      const url = req.nextUrl.clone()
      const back = req.nextUrl.searchParams.get('redirect')
      url.pathname = '/counter/login'
      url.search = ''
      url.searchParams.set('next', back && back.startsWith('/admin') ? back : '/admin')
      return NextResponse.redirect(url, 307)
    }
    // The raw panel is the keeper's advanced tool: everyone else is taken back to their rooms.
    // (A courtesy redirect only; Payload's own `access.admin` and every collection rule still decide.)
    if (pathname.startsWith('/admin')) {
      const who = tokenClaims(req)
      if (!who) {
        const url = req.nextUrl.clone()
        url.pathname = '/counter/login'
        url.search = ''
        url.searchParams.set('next', pathname)
        return NextResponse.redirect(url, 307)
      }
      if (!holdsKeeperKey(who)) {
        const url = req.nextUrl.clone()
        url.pathname = '/counter'
        url.search = ''
        return NextResponse.redirect(url, 307)
      }
    }
    return NextResponse.next({ request: { headers: withSessionHeaders(req) } })
  }

  // «پشت پیشخوان»: the staff space has its own layout; pages read their path for guards.
  if (pathname === '/counter' || pathname.startsWith('/counter/')) {
    if (process.env.PUBLIC_DEMO === 'true') return new NextResponse('Not found', { status: 404 })
    return NextResponse.next({ request: { headers: withSessionHeaders(req, { 'x-counter-path': pathname }) } })
  }

  const [, first] = pathname.split('/')
  if (first === defaultLocale) {
    const url = req.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }
  if (first && (locales as readonly string[]).includes(first)) return NextResponse.next()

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
  return NextResponse.rewrite(url)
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
