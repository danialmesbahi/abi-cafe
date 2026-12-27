import { requireGuest } from '@/modules/members/guard'
import { randomUUID } from 'crypto'
import { isAllowedAudioMime, isAllowedPhotoMime, VOICE_LIMITS, VOICE_PHOTO_LIMITS, voiceSubmissionSchema } from '@abi/contracts'
import { getPayloadClient } from '@/lib/payload'
import { CONTAINER_MIME, LIMIT_SCALE, ipHash, json, rateLimit, sameOrigin, sniffAudio, sniffImage, verifyFormToken } from '@/lib/security'
import { apiGate } from '@/modules/engine/server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const DAILY_LIMIT_PER_VISITOR = 8

/**
 * POST /api/public/voices  (multipart/form-data: `file` + `meta` JSON + optional `photo`)
 * Only from a guest with a card (guard.ts). Every submission lands as `pending`; nothing becomes public without a moderator.
 */
export async function POST(req: Request) {
  const closed = await apiGate('voices', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)

  const ip = ipHash(req.headers)
  // a whole café can share one address, so this only stops a flood; a guest's own limit comes below
  const burst = rateLimit(`voice:${ip}`, 20, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited', retryAfter: burst.retryAfter }, 429, { 'Retry-After': String(burst.retryAfter) })

  const length = Number(req.headers.get('content-length') ?? 0)
  if (length > VOICE_LIMITS.maxBytes + VOICE_PHOTO_LIMITS.maxBytes + 64 * 1024) return json({ error: 'too_large' }, 413)

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return json({ error: 'bad_request' }, 400)
  }

  // (after the form is read: a phone still sending its tape would not hear an earlier answer)
  const guest = await requireGuest()
  if (guest instanceof Response) return guest
  const own = rateLimit(guest.id ? `voice:m${guest.id}` : `voice:ip${ip}`, 4, 10 * 60_000)
  if (!own.ok) return json({ error: 'rate_limited', retryAfter: own.retryAfter }, 429, { 'Retry-After': String(own.retryAfter) })

  const file = form.get('file')
  const metaRaw = form.get('meta')
  if (!(file instanceof Blob) || typeof metaRaw !== 'string') return json({ error: 'bad_request' }, 400)

  let meta: unknown
  try {
    meta = JSON.parse(metaRaw)
  } catch {
    return json({ error: 'bad_request' }, 400)
  }
  const parsed = voiceSubmissionSchema.safeParse(meta)
  if (!parsed.success) return json({ error: 'invalid', issues: parsed.error.issues.map((i) => i.path.join('.')) }, 422)
  const data = parsed.data

  const token = verifyFormToken(data.formToken, 'voice')
  if (!token.ok) return json({ error: 'token', reason: token.reason }, 400)

  if (file.size === 0) return json({ error: 'empty' }, 400)
  if (file.size > VOICE_LIMITS.maxBytes) return json({ error: 'too_large' }, 413)
  if (file.type && !isAllowedAudioMime(file.type)) return json({ error: 'unsupported_type' }, 415)

  const buffer = Buffer.from(await file.arrayBuffer())
  const container = sniffAudio(buffer)
  if (!container) return json({ error: 'unsupported_type' }, 415)

  // The optional photo pinned to the voice: an image by its bytes, not its name.
  const photoPart = form.get('photo')
  let photo: { data: Buffer; kind: 'jpeg' | 'png' | 'webp' } | null = null
  if (photoPart instanceof Blob && photoPart.size > 0) {
    if (photoPart.size > VOICE_PHOTO_LIMITS.maxBytes) return json({ error: 'photo_too_large' }, 413)
    if (photoPart.type && !isAllowedPhotoMime(photoPart.type)) return json({ error: 'photo_type' }, 415)
    const data = Buffer.from(await photoPart.arrayBuffer())
    const kind = sniffImage(data)
    if (!kind) return json({ error: 'photo_type' }, 415)
    photo = { data, kind }
  }

  const payload = await getPayloadClient()

  // Durable per-guest cap (works across server instances).
  const recent = await payload.count({
    collection: 'voices',
    overrideAccess: true,
    where: { and: [guest.id ? { member: { equals: guest.id } } : { ipHash: { equals: ip } }, { createdAt: { greater_than: new Date(Date.now() - 864e5).toISOString() } }] },
  })
  if (recent.totalDocs >= DAILY_LIMIT_PER_VISITOR * LIMIT_SCALE) return json({ error: 'rate_limited' }, 429)

  let surveyId: number | undefined
  if (data.surveySlug) {
    const s = await payload.find({ collection: 'surveys', where: { slug: { equals: data.surveySlug } }, limit: 1, depth: 0, overrideAccess: true })
    surveyId = s.docs[0]?.id
  }

  const { mime, ext } = CONTAINER_MIME[container]
  // Normalise peaks to the stored resolution.
  const peaks = downsample(data.peaks, VOICE_LIMITS.peaks)

  let photoId: number | undefined
  try {
    if (photo) {
      const pic = await payload.create({
        collection: 'voice-photos',
        overrideAccess: true,
        data: { public: false },
        file: { data: photo.data, mimetype: `image/${photo.kind}`, name: `photo-${randomUUID()}.${photo.kind === 'jpeg' ? 'jpg' : photo.kind}`, size: photo.data.length },
      })
      photoId = pic.id
    }
    const doc = await payload.create({
      collection: 'voices',
      overrideAccess: true,
      data: {
        status: 'pending',
        title: data.title || undefined,
        displayName: data.displayName || undefined,
        mood: data.mood,
        theme: data.theme,
        durationMs: data.durationMs,
        peaks,
        consentPublish: data.consentPublish,
        source: surveyId ? 'survey' : 'web',
        survey: surveyId,
        photo: photoId,
        ipHash: ip,
        member: guest.id ?? undefined,
      },
      file: { data: buffer, mimetype: mime, name: `voice-${randomUUID()}.${ext}`, size: buffer.length },
    })
    await payload.jobs.queue({ task: 'notifyVoice', input: { voiceId: String(doc.id) } }).catch(() => undefined)
    return json({ ok: true, id: String(doc.id) }, 201)
  } catch (e) {
    if (photoId) await payload.delete({ collection: 'voice-photos', id: photoId, overrideAccess: true }).catch(() => undefined)
    payload.logger.error({ msg: 'voice upload failed', err: e })
    return json({ error: 'server' }, 500)
  }
}

function downsample(values: number[], n: number): number[] {
  if (values.length <= n) return values.map((v) => Math.round(v * 1000) / 1000)
  const out: number[] = []
  const step = values.length / n
  for (let i = 0; i < n; i++) {
    const slice = values.slice(Math.floor(i * step), Math.floor((i + 1) * step))
    out.push(Math.round(Math.max(...slice) * 1000) / 1000)
  }
  return out
}
