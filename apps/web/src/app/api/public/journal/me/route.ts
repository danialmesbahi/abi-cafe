import { json } from '@/lib/security'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'
import { publishedStory, storyState } from '@/modules/content/guests'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** GET /api/public/journal/me?slug=… → a story's likes, and what the guest on this phone did with it. */
export async function GET(req: Request) {
  const closed = await apiGate('journal', req.method)
  if (closed) return closed
  const post = await publishedStory(new URL(req.url).searchParams.get('slug') ?? '')
  if (!post) return json({ error: 'not_found' }, 404)
  const me = membersEnabled() ? await currentMember() : null
  return json(await storyState(post.id, me?.id ?? null))
}
