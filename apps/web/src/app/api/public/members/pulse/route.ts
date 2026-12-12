import { ipHash, json, rateLimit } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { latestLine } from '@/modules/members/card'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'

export const dynamic = 'force-dynamic'

/**
 * GET /api/public/members/pulse: the newest line of this card's ledger, asked every few seconds
 * while the code is on screen, so the stamp lands the moment the cashier presses. A whole café can
 * share one address, so the tight limit is per card.
 */
export async function GET(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!rateLimit(`member-pulse-ip:${ipHash(req.headers)}`, 3000, 10 * 60_000).ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  if (!rateLimit(`member-pulse:${me.id}`, 240, 10 * 60_000).ok) return json({ error: 'rate_limited' }, 429)
  return json({ last: await latestLine(me.id) })
}
