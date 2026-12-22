import 'server-only'
import { json } from '@/lib/security'
import { membersEnabled } from '@/modules/members/sms'
import { currentMember } from '@/modules/members/server'

/**
 * Who is writing to the journal: the guest signed in on this phone, else the answer to send. With
 * the guest cards switched off on this server nobody can write here (every word needs a card).
 */
export async function journalGuest(): Promise<{ id: number; name: string } | Response> {
  if (!membersEnabled()) return json({ error: 'off' }, 503)
  const me = await currentMember()
  return me ? { id: me.id, name: me.view.name } : json({ error: 'signed_out' }, 401)
}
