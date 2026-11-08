import { tableOpenSchema } from '@abi/contracts'
import { ipHash, json, rateLimit, sameOrigin, verifyFormToken } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { activeTable, startSitting } from '@/modules/tables/sitting'

export const dynamic = 'force-dynamic'

/** POST /api/public/table/open  { code, token }: a scan of a table's QR starts an hour at that table. */
export async function POST(req: Request) {
  const closed = await apiGate('calls', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const body = tableOpenSchema.safeParse(await req.json().catch(() => null))
  if (!body.success) return json({ error: 'invalid' }, 400)
  if (!verifyFormToken(body.data.token, 'table', { minAgeMs: 0 }).ok) return json({ error: 'token' }, 400)
  const flood = rateLimit(`table-open:${ipHash(req.headers)}`, 240, 3600_000)
  if (!flood.ok) return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(flood.retryAfter) })
  // a poster's or campaign's code, or a table that is switched off: the menu opens as usual, no bell
  const table = await activeTable(body.data.code)
  if (!table) return json({ error: 'not_a_table' }, 404)
  return json({ ok: true, table: table.name, until: await startSitting(body.data.code) })
}
