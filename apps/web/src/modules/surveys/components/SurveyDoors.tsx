'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon } from '@/ui/Icon'
import { surveyDoneKey } from '../handoff'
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
          <li key={s.id}>
            <Link href={`/surveys/${s.slug}`} className={styles.door} data-done={done || undefined}>
              <span className={styles.doorWords}>
                <span className={`display ${styles.doorTitle}`}>{s.title}</span>
                <span className={styles.doorFacts}>{done ? 'پاسخت رسیده' : s.facts}</span>
              </span>
              <span className={styles.doorKey} aria-hidden="true">
                <Icon name={done ? 'check' : 'arrowDown'} size={24} stroke={2.6} />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
