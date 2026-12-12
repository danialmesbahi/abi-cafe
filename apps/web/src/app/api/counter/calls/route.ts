import { json } from '@/lib/security'
import { deviceAsked, staffCalls, waitForChange } from '@/modules/tables/calls'
import { getStaff } from '@/modules/counter/session'

export const dynamic = 'force-dynamic'

/**
 * GET /api/counter/calls?v=&heard=&hold=1: the calls this person answers; with `hold`, held open
 * up to 20 s until something moves. `heard` lists the calls on this device's screen: that is what tells the guest
 * the bell really reached someone.
 */
export async function GET(req: Request) {
  const staff = await getStaff()
  if (!staff) return json({ error: 'signed_out' }, 401)
  const url = new URL(req.url)
  const heard = (url.searchParams.get('heard') ?? '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 50)
  deviceAsked(staff.id as number, heard)
  if (url.searchParams.has('hold')) await waitForChange(Number(url.searchParams.get('v')) || 0, req.signal)
  deviceAsked(staff.id as number, [])
  return json(await staffCalls(staff))
}
