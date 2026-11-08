import { json, rateLimit } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'
import { callsVersion, tableCalls, tableCooldowns, waitForChange } from '@/modules/tables/calls'
import { currentSitting } from '@/modules/tables/sitting'

export const dynamic = 'force-dynamic'

/** GET /api/public/table/state?v=: this table's calls, held open up to 20 s until something moves. */
export async function GET(req: Request) {
  const closed = await apiGate('calls', req.method)
  if (closed) return closed
  const sitting = await currentSitting()
  if (!sitting) return json({ error: 'no_sitting' }, 401)
  if (!rateLimit(`table-state:${sitting.sid}`, 90, 60_000).ok) return json({ error: 'rate_limited' }, 429)
  const since = Number(new URL(req.url).searchParams.get('v')) || 0
  await waitForChange(since, req.signal)
  const v = callsVersion()
  return json({ v, table: sitting.name, until: sitting.until, calls: await tableCalls(sitting.id), wait: tableCooldowns(sitting.id) })
}
