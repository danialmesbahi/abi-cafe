import { passClaimSchema } from '@abi/contracts'
import { normalizePassCode } from '@abi/contracts/games'
import { ipHash, json, overLimit, rateLimit, sameOrigin } from '@/lib/security'
import { claimPass } from '@/modules/games/passes'
import { apiGate } from '@/modules/engine/server'
import { requireGuest } from '@/modules/members/guard'

export const dynamic = 'force-dynamic'

/**
 * POST /api/public/games/claim  { code }
 * A guest with a card (guard.ts) claims a pass from the counter. Only wrong codes count against an address, since a
 * whole café can share one (the Wi‑Fi); 20 misses in 10 minutes against 100 million codes keeps
 * guessing hopeless, and a generous flood limit covers everything else.
 */
const MISSES = [20, 10 * 60_000] as const
export async function POST(req: Request) {
  const closed = await apiGate('games', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const ip = ipHash(req.headers)
  const flood = rateLimit(`pass:${ip}`, 200, 10 * 60_000)
  const misses = overLimit(`pass-miss:${ip}`, ...MISSES)
  const wait = !flood.ok ? flood.retryAfter : misses.over ? misses.retryAfter : 0
  if (wait) return json({ error: 'rate_limited', retryAfter: wait }, 429, { 'Retry-After': String(wait) })

  const body = passClaimSchema.safeParse(await req.json().catch(() => null))
  const code = body.success ? normalizePassCode(body.data.code) : null
  if (!code) return json({ error: 'unknown' }, 400)

  const guest = await requireGuest()
  if (guest instanceof Response) return guest
  const claim = await claimPass(code, guest.id ?? undefined)
  if (!claim.ok && claim.error === 'unknown') rateLimit(`pass-miss:${ip}`, ...MISSES)
  if (!claim.ok) return json({ error: claim.error }, claim.error === 'unknown' ? 404 : 409)
  return json({ pass: claim.pass })
}
