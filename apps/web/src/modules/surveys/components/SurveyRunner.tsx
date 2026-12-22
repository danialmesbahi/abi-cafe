'use client'
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react'
import type { AnswerValue } from '@abi/contracts/constants'
import { track, getSource } from '@/modules/analytics/client'
import { needGuest } from '@/modules/members/gate'
import { toFaDigits } from '@/lib/persian'
import { fetchToken } from '@/modules/voices/components/audio'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Notice } from '@/ui/Notice'
import { Press } from '@/ui/Press'
import { askFacts } from '../askTime'
import type { PublicQuestion, PublicSurvey } from '../queries'
import { surveyDoneKey, surveyStoreKey, type SavedSurvey } from '../handoff'
import { Answers as AnswerKeys } from './Answers'
import { Bubbles, Shore, underwater, Water } from './Sea'
import sea from './sea.module.css'
import styles from './survey.module.css'

type Answers = Record<string, AnswerValue>
type Stage = 'intro' | 'questions' | 'sending' | 'done' | 'already' | 'error'

/** how long the surface takes to pass out of sight (sea.module.css: surface-goes) */
const DIVE_MS = 1000

/**
 * A survey is a dive: it starts on the surface, under the harbour's sky, and every question lies
 * a step deeper, down to the humpback at the end. One question a screen; the rope at the side is
 * the way so far and the way left, and each of its knots goes to that question. A feeling, a
 * single choice or a rating moves on by itself after the tap (the guest can always come back).
 * `cards`: guest cards are on, so the start key asks for one first (members/gate.ts).
 * Answers survive a refresh (sessionStorage) and a failed send.
 */
