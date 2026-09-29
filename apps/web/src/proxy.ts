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
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  const [, first] = pathname.split('/')
  if (first === defaultLocale) {
    const url = req.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }
  if (first && (locales as readonly string[]).includes(first)) return NextResponse.next()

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
  // Everything except the CMS, APIs, Next internals, metadata routes and files with extensions.
  matcher: ['/((?!admin|api|_next|brand|robots\\.txt|sitemap\\.xml|llms\\.txt|manifest\\.webmanifest|.*\\.[a-zA-Z0-9]+$).*)'],
}
