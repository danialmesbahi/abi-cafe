'use client'

/* eslint-disable @next/next/no-img-element */
import { MOODS, type AnswerValue } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import { MOOD_INK, MOOD_LABELS } from '@/modules/voices/constants'
import type { PublicQuestion } from '../queries'
import styles from './jars.module.css'

export type JarTally = {
  answered: number
  counts: Record<string, number>
} | null

/** The level of beans in a jar, as a share of its inside: all equal until the guest answers. */
const REST = 0.2
const FLOOR = 0.1
const TOP = 0.86

export function jarOptions(q: PublicQuestion): { value: string; label: string; ink?: string }[] {
  if (q.type === 'mood')
    return q.options.length
      ? q.options.map((o) => ({
          value: o.value,
          label: o.label,
          ink: MOOD_INK[o.value as keyof typeof MOOD_INK],
        }))
      : MOODS.map((m) => ({
          value: m,
          label: MOOD_LABELS[m],
          ink: MOOD_INK[m],
        }))
  return q.options.map((o) => ({ value: o.value, label: o.label }))
}

/**
 * «شیشه‌ها»: one glass jar on the counter for each answer. A tap drops a coffee bean into the
 * guest's jar; then every jar rises to how many guests gave that answer (only counts, and only
 * once enough guests have answered: tally.ts), so the guest sees at once where they stand. Before
 * the tap all jars stand at the same level, so the crowd never leads the answer.
 */
export function JarShelf({
  question,
  tally,
  picked,
  onPick,
  labelledBy,
  locked = false,
  changeable = false,
}: {
  question: PublicQuestion
  tally: JarTally
  picked: AnswerValue | undefined
  onPick: (v: string) => void
  labelledBy: string
  locked?: boolean
  /** in the survey a guest may change their mind: the bean moves to the other jar */
  changeable?: boolean
}) {
  const options = jarOptions(question)
  const revealed = typeof picked === 'string' && picked !== ''
  // the guest's own answer counts too (it may not be in the cached tally yet)
  const counts = Object.fromEntries(options.map((o) => [o.value, (tally?.counts[o.value] ?? 0) + (revealed && picked === o.value ? 1 : 0)]))
  const total = Object.values(counts).reduce((a, b) => a + b, 0)
  const most = Math.max(1, ...Object.values(counts))
  const level = (v: string) => {
    if (!revealed) return REST
    if (!tally) return v === picked ? REST + 0.07 : REST
    return FLOOR + (TOP - FLOOR) * (counts[v] / most)
  }

  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className={styles.shelf} data-n={options.length} data-revealed={revealed || undefined}>
      {options.map((o, k) => {
        const mine = picked === o.value
        const share = tally && revealed ? Math.round((counts[o.value] / total) * 100) : null
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={mine}
            disabled={locked || (!changeable && revealed && !mine)}
            className={styles.jar}
            style={
              {
                '--fill': level(o.value),
                '--dot': o.ink,
                '--k': k,
              } as React.CSSProperties
            }
            onClick={() => (changeable ? !mine : !revealed) && onPick(o.value)}
          >
            <span className={styles.body}>
              <span className={styles.glass} aria-hidden="true">
                <span className={styles.beans} />
                {mine && <img className={styles.drop} src="/brand/ask/bean-160.webp" alt="" width={160} height={160} decoding="async" />}
                <img
                  className={styles.jarArt}
                  src="/brand/ask/jar-320.webp"
                  srcSet="/brand/ask/jar-320.webp 320w, /brand/ask/jar-560.webp 560w"
                  sizes="(min-width: 900px) 132px, 30vw"
                  alt=""
                  width={320}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className={styles.tag}>
                {o.ink && <span className={styles.dot} aria-hidden="true" />}
                {o.label}
              </span>
            </span>
            <span className={styles.share} aria-hidden={share === null}>
              {share !== null ? `${toFaDigits(share)}٪` : mine ? 'دانه تو' : ''}
            </span>
          </button>
        )
      })}
    </div>
  )
}
