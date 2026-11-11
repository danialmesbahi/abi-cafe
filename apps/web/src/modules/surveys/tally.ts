import 'server-only'
import { MOODS } from '@abi/contracts/constants'
import { getPayloadClient } from '@/lib/payload'
import type { PublicQuestion } from './queries'

/**
 * «شیشه‌ها»: how many guests gave each answer, for the jars a guest sees fill once they have
 * answered. Only counts leave the server, never a response; and a question shows its counts only
 * once enough guests have answered it (TALLY_MIN), so no single answer can be told apart.
 */
export const TALLY_MIN = 20

export type Tally = { answered: number; counts: Record<string, number> } | null

/** Questions whose answers drop into jars: one jar per option. */
export const isJarQuestion = (q: Pick<PublicQuestion, 'type'>) => q.type === 'mood' || q.type === 'single'

export async function getTallies(surveyId: string, questions: PublicQuestion[]): Promise<Record<string, Tally>> {
  const jars = questions.filter(isJarQuestion)
  if (!jars.length) return {}
  try {
    const payload = await getPayloadClient()
    const rows = await payload.find({
      collection: 'survey-responses',
      where: { survey: { equals: surveyId } },
      select: { answers: true },
      depth: 0,
      limit: 5000,
      pagination: false,
      overrideAccess: true,
    })
    const out: Record<string, Tally> = {}
    for (const q of jars) {
      const keys = q.options.length ? q.options.map((o) => o.value) : [...MOODS]
      const counts: Record<string, number> = Object.fromEntries(keys.map((k) => [k, 0]))
      let answered = 0
      for (const r of rows.docs) {
        const v = r.answers && typeof r.answers === 'object' ? (r.answers as Record<string, unknown>)[q.id] : undefined
        if (typeof v !== 'string' || !(v in counts)) continue
        counts[v]++
        answered++
      }
      out[q.id] = answered >= TALLY_MIN ? { answered, counts } : null
    }
    return out
  } catch {
    return {}
  }
}
