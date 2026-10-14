import { cookies, headers } from 'next/headers'
import { doorSpareSchema } from '@abi/contracts'
import { ipHash, json, rateLimit, sameOrigin } from '@/lib/security'
import { SECURE_COOKIES } from '@/lib/site'
import { SPARE_COOKIE, carriedCookies, doorsOf, drop, hostOf, isEmpty, mint } from '@/modules/site/doors'

export const dynamic = 'force-dynamic'

/**
 * POST /api/public/door/spare `{ state }` → `{ t }`: a spare ticket for this visit (modules/site/doors.ts),
 * kept by the page for the service worker, and in an httpOnly cookie for the bridge. Each call
 * replaces the visitor's previous spare. Nothing to carry (signed out, nothing kept) → `{ t: null }`.
 */
export async function POST(req: Request) {
  const h = await headers()
  if (!sameOrigin(h) || !doorsOf(hostOf(h))) return json({ error: 'forbidden' }, 403)
  if (!rateLimit(`door:${ipHash(h)}`, 40, 60_000).ok) return json({ error: 'slow down' }, 429)
  const text = await req.text()
  if (text.length > 30_000) return json({ error: 'too large' }, 413)
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return json({ error: 'invalid' }, 400)
  }
  const parsed = doorSpareSchema.safeParse(body)
  if (!parsed.success) return json({ error: 'invalid' }, 400)

  const jar = await cookies()
  drop(jar.get(SPARE_COOKIE)?.value)
  const carried = { cookies: carriedCookies((n) => jar.get(n)?.value), state: parsed.data.state }
  if (isEmpty(carried)) {
    jar.delete(SPARE_COOKIE)
    return json({ t: null })
  }
  const t = mint(carried, h.get('user-agent'), 'spare')
  jar.set(SPARE_COOKIE, t, { httpOnly: true, secure: SECURE_COOKIES, sameSite: 'lax', path: '/', maxAge: 12 * 3600 })
  return json({ t })
}
