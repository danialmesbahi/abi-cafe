'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/ui/Button'
import { Card } from '@/ui/Card'
import { Icon } from '@/ui/Icon'
import { surveyDoneKey } from '../handoff'
import { onPaper } from './water'
import styles from './survey.module.css'

/** The open surveys on `/surveys`, each a way down into the water; one this phone has sent says so. */
export function SurveyDoors({ surveys }: { surveys: { id: string; slug: string; title: string; facts: string }[] }) {
  const [sent, setSent] = useState<string[]>([])
  useEffect(() => {
    try {
      setSent(surveys.filter((s) => localStorage.getItem(surveyDoneKey(s.id))).map((s) => s.id))
    } catch {
      /* storage unavailable: they all look new */
    }
  }, [surveys])
  if (!surveys.length) return null
  return (
    <ul className={styles.doors}>
      {surveys.map((s) => {
        const done = sent.includes(s.id)
        return (
          <Card as="li" tone="paper" key={s.id} className={`${onPaper} ${styles.door}`}>
            <h2 className={`display ${styles.doorTitle}`}>{s.title}</h2>
            <p className={styles.doorFacts}>{done ? 'پاسخت رسیده. ممنون که گفتی.' : s.facts}</p>
            <Button href={`/surveys/${s.slug}`} variant={done ? 'ghost' : 'navy'} size="big" aria-label={`${done ? 'دیدن' : 'شروع'} «${s.title}»`}>
              {done ? 'دیدن' : 'شروع'}
              <Icon name={done ? 'check' : 'arrowDown'} size={22} stroke={2.6} />
            </Button>
          </Card>
        )
      })}
    </ul>
  )
}
