import { JOURNAL_LIMITS, journalStorySchema } from '@abi/contracts'
import type { Where } from 'payload'
import { getPayloadClient } from '@/lib/payload'
import { LIMIT_SCALE, json, rateLimit, sameOrigin, verifyFormToken } from '@/lib/security'
import { journalGuest } from '@/modules/content/guard'
import { firstLines, textToLexical } from '@/modules/content/guestText'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** An unpublished story of this guest's own (published ones belong to the journal's desk from then on). */
const own = (id: number, memberId: number): Where => ({ and: [{ id: { equals: id } }, { member: { equals: memberId } }, { _status: { not_equals: 'published' } }] })

/** POST /api/public/journal/story: a guest's own story lands on the writing desk as a draft. Nothing is published without the café. */
export async function POST(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const guest = await journalGuest()
  if (guest instanceof Response) return guest
  const burst = rateLimit(`journal-story:${guest.id}`, 5, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(burst.retryAfter) })

  const parsed = journalStorySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: 'invalid', issues: parsed.error.issues.map((i) => i.path.join('.')) }, 422)
  const s = parsed.data
  const token = verifyFormToken(s.formToken, 'journal')
  if (!token.ok) return json({ error: 'token', reason: token.reason }, 400)

  const payload = await getPayloadClient()
  const section = s.section ? await payload.findByID({ collection: 'journal-categories', id: s.section, depth: 0, overrideAccess: true }).catch(() => null) : null
  const now = new Date().toISOString()
  const data = { title: s.title, excerpt: firstLines(s.text) || null, category: section?.id ?? null, content: textToLexical(s.text) as never, guestState: 'waiting' as const, guestAt: now }
  try {
    if (s.id) {
      // onto the story itself, not only a newer version of it: the writer's shelf reads the story
      const { docs } = await payload.update({ collection: 'posts', where: own(s.id, guest.id), data: { ...data, _status: 'draft' }, overrideAccess: true, depth: 0 })
      if (!docs.length) return json({ error: 'not_found' }, 404)
      return json({ ok: true, id: docs[0]!.id })
    }
    const today = await payload.count({
      collection: 'posts',
      where: { and: [{ member: { equals: guest.id } }, { createdAt: { greater_than: new Date(Date.now() - 864e5).toISOString() } }] },
      overrideAccess: true,
    })
    if (today.totalDocs >= JOURNAL_LIMITS.storiesPerDay * LIMIT_SCALE) return json({ error: 'rate_limited' }, 429)
    // its address carries a short tail, so two guests may choose the same title; the desk can shorten it
    const slug = `${s.title}-${Date.now().toString(36).slice(-5)}`
    const doc = await payload.create({ collection: 'posts', data: { ...data, slug, layout: 'essay', member: guest.id, _status: 'draft' }, draft: true, overrideAccess: true, depth: 0 })
    return json({ ok: true, id: doc.id }, 201)
  } catch (e) {
    payload.logger.error({ msg: 'guest story not saved', err: e })
    return json({ error: 'server' }, 500)
  }
}

/** DELETE /api/public/journal/story?id=… : a guest takes back a story that is not on the site. */
export async function DELETE(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const guest = await journalGuest()
  if (guest instanceof Response) return guest
  const id = Number(new URL(req.url).searchParams.get('id'))
  if (!Number.isInteger(id)) return json({ error: 'invalid' }, 422)
  const payload = await getPayloadClient()
  const gone = await payload.delete({ collection: 'posts', where: own(id, guest.id), overrideAccess: true, depth: 0 })
  return gone.docs.length ? json({ ok: true }) : json({ error: 'not_found' }, 404)
}
