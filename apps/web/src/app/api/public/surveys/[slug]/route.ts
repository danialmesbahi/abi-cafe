import { createHash } from 'crypto'
import { cookies } from 'next/headers'
import { surveyResponseSchema, validateAnswers } from '@abi/contracts'
import { getPayloadClient } from '@/lib/payload'
import { SECURE_COOKIES } from '@/lib/site'
import { LIMIT_SCALE, ipHash, json, rateLimit, sameOrigin, verifyFormToken } from '@/lib/security'
import { isSurveyOpen } from '@/modules/surveys/queries'
import { toQuestionShapes, type StoredQuestion } from '@/modules/surveys/shape'
import { apiGate } from '@/modules/engine/server'
import { requireGuest } from '@/modules/members/guard'

export const dynamic = 'force-dynamic'

/** POST /api/public/surveys/:slug → store one validated response, once per card (guard.ts). */
export async function POST(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const closed = await apiGate('surveys', req.method)
  if (closed) return closed
  if (!sameOrigin(req.headers)) return json({ error: 'origin' }, 403)
  const { slug } = await ctx.params
  const ip = ipHash(req.headers)
  const guest = await requireGuest()
  if (guest instanceof Response) return guest
  // (a whole café can share one address: a guest with a card has a limit of their own)
  const burst = rateLimit(guest.id ? `survey:m${guest.id}` : `survey:${ip}`, 6, 10 * 60_000)
  if (!burst.ok) return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(burst.retryAfter) })

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return json({ error: 'bad_request' }, 400)
  }
  const parsed = surveyResponseSchema.safeParse(body)
  if (!parsed.success) return json({ error: 'invalid' }, 422)
  const token = verifyFormToken(parsed.data.formToken, 'survey', { minAgeMs: 3000 })
  if (!token.ok) return json({ error: 'token', reason: token.reason }, 400)

  const payload = await getPayloadClient()
  const found = await payload.find({ collection: 'surveys', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })
  const survey = found.docs[0]
  if (!survey || survey.status === 'draft') return json({ error: 'not_found' }, 404)
  if (!isSurveyOpen(survey)) return json({ error: 'closed' }, 410)

  const jar = await cookies()
  const cookieName = `abi_sv_${survey.id}`
  const visitorKey = createHash('sha256').update(`${ip}|${survey.id}`).digest('hex').slice(0, 32)
  if (survey.oncePerVisitor !== false) {
    if (!guest.id && jar.get(cookieName)) return json({ error: 'already_submitted' }, 409)
    const dup = await payload.count({
      collection: 'survey-responses',
      overrideAccess: true,
      where: { and: [{ survey: { equals: survey.id } }, guest.id ? { member: { equals: guest.id } } : { visitorKey: { equals: visitorKey } }] },
    })
    if (dup.totalDocs >= (guest.id ? 1 : 3 * LIMIT_SCALE)) return json({ error: 'already_submitted' }, 409) // shared café wifi: allow a table, not a flood
  }

  const questions = (survey.questions ?? []) as unknown as StoredQuestion[]
  const result = validateAnswers(toQuestionShapes(questions), parsed.data.answers)
  if (!result.ok) return json({ error: 'invalid_answers', fields: result.errors }, 422)

  await payload.create({
    collection: 'survey-responses',
    overrideAccess: true,
    data: {
      survey: survey.id,
      answers: result.answers,
      source: parsed.data.source?.slice(0, 40) || 'web',
      elapsedSec: parsed.data.elapsedSec,
      ipHash: ip,
      visitorKey,
      member: guest.id ?? undefined,
    },
  })
  const count = await payload.count({ collection: 'survey-responses', overrideAccess: true, where: { survey: { equals: survey.id } } })
  await payload.update({ collection: 'surveys', id: survey.id, overrideAccess: true, data: { responseCount: count.totalDocs }, context: { disableRevalidate: true } })

  if (!guest.id) jar.set(cookieName, '1', { httpOnly: true, sameSite: 'lax', secure: SECURE_COOKIES, maxAge: 60 * 60 * 24 * 365, path: '/' })
  return json({ ok: true }, 201)
}