export function SurveyRunner({ survey, cards }: { survey: PublicSurvey; cards: boolean }) {
  const storeKey = surveyStoreKey(survey.id)
  const [stage, setStage] = useState<Stage>('intro')
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [error, setError] = useState<string | null>(null)
  const [dir, setDir] = useState<1 | -1>(1)
  // the surface stays on screen while it passes out of sight
  const [leaving, setLeaving] = useState(false)
  // nothing is written back until what was saved has been read (else the empty first state wins)
  const [restored, setRestored] = useState(false)
  const startedAt = useRef<number>(0)
  const token = useRef<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const qs = survey.questions
  const q = qs[i]

  useEffect(() => {
    try {
      if (localStorage.getItem(surveyDoneKey(survey.id))) return setStage('already')
      const saved = sessionStorage.getItem(storeKey)
      if (saved) {
        const s = JSON.parse(saved) as SavedSurvey
        setAnswers(s.answers ?? {})
        setI(Math.min(s.i ?? 0, qs.length - 1))
        // the first answer was given on the home page: carry on from the next question
        if (s.begun)
          void needGuest('survey').then((ok) => {
            if (!ok) return
            startedAt.current = Date.now()
            setStage('questions')
            track('survey_start', { survey: survey.slug, from: 'home' })
          })
      }
    } catch {
      /* storage unavailable: fine */
    }
    setRestored(true)
    void fetchToken('survey').then((t) => (token.current = t))
  }, [storeKey, qs.length, survey.id, survey.slug])

  useEffect(() => {
    if (!restored) return
    try {
      sessionStorage.setItem(storeKey, JSON.stringify({ answers, i }))
    } catch {
      /* ignore */
    }
  }, [answers, i, storeKey, restored])

  useEffect(() => {
    if (stage === 'questions') cardRef.current?.focus({ preventScroll: true })
  }, [i, stage])

  const begin = async () => {
    if (!(await needGuest('survey'))) return
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLeaving(true)
      setTimeout(() => setLeaving(false), DIVE_MS)
    }
    startedAt.current = Date.now()
    setStage('questions')
    track('survey_start', { survey: survey.slug })
  }

  const setAnswer = (v: AnswerValue, autoAdvance = false, wait = 460) => {
    if (!q) return
    setAnswers((a) => ({ ...a, [q.id]: v }))
    setError(null)
    if (autoAdvance && i < qs.length - 1) {
      // The answer was just given, so advance without re-validating against stale state.
      const from = i
      setTimeout(() => {
        setDir(1)
        setI((x) => (x === from ? Math.min(qs.length - 1, x + 1) : x))
      }, wait)
    }
  }

  const isAnswered = (question: PublicQuestion) => {
    const v = answers[question.id]
    return !(v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0))
  }

  const go = (d: 1 | -1) => {
    if (d === 1 && q?.required && !isAnswered(q)) return setError('این پرسش پاسخ لازم دارد.')
    setDir(d)
    setError(null)
    setI((x) => Math.max(0, Math.min(qs.length - 1, x + d)))
  }

  const send = async (again = false) => {
    const missing = qs.findIndex((x) => x.required && !isAnswered(x))
    if (missing >= 0) {
      setI(missing)
      return setError('این پرسش پاسخ لازم دارد.')
    }
    setStage('sending')
    const t = token.current ?? (await fetchToken('survey'))
    const clean = Object.fromEntries(Object.entries(answers).filter(([, v]) => !(v === '' || (Array.isArray(v) && !v.length))))
    try {
      const res = await fetch(`/api/public/surveys/${encodeURIComponent(survey.slug)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: clean,
          elapsedSec: Math.round((Date.now() - startedAt.current) / 1000),
          source: getSource() ?? 'web',
          website: '',
          formToken: t ?? '',
        }),
      })
      if (res.status === 201) {
        setStage('done')
        track('survey_complete', { survey: survey.slug })
        try {
          sessionStorage.removeItem(storeKey)
          if (survey.oncePerVisitor) localStorage.setItem(surveyDoneKey(survey.id), '1')
        } catch {
          /* ignore */
        }
        return
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> }
      if (body.error === 'signed_out') {
        if (!again && (await needGuest('survey', { again: true }))) return void send(true)
        return setError('برای فرستادن باید وارد شوی. پاسخ‌هایت نگه داشته شده.'), setStage('error')
      }
      if (body.error === 'already_submitted') return setStage('already')
      if (body.error === 'closed') return setError('این نظرسنجی همین حالا بسته شد. ممنون از وقتی که گذاشتی.'), setStage('error')
      if (body.error === 'token') token.current = await fetchToken('survey')
      if (body.error === 'invalid_answers' && body.fields) {
        const bad = qs.findIndex((x) => body.fields![x.id])
        if (bad >= 0) {
          setI(bad)
          setStage('questions')
          return setError('این پاسخ پذیرفته نشد؛ دوباره نگاه کن.')
        }
      }
      setError('فرستادن ناموفق بود. پاسخ‌هایت نگه داشته شده؛ دوباره امتحان کن.')
      setStage('error')
    } catch {
      setError('اتصال برقرار نشد. پاسخ‌هایت نگه داشته شده؛ وقتی وصل شدی دوباره بفرست.')
      setStage('error')
    }
  }

  // the humpback is waiting at the bottom: have its drawing in hand before the guest gets there
  const near = stage === 'questions' && i >= qs.length - 2
  useEffect(() => {
    if (near) new Image().src = WHALE
  }, [near])

  const answeredCount = qs.filter(isAnswered).length
  const over = stage === 'done' || stage === 'already'
  const depth = over ? 1 : stage === 'intro' ? 0 : 0.34 + 0.52 * (qs.length > 1 ? i / (qs.length - 1) : 0)

  return (
    <div className={sea.scene} data-stage={stage}>
      <Water depth={depth} />
      {(stage === 'intro' || leaving) && (
        <Shore
          leaving={leaving}
          sky={
            <>
              <h1 className={`display ${styles.title}`} data-long={survey.title.length > 34 || undefined}>
                {survey.title}
              </h1>
              {survey.intro && <p className={styles.lede}>{survey.intro}</p>}
            </>
          }
        >
          <div className={styles.start}>
            <Button variant="cream" size="big" className={styles.begin} onClick={() => void begin()}>
              {answeredCount > 0 ? 'ادامه' : 'شروع'}
              <Icon name="arrowDown" size={22} stroke={2.6} />
            </Button>
            <p className={styles.facts}>{askFacts(qs)}</p>
            <p className={styles.fine}>{cards ? `پاسخت با کارت آبی‌ات ثبت می‌شود${survey.oncePerVisitor ? '، هر کارت یک بار' : ''}.` : 'بی‌نام است. فقط پاسخ‌ها ذخیره می‌شوند.'}</p>
          </div>
        </Shore>
      )}
      {over && (
        <Final
          title={stage === 'done' ? 'رسید. ممنون!' : 'پاسخت را قبلاً گرفته‌ایم.'}
          body={stage === 'done' ? (survey.outro ?? 'نظرت به دست ما رسید.') : 'ممنون. هر نفر یک بار، تا نظرها از همه باشد.'}
        />
      )}
      {!over && stage !== 'intro' && q && (
        <div className={`${underwater} ${styles.dive}`} data-first={leaving || undefined}>
          <Bubbles key={`b-${q.id}`} />
          <ol className={styles.rope} aria-label={`پرسش ${toFaDigits(i + 1)} از ${toFaDigits(qs.length)}`}>
            {qs.map((x, k) => (
              <li key={x.id} data-state={k === i ? 'current' : isAnswered(x) ? 'done' : k < i ? 'passed' : 'todo'}>
                <Press onClick={() => (setDir(k > i ? 1 : -1), setError(null), setI(k))} aria-label={`پرسش ${toFaDigits(k + 1)}`} aria-current={k === i ? 'step' : undefined}>
                  <span>{k === i && toFaDigits(k + 1)}</span>
                </Press>
              </li>
            ))}
          </ol>

          <div key={q.id} ref={cardRef} tabIndex={-1} className={styles.q} data-dir={dir} aria-live="polite">
            <div className={styles.ask}>
              <h2 className={`display ${styles.prompt}`} id={`q-${q.id}`} data-long={q.prompt.length > 60 || undefined}>
                {q.prompt}
              </h2>
              {(q.help || !q.required) && <p className={styles.help}>{[q.help, !q.required && !q.help?.includes('اختیاری') ? 'اختیاری است.' : null].filter(Boolean).join(' ')}</p>}
            </div>
            <div className={styles.answers}>
              <AnswerKeys q={q} value={answers[q.id]} onChange={setAnswer} surveySlug={survey.slug} />
              {error && (
                <Notice tone="error" role="alert">
                  {error}
                </Notice>
              )}
            </div>
          </div>

          <div className={styles.nav}>
            {i === qs.length - 1 ? (
              <Button variant="cream" size="big" onClick={() => void send()} disabled={stage === 'sending'}>
                {stage === 'sending' ? 'در حال فرستادن…' : stage === 'error' ? 'دوباره بفرست' : 'بفرست'}
              </Button>
            ) : (
              <Button variant={!isAnswered(q) && !q.required ? 'ghostLight' : 'cream'} size="big" onClick={() => go(1)}>
                {!isAnswered(q) && !q.required ? 'رد شو' : 'بعدی'}
                <Icon name="arrowDown" size={20} stroke={2.6} />
              </Button>
            )}
            {i > 0 && (
              <Button variant="ghostLight" round aria-label="قبلی" onClick={() => go(-1)}>
                <Icon name="arrowUp" size={22} stroke={2.4} />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const WHALE = '/brand/footer/whale-1000.webp'

/** The bottom of the dive: the café's humpback swims in over the thanks. */
export function Final({ title, body }: { title: string; body: string }) {
  return (
    <div className={`${underwater} ${styles.final}`} role="status">
      <img className={styles.whale} src={WHALE} alt="" width={1000} height={420} decoding="async" />
      <div className={styles.finalWords}>
        <h1 className={`display ${styles.title}`}>{title}</h1>
        <p className={styles.lede}>{body}</p>
        <div className={styles.finalLinks}>
          <Button href="/menu" variant="cream" size="big">
            منو
          </Button>
          <Button href="/voices" variant="ghostLight" size="big">
            صداهای آبی
          </Button>
        </div>
      </div>
    </div>
  )
}
