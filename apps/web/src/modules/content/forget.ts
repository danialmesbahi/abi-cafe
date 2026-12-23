import 'server-only'
import { getPayloadClient } from '@/lib/payload'

/**
 * A guest tears up their card: their likes and their shelf go, the stories nobody has published go,
 * and what already stands on the journal's wall (a story, a note in a guestbook) stays without a name.
 */
export async function forgetJournalGuest(memberId: number) {
  const payload = await getPayloadClient()
  const mine = { member: { equals: memberId } }
  await payload.delete({ collection: 'journal-marks', where: mine, overrideAccess: true })
  await payload.delete({ collection: 'journal-notes', where: { and: [mine, { status: { not_equals: 'approved' } }] }, overrideAccess: true })
  await payload.update({ collection: 'journal-notes', where: mine, data: { member: null }, overrideAccess: true, depth: 0 })
  await payload.delete({ collection: 'posts', where: { and: [mine, { _status: { not_equals: 'published' } }] }, overrideAccess: true })
  await payload.update({ collection: 'posts', where: mine, data: { member: null }, overrideAccess: true, depth: 0 })
}
