import { toFaDigits } from '@/lib/persian'

/** Seconds a guest needs for one question; an optional written or spoken answer is often passed over. */
const SECONDS: Record<string, [required: number, optional: number]> = {
  mood: [6, 6],
  single: [6, 6],
  rating: [6, 6],
  scale: [8, 8],
  multiple: [10, 10],
  text: [25, 12],
  voice: [40, 10],
}

/** Whole minutes a survey takes, at least one. */
export function askMinutes(questions: { type: string; required: boolean }[]): number {
  const seconds = questions.reduce((sum, q) => sum + (SECONDS[q.type]?.[q.required ? 0 : 1] ?? 8), 0)
  return Math.max(1, Math.round(seconds / 60))
}

/** The one line about a survey's size, everywhere it is offered: «۷ پرسش • حدود ۱ دقیقه». */
export function askFacts(questions: { type: string; required: boolean }[]): string {
  return `${toFaDigits(questions.length)} پرسش • حدود ${toFaDigits(askMinutes(questions))} دقیقه`
}
