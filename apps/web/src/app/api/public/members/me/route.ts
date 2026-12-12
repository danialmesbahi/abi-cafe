import { memberProfileSchema } from '@abi/contracts'
import { isAllowedPhotoMime } from '@abi/contracts/constants'
import { MEMBER_PHOTO } from '@abi/contracts/members'
import { cleanFa } from '@/lib/persian'
import { ipHash, json, rateLimit, sameOrigin, sniffImage } from '@/lib/security'
import { memberCard } from '@/modules/members/card'
import { currentMember, deleteMember, setMarketing, setTheme, updateProfile, type ProfileChange } from '@/modules/members/server'
import { MODE_CHOICES, type ModeChoice } from '@/lib/theme'
import { membersEnabled } from '@/modules/members/sms'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'

/** GET /api/public/members/me: the card this phone holds and where it stands (401 when none). */
export async function GET() {
  const closed = await apiGate('members', 'GET')
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  const me = await currentMember()
  return me ? json({ member: me.view, card: await memberCard(me.id) }) : json({ error: 'signed_out' }, 401)
}

/**
 * POST /api/public/members/me  (multipart: `meta` JSON { name, avatar, removePhoto? } + optional `photo`)
 * The guest writes their own card. The photo is checked by its bytes, then re-encoded by Payload.
 */
export async function POST(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const burst = rateLimit(`member-me:${ipHash(req.headers)}`, 30, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)

  const form = await req.formData().catch(() => null)
  if (!form) return json({ error: 'invalid' }, 400)
  let meta: { name?: unknown; avatar?: unknown; removePhoto?: unknown } | null = null
  try {
    meta = JSON.parse(String(form.get('meta') ?? ''))
  } catch {
    return json({ error: 'invalid' }, 400)
  }
  const parsed = memberProfileSchema.safeParse({ name: typeof meta?.name === 'string' ? cleanFa(meta.name) : meta?.name, avatar: meta?.avatar })
  if (!parsed.success) return json({ error: 'invalid', issues: parsed.error.issues.map((i) => i.message) }, 422)

  const change: ProfileChange = { name: parsed.data.name, avatar: parsed.data.avatar }
  const part = form.get('photo')
  if (part instanceof Blob && part.size > 0) {
    if (part.size > MEMBER_PHOTO.maxBytes) return json({ error: 'photo_too_large' }, 413)
    if (part.type && !isAllowedPhotoMime(part.type)) return json({ error: 'photo_type' }, 415)
    const data = Buffer.from(await part.arrayBuffer())
    const kind = sniffImage(data)
    if (!kind) return json({ error: 'photo_type' }, 415)
    change.photo = { data, kind }
  } else if (meta?.removePhoto === true) change.photo = null

  return json({ member: await updateProfile(me.id, change) })
}

/** PATCH /api/public/members/me  { marketing: boolean } or { theme }: news by SMS, the site's look. */
export async function PATCH(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const burst = rateLimit(`member-me:${ipHash(req.headers)}`, 30, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  const body = (await req.json().catch(() => null)) as { marketing?: unknown; theme?: unknown } | null
  if (typeof body?.theme === 'string') {
    if (!MODE_CHOICES.includes(body.theme as ModeChoice)) return json({ error: 'invalid' }, 400)
    await setTheme(me.id, body.theme as ModeChoice)
    return json({ ok: true, theme: body.theme })
  }
  if (typeof body?.marketing !== 'boolean') return json({ error: 'invalid' }, 400)
  await setMarketing(me.id, body.marketing)
  return json({ ok: true, marketing: body.marketing })
}

/** DELETE /api/public/members/me: the guest tears up their card. */
export async function DELETE(req: Request) {
  const closed = await apiGate('members', req.method)
  if (closed) return closed
  if (!membersEnabled()) return json({ error: 'off' }, 404)
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const me = await currentMember()
  if (!me) return json({ error: 'signed_out' }, 401)
  await deleteMember(me.id)
  return json({ ok: true })
}
