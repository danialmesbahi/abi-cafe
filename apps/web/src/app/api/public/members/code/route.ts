import { memberCodeSchema } from '@abi/contracts'
import { normalizeMobile } from '@abi/contracts/members'
import { ipHash, json, rateLimit, sameOrigin, verifyFormToken } from '@/lib/security'
import { requestCode } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/**
 * POST /api/public/members/code  { phone, token }
 * «کارت آبی»: send a sign-in code by SMS. Every code costs money, so besides the number's own
 * limits (one a minute, five a day) an address may ask for 30 an hour (a whole café shares one).
 */
export async function POST(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const body = memberCodeSchema.safeParse(await req.json().catch(() => null))
  if (!body.success) return json({ error: 'invalid' }, 400)
  if (!verifyFormToken(body.data.token, 'member', { minAgeMs: 800 }).ok) return json({ error: 'token' }, 400)
  const mobile = normalizeMobile(body.data.phone)
  if (!mobile) return json({ error: 'phone' }, 422)

  const flood = rateLimit(`member-code:${ipHash(req.headers)}`, 30, 3600_000)
  if (!flood.ok) return json({ error: 'rate_limited', retryAfter: flood.retryAfter }, 429, { 'Retry-After': String(flood.retryAfter) })

  const sent = await requestCode(mobile)
  if (!sent.ok) return json({ error: sent.error, retryAfter: sent.retryAfter }, sent.error === 'off' ? 404 : sent.error === 'sms' ? 502 : 429)
  return json(sent)
}
