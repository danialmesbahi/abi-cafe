import type { QuestionShape, QuestionType } from '@abi/contracts/constants'

/** A question as stored by Payload's blocks field (only the parts we read). */
export interface StoredQuestion {
  id?: string | null
  blockType: string
  prompt?: string | null
  help?: string | null
  required?: boolean | null
  options?: { label?: string | null; value: string; id?: string | null }[] | null
  min?: number | null
  max?: number | null
  minLabel?: string | null
  maxLabel?: string | null
  maxLength?: number | null
  placeholder?: string | null
}

/** Payload assigns every block row a stable `id`: we use it as the question id. */
export function toQuestionShapes(questions: StoredQuestion[]): QuestionShape[] {
  return questions
    .filter((q): q is StoredQuestion & { id: string } => Boolean(q.id))
    .map((q) => ({
      id: q.id,
      type: q.blockType as QuestionType,
      required: q.required,
      options: q.options?.map((o) => ({ value: o.value })) ?? null,
      min: q.min,
      max: q.max,
      maxLength: q.maxLength,
    }))
}
