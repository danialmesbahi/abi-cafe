import { journalMarkSchema } from '@abi/contracts'
import type { Where } from 'payload'
import { getPayloadClient } from '@/lib/payload'
import { json, rateLimit, sameOrigin } from '@/lib/security'
import { journalGuest } from '@/modules/content/guard'
import { publishedStory, storyState } from '@/modules/content/guests'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** POST /api/public/journal/mark { slug, kind: like | save, on } → the story's state after it. */
export async function POST(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const guest = await journalGuest()
  if (guest instanceof Response) return guest
  const burst = rateLimit(`journal-mark:${guest.id}`, 60, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(burst.retryAfter) })

  const parsed = journalMarkSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: 'invalid' }, 422)
  const { slug, kind, on } = parsed.data
  const post = await publishedStory(slug)
  if (!post) return json({ error: 'not_found' }, 404)

  const payload = await getPayloadClient()
  const mine: Where = { and: [{ member: { equals: guest.id } }, { post: { equals: post.id } }, { kind: { equals: kind } }] }
  if (!on) await payload.delete({ collection: 'journal-marks', where: mine, overrideAccess: true })
  else {
    const there = await payload.count({ collection: 'journal-marks', where: mine, overrideAccess: true })
    // two quick taps: the second meets the unique index and changes nothing
    if (!there.totalDocs) await payload.create({ collection: 'journal-marks', data: { member: guest.id, post: post.id, kind }, overrideAccess: true, depth: 0 }).catch(() => undefined)
  }
  return json(await storyState(post.id, guest.id))
}
