import { ipHash, json, rateLimit } from '@/lib/security'
import { passFor } from '@/modules/members/card'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** GET /api/public/members/pass: this minute's code for the card this phone holds (401 when none). */
export async function GET(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  const burst = rateLimit(`member-pass:${ipHash(req.headers)}`, 240, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  return json(await passFor(me.id))
}
