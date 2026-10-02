import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { aggregateSurvey, type SurveyResults } from '@/modules/surveys/results'
import { toQuestionShapes, type StoredQuestion } from '@/modules/surveys/shape'
import type { Staff } from '../../session'

export type QType = 'single' | 'multiple' | 'rating' | 'scale' | 'text' | 'mood' | 'voice'
export interface DraftQuestion {
  id?: string
  type: QType
  prompt: string
  help: string
  required: boolean
  options: { value: string; label: string }[]
  min: number | null
  max: number | null
  minLabel: string
  maxLabel: string
  maxLength: number | null
  placeholder: string
}
export interface NoteSurvey {
  id: number
  slug: string
  title: string
  intro: string
  outro: string
  status: 'draft' | 'open' | 'closed'
  closesAt: string | null
  oncePerVisitor: boolean
  questions: DraftQuestion[]
  results: SurveyResults
  updatedAt: string
}

const toDraft = (q: StoredQuestion): DraftQuestion => ({
  id: q.id ?? undefined,
  type: q.blockType as QType,
  prompt: q.prompt ?? '',
  help: q.help ?? '',
  required: Boolean(q.required),
  options: (q.options ?? []).map((o) => ({ value: o.value, label: o.label ?? o.value })),
  min: q.min ?? null,
  max: q.max ?? null,
  minLabel: q.minLabel ?? '',
  maxLabel: q.maxLabel ?? '',
  maxLength: q.maxLength ?? null,
  placeholder: q.placeholder ?? '',
})

export async function getNotebook(staff: Staff): Promise<NoteSurvey[]> {
  const payload = await getPayloadClient()
  const surveys = await payload.find({ collection: 'surveys', sort: '-updatedAt', limit: 40, depth: 0, pagination: false, user: staff, overrideAccess: false })
  return Promise.all(
    surveys.docs.map(async (s) => {
      const stored = (s.questions ?? []) as StoredQuestion[]
      const rows = await payload.find({ collection: 'survey-responses', where: { survey: { equals: s.id } }, limit: 5000, depth: 0, sort: '-createdAt', pagination: false, user: staff, overrideAccess: false })
      return {
        id: s.id,
        slug: s.slug ?? String(s.id),
        title: s.title,
        intro: s.intro ?? '',
        outro: s.outro ?? '',
        status: (s.status ?? 'draft') as NoteSurvey['status'],
        closesAt: s.closesAt ?? null,
        oncePerVisitor: s.oncePerVisitor !== false,
        questions: stored.map(toDraft),
        results: aggregateSurvey(toQuestionShapes(stored), stored, rows.docs),
        updatedAt: s.updatedAt,
      }
    }),
  )
}
