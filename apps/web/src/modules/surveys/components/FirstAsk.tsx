'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MOODS, type AnswerValue } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import { MOOD_INK, MOOD_LABELS } from '@/modules/voices/constants'
import { handOffFirstAnswer, surveyDoneKey } from '../handoff'
import type { PublicQuestion } from '../queries'
import styles from './firstAsk.module.css'

/**
 * The survey's first question, answered in place on the home page: a tap keeps the answer and
 * opens the survey on its second question (handoff.ts). A guest who has already answered sees
 * a thank-you instead.
 */
export function FirstAsk({ surveyId, slug, question, promptId }: { surveyId: string; slug: string; question: PublicQuestion; promptId: string }) {
  const router = useRouter()
  const [picked, setPicked] = useState<AnswerValue>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(surveyDoneKey(surveyId))) setDone(true)
    } catch {
      /* storage unavailable: ask anyway */
    }
  }, [surveyId])

  if (done) return <p className={styles.thanks}>پاسخت رسیده؛ ممنون که گفتی.</p>

  const answer = (v: AnswerValue) => {
    setPicked(v)
    handOffFirstAnswer(surveyId, question.id, v)
    router.push(`/surveys/${slug}`)
  }

  const keys: { value: string | number; label: string; ink?: string }[] =
    question.type === 'mood'
      ? question.options.length
        ? question.options.map((o) => ({ value: o.value, label: o.label, ink: MOOD_INK[o.value as keyof typeof MOOD_INK] ?? 'var(--tile)' }))
        : MOODS.map((m) => ({ value: m, label: MOOD_LABELS[m], ink: MOOD_INK[m] }))
      : question.type === 'rating'
        ? Array.from({ length: question.max ?? 5 }, (_, k) => ({ value: k + 1, label: toFaDigits(k + 1) }))
        : question.options.map((o) => ({ value: o.value, label: o.label }))

  return (
    <div role="radiogroup" aria-labelledby={promptId} className={styles.keys} data-type={question.type}>
      {keys.map((k) => (
        <button
          key={k.value}
          type="button"
          role="radio"
          aria-checked={picked === k.value}
          aria-label={question.type === 'rating' ? `${k.label} از ${toFaDigits(question.max ?? 5)}` : undefined}
          className={`toggle ${styles.key}`}
          style={k.ink ? ({ '--dot': k.ink } as React.CSSProperties) : undefined}
          onClick={() => answer(k.value)}
          disabled={picked !== null}
        >
          {k.ink && <span className={styles.dot} aria-hidden="true" />}
          {k.label}
        </button>
      ))}
    </div>
  )
}
