import { ipHash, json, rateLimit, sameOrigin } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { standingFor } from '@/modules/members/card'
import { currentMember, markRankSeen } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'

export const dynamic = 'force-dynamic'

/** POST /api/public/members/seen: the guest has seen their rank's moment. The rank is the server's own, never the page's word. */
export async function POST(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  if (!rateLimit(`member-seen:${ipHash(req.headers)}`, 60, 10 * 60_000).ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  const { standing } = await standingFor(me.id)
  await markRankSeen(me.id, standing.tier)
  return json({ ok: true, seen: standing.tier })
}
