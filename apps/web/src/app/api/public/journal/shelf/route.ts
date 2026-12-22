import { json } from '@/lib/security'
import { journalGuest } from '@/modules/content/guard'
import { getShelf } from '@/modules/content/guests'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** GET /api/public/journal/shelf → «قفسه من»: the signed-in guest's kept stories, own stories and notes. */
export async function GET(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  const guest = await journalGuest()
  return guest instanceof Response ? guest : json(await getShelf(guest.id))
}
