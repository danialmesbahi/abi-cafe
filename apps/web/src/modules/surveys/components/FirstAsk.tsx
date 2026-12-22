'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { AnswerValue } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import { handOffFirstAnswer, surveyDoneKey } from '../handoff'
import type { PublicQuestion } from '../queries'
import { Answers } from './Answers'
import styles from './firstAsk.module.css'

/**
 * The survey's first question, answered in place on the home page with the survey's own keys.
 * A tap keeps the answer (handoff.ts) and turns the line under it into the key to the rest of the
 * survey, which opens on its second question; the guest can still change their answer before going
 * on. A first question that needs more than a tap (`question` missing) leaves only the way in. A
 * guest who has already sent the survey sees a thank-you instead.
 */
export function FirstAsk({ surveyId, slug, count, facts, question, promptId }: { surveyId: string; slug: string; count: number; facts: string; question?: PublicQuestion; promptId: string }) {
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

  const answer = (v: AnswerValue) => {
    if (!question) return
    setPicked(v)
    handOffFirstAnswer(surveyId, question.id, v)
    router.prefetch(`/surveys/${slug}`)
  }

  const rest = count - 1
  return (
    <div className={styles.ask}>
      {question && <Answers q={question} value={picked} onChange={answer} surveySlug={slug} labelledBy={promptId} />}
      <div className={styles.next} aria-live="polite">
        {picked !== null || !question ? (
          <Button href={`/surveys/${slug}`} variant="cream" size="big">
            {!question ? 'شروع' : rest > 0 ? `${toFaDigits(rest)} پرسش دیگر` : 'فرستادن'}
            <Icon name="arrowDown" size={20} stroke={2.6} />
          </Button>
        ) : (
          <p className={styles.facts}>{facts}</p>
        )}
      </div>
    </div>
  )
}
