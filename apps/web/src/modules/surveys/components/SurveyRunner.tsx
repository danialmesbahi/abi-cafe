'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { MOODS, type AnswerValue } from '@abi/contracts/constants'
import { track, getSource } from '@/modules/analytics/client'
import { toFaDigits } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import { MOOD_INK, MOOD_LABELS } from '@/modules/voices/constants'
import { VoiceRecorder } from '@/modules/voices/components/VoiceRecorder'
import { fetchToken } from '@/modules/voices/components/audio'
import type { PublicQuestion, PublicSurvey } from '../queries'
import { surveyDoneKey, surveyStoreKey, type SavedSurvey } from '../handoff'
import styles from './survey.module.css'

type Answers = Record<string, AnswerValue>
type Stage = 'intro' | 'questions' | 'sending' | 'done' | 'already' | 'error'

/**
 * One question per postcard. Taps on single-choice cards advance by themselves; progress is
 * a row of stamps; answers survive a refresh (sessionStorage) and a failed send.
 */
export function SurveyRunner({ survey }: { survey: PublicSurvey }) {
  const storeKey = surveyStoreKey(survey.id)
  const [stage, setStage] = useState<Stage>('intro')
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [error, setError] = useState<string | null>(null)
  const [dir, setDir] = useState<1 | -1>(1)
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
        if (s.begun) {
          startedAt.current = Date.now()
          setStage('questions')
          track('survey_start', { survey: survey.slug, from: 'home' })
        }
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

  const begin = () => {
    startedAt.current = Date.now()
    setStage('questions')
    track('survey_start', { survey: survey.slug })
  }

  const setAnswer = (v: AnswerValue, autoAdvance = false) => {
    if (!q) return
    setAnswers((a) => ({ ...a, [q.id]: v }))
    setError(null)
    if (autoAdvance && i < qs.length - 1) {
      // The answer was just given, so advance without re-validating against stale state.
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      const from = i
      setTimeout(() => {
        setDir(1)
        setI((x) => (x === from ? Math.min(qs.length - 1, x + 1) : x))
      }, reduce ? 0 : 380)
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

  const send = async () => {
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

  const answeredCount = useMemo(() => qs.filter(isAnswered).length, [qs, answers]) // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------------------------------------------------------------- stages */

  if (stage === 'already')
    return (
      <Final title="پاسخت را قبلاً گرفته‌ایم." body="ممنون. هر نفر یک بار؛ تا نظرها از همه باشد." stamp="رسیده" />
    )
  if (stage === 'done') return <Final title="رسید. ممنون!" body={survey.outro ?? 'نظرت به دست ما رسید.'} stamp="رسید" />

  if (stage === 'intro')
    return (
      <div className={styles.card} data-stage="intro">
        <div className={styles.cardInner}>
          <p className="kicker">{toFaDigits(qs.length)} پرسش، کمتر از یک دقیقه</p>
          <h1 className={`display ${styles.title}`}>{survey.title}</h1>
          {survey.intro && <p className={styles.intro}>{survey.intro}</p>}
          <button type="button" className="btn btn--clay btn--big" onClick={begin}>
            {answeredCount > 0 ? 'ادامه' : 'شروع'} <span className="arrow arrow--fwd" aria-hidden="true" />
          </button>
          <p className={styles.fine}>بی‌نام است. فقط پاسخ‌ها ذخیره می‌شوند.</p>
        </div>
      </div>
    )

  return (
    <div className={styles.runner}>
      <ol className={styles.progress} aria-label={`پرسش ${toFaDigits(i + 1)} از ${toFaDigits(qs.length)}`}>
        {qs.map((x, k) => (
          <li key={x.id} data-state={k === i ? 'current' : isAnswered(x) ? 'done' : 'todo'}>
            <button type="button" onClick={() => (setDir(k > i ? 1 : -1), setI(k))} aria-label={`پرسش ${toFaDigits(k + 1)}`} />
          </li>
        ))}
      </ol>

      {q && (
        <div key={q.id} ref={cardRef} tabIndex={-1} className={styles.card} data-dir={dir} aria-live="polite">
          <div className={styles.cardInner}>
            <p className={styles.qNum}>
              {toFaDigits(i + 1)} / {toFaDigits(qs.length)} {!q.required && <span>(اختیاری)</span>}
            </p>
            <h2 className={`display ${styles.prompt}`} id={`q-${q.id}`}>
              {q.prompt}
            </h2>
            {q.help && <p className={styles.help}>{q.help}</p>}
            <Question q={q} value={answers[q.id]} onChange={setAnswer} surveySlug={survey.slug} />
            {error && (
              <p className="notice notice--error" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>
      )}

      <div className={styles.nav}>
        <button type="button" className="btn btn--ghost" onClick={() => go(-1)} disabled={i === 0}>
          قبلی
        </button>
        {i < qs.length - 1 ? (
          <button type="button" className="btn" onClick={() => go(1)}>
            {q && !isAnswered(q) && !q.required ? 'رد شدن' : 'بعدی'} <span className="arrow arrow--fwd" aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="btn btn--clay" onClick={() => void send()} disabled={stage === 'sending'}>
            {stage === 'sending' ? 'در حال فرستادن…' : stage === 'error' ? 'دوباره بفرست' : 'بفرست'}
          </button>
        )}
      </div>
    </div>
  )
}

export function Question({ q, value, onChange, surveySlug }: { q: PublicQuestion; value: AnswerValue | undefined; onChange: (v: AnswerValue, auto?: boolean) => void; surveySlug: string }) {
  const labelled = { 'aria-labelledby': `q-${q.id}` }
  switch (q.type) {
    case 'single':
      return (
        <div role="radiogroup" {...labelled} className={styles.options}>
          {q.options.map((o) => (
            <button key={o.value} type="button" role="radio" aria-checked={value === o.value} className={styles.option} onClick={() => onChange(o.value, true)}>
              {o.label}
            </button>
          ))}
        </div>
      )
    case 'multiple': {
      const arr = Array.isArray(value) ? value : []
      return (
        <div role="group" {...labelled} className={styles.options}>
          {q.options.map((o) => {
            const on = arr.includes(o.value)
            return (
              <button key={o.value} type="button" role="checkbox" aria-checked={on} className={styles.option} onClick={() => onChange(on ? arr.filter((x) => x !== o.value) : [...arr, o.value])}>
                <span className={styles.tick} aria-hidden="true">
                  {on ? '✓' : ''}
                </span>
                {o.label}
              </button>
            )
          })}
        </div>
      )
    }
    case 'mood': {
      const moods = q.options.length ? q.options.map((o) => ({ value: o.value, label: o.label, ink: MOOD_INK[o.value as keyof typeof MOOD_INK] ?? 'var(--tile)' })) : MOODS.map((m) => ({ value: m, label: MOOD_LABELS[m], ink: MOOD_INK[m] }))
      return (
        <div role="radiogroup" {...labelled} className={styles.moods}>
          {moods.map((m) => (
            <button key={m.value} type="button" role="radio" aria-checked={value === m.value} className={styles.mood} style={{ '--m': m.ink } as React.CSSProperties} onClick={() => onChange(m.value, true)}>
              <span className={styles.blot} aria-hidden="true" />
              {m.label}
            </button>
          ))}
        </div>
      )
    }
    case 'rating': {
      const max = q.max ?? 5
      const v = typeof value === 'number' ? value : 0
      return (
        <div role="radiogroup" {...labelled} className={styles.cups}>
          {Array.from({ length: max }, (_, k) => k + 1).map((n) => (
            <button key={n} type="button" role="radio" aria-checked={v === n} aria-label={`${toFaDigits(n)} از ${toFaDigits(max)}`} className={styles.cup} data-on={n <= v || undefined} onClick={() => onChange(n, true)}>
              <Emblem name="cup" size={40} />
              <span>{toFaDigits(n)}</span>
            </button>
          ))}
        </div>
      )
    }
    case 'scale': {
      const min = q.min ?? 0
      const max = q.max ?? 10
      return (
        <div>
          <div role="radiogroup" {...labelled} className={styles.tiles}>
            {Array.from({ length: max - min + 1 }, (_, k) => min + k).map((n) => (
              <button key={n} type="button" role="radio" aria-checked={value === n} className={styles.tile} onClick={() => onChange(n, true)}>
                {toFaDigits(n)}
              </button>
            ))}
          </div>
          {(q.minLabel || q.maxLabel) && (
            <p className={styles.scaleLabels}>
              <span>
                {toFaDigits(min)}: {q.minLabel}
              </span>
              <span>
                {toFaDigits(max)}: {q.maxLabel}
              </span>
            </p>
          )}
        </div>
      )
    }
    case 'text': {
      const s = typeof value === 'string' ? value : ''
      const limit = q.maxLength ?? 600
      return (
        <div className={styles.letter}>
          <textarea
            aria-labelledby={`q-${q.id}`}
            className={styles.textarea}
            maxLength={limit}
            rows={5}
            value={s}
            placeholder={q.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
          <span className={styles.counter}>
            {toFaDigits(s.length)} / {toFaDigits(limit)}
          </span>
        </div>
      )
    }
    case 'voice':
      return typeof value === 'string' && value ? (
        <p className="notice">صدایت ثبت شد و کنار پاسخ‌ها می‌رود.</p>
      ) : (
        <VoiceRecorder embedded surveySlug={surveySlug} onSubmitted={(id) => onChange(id)} />
      )
  }
}

function Final({ title, body, stamp }: { title: string; body: string; stamp: string }) {
  return (
    <div className={styles.card} data-stage="final" role="status">
      <div className={`${styles.cardInner} ${styles.final}`}>
        <span className={styles.finalStamp} aria-hidden="true">
          {stamp}
        </span>
        <h1 className={`display ${styles.title}`}>{title}</h1>
        <p className={styles.intro}>{body}</p>
        <div className={styles.finalLinks}>
          <Link href="/menu" className="btn">
            منو
          </Link>
          <Link href="/voices" className="btn btn--ghost">
            صداهای آبی
          </Link>
        </div>
      </div>
    </div>
  )
}
