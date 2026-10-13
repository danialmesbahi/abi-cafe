import { guestNameSchema } from '@abi/contracts'
import { cleanFa } from '@/lib/persian'
import { ipHash, json, rateLimit, sameOrigin } from '@/lib/security'
import { currentPass, guestTicket, nameGuest } from '@/modules/games/passes'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** POST /api/public/games/me  { name, avatar }: the name and drink a guest plays under. */
export async function POST(req: Request) {
  const closed = await apiGate('games', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const burst = rateLimit(`pass-me:${ipHash(req.headers)}`, 20, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429)
  const pass = await currentPass()
  if (!pass) return json({ error: 'no_pass' }, 401)

  const raw = (await req.json().catch(() => null)) as { name?: unknown; avatar?: unknown } | null
  const parsed = guestNameSchema.safeParse({ name: typeof raw?.name === 'string' ? cleanFa(raw.name) : raw?.name, avatar: raw?.avatar })
  if (!parsed.success) return json({ error: 'invalid', issues: parsed.error.issues.map((i) => i.message) }, 422)

  const named = await nameGuest(pass.id, parsed.data.name, parsed.data.avatar)
  return json({ pass: named, ticket: guestTicket(named) })
}
