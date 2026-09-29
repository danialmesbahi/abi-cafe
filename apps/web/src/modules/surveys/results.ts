import { MOODS, ratingBounds, type AnswerValue, type QuestionShape } from '@abi/contracts/constants'
import type { StoredQuestion } from './shape'

export interface ResponseRow {
  id: number | string
  createdAt: string
  answers?: unknown
  source?: string | null
}

export type QuestionResult =
  | { id: string; type: 'single' | 'multiple' | 'mood'; prompt: string; answered: number; counts: { value: string; label: string; count: number }[] }
  | { id: string; type: 'rating' | 'scale'; prompt: string; answered: number; average: number | null; distribution: { value: number; count: number }[] }
  | { id: string; type: 'text'; prompt: string; answered: number; latest: { text: string; at: string }[] }
  | { id: string; type: 'voice'; prompt: string; answered: number; voiceIds: string[] }

export interface SurveyResults {
  total: number
  last7Days: number
  bySource: { source: string; count: number }[]
  questions: QuestionResult[]
}

const answersOf = (r: ResponseRow) => (r.answers && typeof r.answers === 'object' ? (r.answers as Record<string, AnswerValue>) : {})

/** Pure aggregation over stored responses: used by the admin results view and tests. */
export function aggregateSurvey(shapes: QuestionShape[], stored: StoredQuestion[], rows: ResponseRow[], now = Date.now()): SurveyResults {
  const promptOf = new Map(stored.map((q) => [q.id ?? '', q.prompt ?? '']))
  const labelsOf = new Map(stored.map((q) => [q.id ?? '', new Map((q.options ?? []).map((o) => [o.value, o.label ?? o.value]))]))

  const sources = new Map<string, number>()
  for (const r of rows) sources.set(r.source || 'web', (sources.get(r.source || 'web') ?? 0) + 1)

  const questions = shapes.map((q): QuestionResult => {
    const prompt = promptOf.get(q.id) ?? ''
    const values = rows.map((r) => ({ v: answersOf(r)[q.id], at: r.createdAt })).filter((x) => x.v !== undefined && x.v !== null && x.v !== '')
    switch (q.type) {
      case 'single':
      case 'multiple':
      case 'mood': {
        const labels = labelsOf.get(q.id) ?? new Map<string, string>()
        const keys = q.type === 'mood' && !(q.options?.length) ? [...MOODS] : (q.options ?? []).map((o) => o.value)
        const counts = new Map<string, number>(keys.map((k) => [k, 0]))
        for (const { v } of values) for (const x of Array.isArray(v) ? v : [v]) if (typeof x === 'string') counts.set(x, (counts.get(x) ?? 0) + 1)
        return {
          id: q.id,
          type: q.type,
          prompt,
          answered: values.length,
          counts: [...counts].map(([value, count]) => ({ value, label: labels.get(value) ?? value, count })),
        }
      }
      case 'rating':
      case 'scale': {
        const { min, max } = ratingBounds(q)
        const nums = values.map((x) => x.v).filter((v): v is number => typeof v === 'number')
        const distribution = Array.from({ length: max - min + 1 }, (_, i) => ({ value: min + i, count: nums.filter((n) => n === min + i).length }))
        return {
          id: q.id,
          type: q.type,
          prompt,
          answered: nums.length,
          average: nums.length ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100 : null,
          distribution,
        }
      }
      case 'text':
        return {
          id: q.id,
          type: 'text',
          prompt,
          answered: values.length,
          latest: values.slice(0, 50).map((x) => ({ text: String(x.v), at: x.at })),
        }
      case 'voice':
        return { id: q.id, type: 'voice', prompt, answered: values.length, voiceIds: values.map((x) => String(x.v)) }
    }
  })

  return {
    total: rows.length,
    last7Days: rows.filter((r) => now - new Date(r.createdAt).getTime() < 7 * 864e5).length,
    bySource: [...sources].map(([source, count]) => ({ source, count })).sort((a, b) => b.count - a.count),
    questions,
  }
}

const csvCell = (v: unknown) => {
  const s = Array.isArray(v) ? v.join(' | ') : v === null || v === undefined ? '' : String(v)
  // Neutralise spreadsheet formula injection.
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

export function responsesToCsv(stored: StoredQuestion[], rows: ResponseRow[]): string {
  const qs = stored.filter((q) => q.id)
  const header = ['response_id', 'submitted_at', 'source', ...qs.map((q) => q.prompt ?? q.id)]
  const lines = rows.map((r) => {
    const a = answersOf(r)
    return [r.id, r.createdAt, r.source ?? '', ...qs.map((q) => a[q.id!])].map(csvCell).join(',')
  })
  return [header.map(csvCell).join(','), ...lines].join('\r\n')
}
