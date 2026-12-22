import 'server-only'
import { json } from '@/lib/security'
import { requireGuest } from '@/modules/members/guard'

/**
 * Who is writing to the journal: the guest signed in on this phone, else the answer to send. Every
 * word here stands beside somebody's name, so while the cards are closed nobody can write.
 */
export async function journalGuest(): Promise<{ id: number; name: string } | Response> {
  const guest = await requireGuest()
  if (guest instanceof Response) return guest
  return guest.id === null ? json({ error: 'off' }, 503) : { id: guest.id, name: guest.name }
}
