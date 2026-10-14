import { cookies, headers } from 'next/headers'
import { cookieOptions, doorHeaders, safePath, take } from '@/modules/site/doors'

export const dynamic = 'force-dynamic'

/**
 * GET /api/public/door/in?t=…&to=/… : the other half of a move between the site's two addresses.
 * A good ticket sets this address's own sign-in cookies and puts back what the browser kept on
 * the other address (the tray, voices heard), then opens the page. A bad or used ticket just
 * opens the page.
 */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const to = safePath(url.searchParams.get('to'))
  const h = await headers()
  const carried = take(url.searchParams.get('t'), h.get('user-agent'))
  if (!carried) return new Response(null, { status: 302, headers: { ...doorHeaders, Location: to } })

  const jar = await cookies()
  for (const [name, value] of Object.entries(carried.cookies)) jar.set(name, value, cookieOptions(name, value))
  const data = JSON.stringify({ s: carried.state, to }).replace(/</g, '\\u003c')
  const html = `<!doctype html><html lang="fa-IR" dir="rtl"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f6f1e6"><title>کافه آبی</title><style>html{background:#f6f1e6}</style></head><body><script>
var d=${data};try{for(var k in d.s)if(/^abi\\./.test(k))localStorage.setItem(k,d.s[k])}catch(e){}location.replace(d.to)
</script></body></html>`
  return new Response(html, { headers: { ...doorHeaders, 'Content-Type': 'text/html; charset=utf-8' } })
}
