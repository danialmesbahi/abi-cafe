import { json, sameOrigin } from '@/lib/security'
import { signOut } from '@/modules/members/server'

export const dynamic = 'force-dynamic'

/** POST /api/public/members/logout: this phone leaves the card (the card stays). */
export async function POST(req: Request) {
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  await signOut()
  return json({ ok: true })
}
