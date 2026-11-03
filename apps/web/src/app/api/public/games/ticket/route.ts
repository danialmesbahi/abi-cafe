import { json } from '@/lib/security'
import { currentPass, guestTicket } from '@/modules/games/passes'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** GET /api/public/games/ticket: a fresh ticket for the game server, while the pass is good. */
export async function GET() {
  const closed = await apiGate('games', 'GET')
  if (closed) return closed
  const pass = await currentPass()
  if (!pass) return json({ error: 'no_pass' }, 401, { 'Cache-Control': 'no-store' })
  if (!pass.name) return json({ error: 'no_name' }, 409, { 'Cache-Control': 'no-store' })
  return json({ ticket: guestTicket(pass), pass }, 200, { 'Cache-Control': 'no-store' })
}
