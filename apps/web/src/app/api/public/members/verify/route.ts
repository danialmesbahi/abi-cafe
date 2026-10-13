import { memberVerifySchema } from '@abi/contracts'
import { normalizeMobile, normalizeOtp } from '@abi/contracts/members'
import { ipHash, json, overLimit, rateLimit, sameOrigin } from '@/lib/security'
import { verifyCode } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/**
 * POST /api/public/members/verify  { phone, code }
 * The code from the SMS signs this phone in (and makes the card the first time). Each code dies
 * after five wrong tries; wrong codes also count against the address (40 an hour).
 */
const MISSES = [40, 3600_000] as const
export async function POST(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const ip = ipHash(req.headers)
  const misses = overLimit(`member-miss:${ip}`, ...MISSES)
  if (misses.over) return json({ error: 'rate_limited', retryAfter: misses.retryAfter }, 429, { 'Retry-After': String(misses.retryAfter) })

  const body = memberVerifySchema.safeParse(await req.json().catch(() => null))
  const mobile = body.success ? normalizeMobile(body.data.phone) : null
  const code = body.success ? normalizeOtp(body.data.code) : null
  if (!mobile || !code) return json({ error: 'invalid' }, 400)

  const result = await verifyCode(mobile, code, req.headers.get('user-agent'))
  if (!result.ok) {
    if (result.error === 'wrong' || result.error === 'spent') rateLimit(`member-miss:${ip}`, ...MISSES)
    return json(result, result.error === 'blocked' ? 403 : 400)
  }
  return json(result)
}
