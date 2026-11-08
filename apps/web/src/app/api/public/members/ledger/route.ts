import { ipHash, json, rateLimit } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { ledgerPage } from '@/modules/members/card'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'

export const dynamic = 'force-dynamic'

/** GET /api/public/members/ledger?page=2: more of this card's history. */
export async function GET(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!rateLimit(`member-ledger:${ipHash(req.headers)}`, 120, 10 * 60_000).ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  const page = Number(new URL(req.url).searchParams.get('page') ?? 1)
  if (!Number.isInteger(page) || page < 1 || page > 1000) return json({ error: 'invalid' }, 400)
  return json(await ledgerPage(me.id, page))
}
