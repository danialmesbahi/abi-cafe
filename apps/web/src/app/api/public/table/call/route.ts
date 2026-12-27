import { tableCallSchema } from '@abi/contracts'
import { json, rateLimit, sameOrigin } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { requireGuest } from '@/modules/members/guard'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'
import { placeCall } from '@/modules/tables/calls'
import { OPEN_REASON } from '@/modules/tables/limits'
import { currentSitting } from '@/modules/tables/sitting'

export const dynamic = 'force-dynamic'

/**
 * POST /api/public/table/call  { reason, retry? }: only a sitting started from a table's QR can
 * call (the signed cookie stands in for the form token), a few times in ten minutes,
 * and only a guest with a card. An urgent call asks for nothing: it rings for anyone at the table.
 */
export async function POST(req: Request) {
  const closed = await apiGate('calls', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const body = tableCallSchema.safeParse(await req.json().catch(() => null))
  if (!body.success) return json({ error: 'invalid' }, 400)
  const sitting = await currentSitting()
  if (!sitting) return json({ error: 'no_sitting' }, 401)
  const flood = rateLimit(`table-call:${sitting.id}`, 20, 600_000)
  if (!flood.ok) return json({ error: 'rate_limited', retryAfter: flood.retryAfter }, 429, { 'Retry-After': String(flood.retryAfter) })
  let member: number | null
  if (body.data.reason === OPEN_REASON) member = membersEnabled() ? ((await currentMember())?.id ?? null) : null
  else {
    const guest = await requireGuest()
    if (guest instanceof Response) return guest
    member = guest.id
  }
  const placed = await placeCall(sitting, body.data.reason, !!body.data.retry, member)
  if (placed.ok) return json(placed)
  return placed.error === 'soon' ? json(placed, 429, { 'Retry-After': String(placed.retryAfter) }) : json(placed, 409)
}
