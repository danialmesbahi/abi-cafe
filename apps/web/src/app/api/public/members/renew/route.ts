import { ipHash, json, rateLimit, sameOrigin } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { currentMember, renewOwnCode } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'

export const dynamic = 'force-dynamic'

/** POST /api/public/members/renew: a lost card. This card gets a new code and the old one stops working. */
export async function POST(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  if (!rateLimit(`member-renew-ip:${ipHash(req.headers)}`, 30, 10 * 60_000).ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  if (!rateLimit(`member-renew:${me.id}`, 5, 60 * 60_000).ok) return json({ error: 'rate_limited' }, 429)
  await renewOwnCode(me.id)
  return json({ ok: true })
}
