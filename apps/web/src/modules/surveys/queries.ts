import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import type { Survey } from '@/payload-types'
import type { StoredQuestion } from './shape'

export interface PublicQuestion {
  id: string
  type: StoredQuestion['blockType']
  prompt: string
  help?: string
  required: boolean
  options: { label: string; value: string }[]
  min?: number
  max?: number
  minLabel?: string
  maxLabel?: string
  maxLength?: number
  placeholder?: string
}

export interface PublicSurvey {
  id: string
  slug: string
  title: string
  intro?: string
  outro?: string
  state: 'open' | 'closed'
  oncePerVisitor: boolean
  questions: PublicQuestion[]
}

export const isSurveyOpen = (s: Pick<Survey, 'status' | 'closesAt'>) =>
  s.status === 'open' && (!s.closesAt || new Date(s.closesAt).getTime() > Date.now())

export function toPublicSurvey(s: Survey): PublicSurvey {
  return {
    id: String(s.id),
    slug: s.slug ?? String(s.id),
    title: s.title,
    intro: s.intro || undefined,
    outro: s.outro || undefined,
    state: isSurveyOpen(s) ? 'open' : 'closed',
    oncePerVisitor: s.oncePerVisitor !== false,
    questions: ((s.questions ?? []) as unknown as StoredQuestion[])
      .filter((q) => q.id)
      .map((q) => ({
        id: q.id!,
        type: q.blockType,
        prompt: q.prompt ?? '',
        help: q.help || undefined,
        required: Boolean(q.required),
        options: (q.options ?? []).map((o) => ({ label: o.label ?? o.value, value: o.value })),
        min: q.min ?? undefined,
        max: q.max ?? undefined,
        minLabel: q.minLabel || undefined,
        maxLabel: q.maxLabel || undefined,
        maxLength: q.maxLength ?? undefined,
        placeholder: q.placeholder || undefined,
      })),
  }
}

export async function getSurveyBySlug(slug: string): Promise<PublicSurvey | null> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'surveys', where: { slug: { equals: slug } }, overrideAccess: false, limit: 1, depth: 0 })
  return res.docs[0] ? toPublicSurvey(res.docs[0]) : null
}

export async function getOpenSurveys(): Promise<PublicSurvey[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'surveys', where: { status: { equals: 'open' } }, overrideAccess: false, limit: 20, depth: 0, sort: '-updatedAt' })
  return res.docs.filter(isSurveyOpen).map(toPublicSurvey)
}
