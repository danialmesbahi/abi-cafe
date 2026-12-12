'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MOODS, type AnswerValue } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import { MOOD_LABELS } from '@/modules/voices/constants'
import { handOffFirstAnswer, surveyDoneKey } from '../handoff'
import type { PublicQuestion } from '../queries'
import styles from './firstAsk.module.css'

/**
 * The survey's first question, answered in place on the home page with the site's toggles.
 * A tap keeps the answer (handoff.ts) and brings up the key to the rest of the survey, which opens
 * on its second question; the guest can still change their answer before going on. A guest who
 * has already sent the survey sees a thank-you instead.
 */
export function FirstAsk({ surveyId, slug, count, question, promptId }: { surveyId: string; slug: string; count: number; question: PublicQuestion; promptId: string }) {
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

  if (done) return <p className={styles.thanks}>پاسخت رسیده. ممنون که گفتی.</p>

  const answer = (v: string | number) => {
    setPicked(v)
    handOffFirstAnswer(surveyId, question.id, v)
    router.prefetch(`/surveys/${slug}`)
  }

  const keys: { value: string | number; label: string }[] =
    question.type === 'mood'
      ? question.options.length
        ? question.options.map((o) => ({ value: o.value, label: o.label }))
        : MOODS.map((m) => ({ value: m, label: MOOD_LABELS[m] }))
      : question.type === 'rating'
        ? Array.from({ length: question.max ?? 5 }, (_, k) => ({ value: k + 1, label: toFaDigits(k + 1) }))
        : question.options.map((o) => ({ value: o.value, label: o.label }))

  const rest = count - 1
  return (
    <div className={styles.ask}>
      <div role="radiogroup" aria-labelledby={promptId} className={styles.keys} data-type={question.type}>
        {keys.map((k) => (
          <button
            key={k.value}
            type="button"
            role="radio"
            aria-checked={picked === k.value}
            aria-label={question.type === 'rating' ? `${k.label} از ${toFaDigits(question.max ?? 5)}` : undefined}
            className="toggle"
            onClick={() => answer(k.value)}
          >
            {k.label}
          </button>
        ))}
      </div>
      <div className={styles.next} aria-live="polite">
        {picked !== null && (
          <Link href={`/surveys/${slug}`} className="btn">
            {rest > 0 ? `${toFaDigits(rest)} پرسش دیگر` : 'فرستادن'} <span className="arrow arrow--fwd" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}
