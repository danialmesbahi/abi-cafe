'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { handOffFirstAnswer, surveyDoneKey } from '../handoff'
import type { PublicQuestion } from '../queries'
import { JarShelf, type JarTally } from './JarShelf'
import styles from './jars.module.css'

/**
 * The survey's first question on the home page, as jars on the counter. The guest's bean drops,
 * the jars show where everyone stands, and the rest of the survey is one key away (its answer
 * waits in sessionStorage: handoff.ts). A guest who has already sent the survey sees the jars
 * as they stand, with a thank-you.
 */
export function HomeJars({ surveyId, slug, count, question, tally, promptId }: { surveyId: string; slug: string; count: number; question: PublicQuestion; tally: JarTally; promptId: string }) {
  const router = useRouter()
  const [picked, setPicked] = useState<string>()
  const [done, setDone] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(surveyDoneKey(surveyId))) setDone(true)
    } catch {
      /* storage unavailable: ask anyway */
    }
  }, [surveyId])

  const pick = (v: string) => {
    setPicked(v)
    handOffFirstAnswer(surveyId, question.id, v)
    router.prefetch(`/surveys/${slug}`)
  }

  const rest = count - 1
  return (
    <>
      <JarShelf question={question} tally={tally} picked={picked} onPick={pick} labelledBy={promptId} locked={done} />
      <div className={styles.after} aria-live="polite">
        {done ? (
          <p className={styles.afterLine}>پاسخت رسیده؛ ممنون که گفتی.</p>
        ) : picked ? (
          <>
            <p className={styles.afterLine}>
              {tally ? 'دانه‌ات افتاد. ببین بقیه چه گفته‌اند.' : 'دانه‌ات افتاد. شیشه‌ها با جواب مهمان‌ها پر می‌شوند.'}
            </p>
            <Link href={`/surveys/${slug}`} className={`btn btn--clay ${styles.next}`}>
              {rest > 0 ? `${toFaDigits(rest)} پرسش دیگر` : 'فرستادن'} <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
          </>
        ) : (
          <p className={styles.hint}>روی شیشه‌ات بزن؛ یک دانه قهوه داخلش می‌افتد.</p>
        )}
      </div>
    </>
  )
}
