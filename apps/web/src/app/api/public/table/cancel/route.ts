import { tableCallCancelSchema } from '@abi/contracts'
import { json, sameOrigin } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { cancelCall } from '@/modules/tables/calls'
import { currentSitting } from '@/modules/tables/sitting'

export const dynamic = 'force-dynamic'

/** POST /api/public/table/cancel  { id }: this table ends one of its calls («منصرف شدم» or «اومد»). */
export async function POST(req: Request) {
  const closed = await apiGate('calls', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const body = tableCallCancelSchema.safeParse(await req.json().catch(() => null))
  if (!body.success) return json({ error: 'invalid' }, 400)
  const sitting = await currentSitting()
  if (!sitting) return json({ error: 'no_sitting' }, 401)
  return json({ ok: await cancelCall(body.data.id, sitting.id) })
}
