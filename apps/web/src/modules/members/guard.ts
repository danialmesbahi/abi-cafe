import 'server-only'
import { json } from '@/lib/security'
import { guestMode } from '@/modules/engine/server'
import { currentMember } from './server'
import { membersEnabled } from './sms'

/** Who is doing this: a member, or `id: null` while cards are switched off and nobody can sign in. */
export interface Guest {
  id: number | null
  name: string
}

/**
 * The server's side of `needGuest` (gate.ts), for every public route a guest writes through:
 *
 *   const guest = await requireGuest()
 *   if (guest instanceof Response) return guest
 *
 * 401 `signed_out` unless this phone holds a card with a name on it. While new sign-ins are closed
 * (no SMS provider, or «کارت آبی» not fully on in «موتورخانه») everyone passes, as before the cards.
 */
export async function requireGuest(): Promise<Guest | Response> {
  const off: Guest = { id: null, name: '' }
  if (!membersEnabled()) return off
  const me = await currentMember()
  if (me?.view.name) return { id: me.id, name: me.view.name }
  if ((await guestMode('members')) !== 'on') return off
  return json({ error: 'signed_out' }, 401)
}
