import { JOURNAL_LIMITS, journalNoteSchema } from '@abi/contracts'
import { getPayloadClient } from '@/lib/payload'
import { LIMIT_SCALE, ipHash, json, rateLimit, sameOrigin, verifyFormToken } from '@/lib/security'
import { journalGuest } from '@/modules/content/guard'
import { publishedStory, storyState } from '@/modules/content/guests'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : (v as number | null | undefined))

/** POST /api/public/journal/note: a guest's note in a story's guestbook. It waits until the counter has read it. */
export async function POST(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const guest = await journalGuest()
  if (guest instanceof Response) return guest
  const burst = rateLimit(`journal-note:${guest.id}`, 5, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(burst.retryAfter) })

  const parsed = journalNoteSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: 'invalid' }, 422)
  const data = parsed.data
  const token = verifyFormToken(data.formToken, 'journal')
  if (!token.ok) return json({ error: 'token', reason: token.reason }, 400)
  const post = await publishedStory(data.slug)
  if (!post) return json({ error: 'not_found' }, 404)
  if (post.notesOpen === false) return json({ error: 'closed' }, 409)

  const payload = await getPayloadClient()
  const today = await payload.count({
    collection: 'journal-notes',
    where: { and: [{ member: { equals: guest.id } }, { createdAt: { greater_than: new Date(Date.now() - 864e5).toISOString() } }] },
    overrideAccess: true,
  })
  if (today.totalDocs >= JOURNAL_LIMITS.notesPerDay * LIMIT_SCALE) return json({ error: 'rate_limited' }, 429)

  let parent: number | undefined
  if (data.parent) {
    // an answer hangs under a note everyone can read on this very story; an answer to an answer hangs beside it
    const to = await payload.findByID({ collection: 'journal-notes', id: data.parent, depth: 0, overrideAccess: true }).catch(() => null)
    if (!to || idOf(to.post) !== post.id || to.status !== 'approved') return json({ error: 'not_found' }, 404)
    parent = idOf(to.parent) ?? to.id
  }
  await payload.create({
    collection: 'journal-notes',
    data: { post: post.id, parent, member: guest.id, body: data.body, status: 'pending', ipHash: ipHash(req.headers) },
    overrideAccess: true,
    depth: 0,
  })
  return json(await storyState(post.id, guest.id), 201)
}

/** DELETE /api/public/journal/note?id=… : a guest takes their own note back. */
export async function DELETE(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const guest = await journalGuest()
  if (guest instanceof Response) return guest
  const id = Number(new URL(req.url).searchParams.get('id'))
  if (!Number.isInteger(id)) return json({ error: 'invalid' }, 422)
  const payload = await getPayloadClient()
  const gone = await payload.delete({ collection: 'journal-notes', where: { and: [{ id: { equals: id } }, { member: { equals: guest.id } }] }, overrideAccess: true, depth: 0 })
  return gone.docs.length ? json({ ok: true }) : json({ error: 'not_found' }, 404)
}
