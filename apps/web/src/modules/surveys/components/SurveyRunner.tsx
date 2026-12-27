'use client'
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from 'react'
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
import { Bubbles, Shore, useDive } from './Sea'
import { underwater } from './water'
import styles from './survey.module.css'

type Answers = Record<string, AnswerValue>
type Stage = 'intro' | 'questions' | 'sending' | 'done' | 'already' | 'error'

/** how long a question that is left stays on its way out (survey.module.css: up, down) */
const LEAVE_MS = 520

/**
 * A survey is a dive: it starts on the surface, under the harbour's sky, and every question lies
 * a step deeper, down to the humpback at the sea floor. The sea is one place (SeaScene, in the
 * section's layout) and this only says how deep the camera is; the question that is left goes with
 * the water as the next one arrives, so nothing on the way ever cuts. One question a screen; the rope
 * at the side is the way so far and the way left, and each of its knots goes to that question. A
 * feeling, a single choice or a rating moves on by itself after the tap. The way back goes up a
 * question, and from the first one up to the surface.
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
  // the question on its way out while the next one comes in (its index)
  const [left, setLeft] = useState<number | null>(null)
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
    if (!startedAt.current) track('survey_start', { survey: survey.slug })
    startedAt.current ||= Date.now()
    setDir(1)
    setStage('questions')
  }

  /** To another question: this one leaves with the water while that one arrives; a page scrolled down on a
   *  short phone glides back to the question's top. */
  const now = useRef(0)
  useEffect(() => void (now.current = i), [i])
  const moveTo = (to: number) => {
    if (to < 0 || to >= qs.length || to === now.current) return
    setLeft(now.current)
    setDir(to > now.current ? 1 : -1)
    setError(null)
    setI(to)
    if (scrollY > 8) scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    if (left === null) return
    const t = setTimeout(() => setLeft(null), LEAVE_MS)
    return () => clearTimeout(t)
  }, [left, i])

  const setAnswer = (v: AnswerValue, autoAdvance = false, wait = 460) => {
    if (!q) return
    setAnswers((a) => ({ ...a, [q.id]: v }))
    setError(null)
    if (autoAdvance && i < qs.length - 1) {
      // The answer was just given, so advance without re-validating against stale state.
      const from = i
      setTimeout(() => now.current === from && moveTo(from + 1), wait)
    }
  }

  const isAnswered = (question: PublicQuestion) => {
    const v = answers[question.id]
    return !(v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0))
  }

  const go = (d: 1 | -1) => {
    if (d === 1 && q?.required && !isAnswered(q)) return setError('این پرسش پاسخ لازم دارد.')
    // up from the first question is the surface again; the answers stay
    if (d === -1 && i === 0) return setError(null), setStage('intro')
    moveTo(i + d)
  }

  const send = async (again = false) => {
    const missing = qs.findIndex((x) => x.required && !isAnswered(x))
    if (missing >= 0) {
      moveTo(missing)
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
          moveTo(bad)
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
  const asking = !over && stage !== 'intro'
  useDive(over ? 1 : asking ? 0.2 + 0.68 * (qs.length > 1 ? i / (qs.length - 1) : 0) : 0)
  // what is over stays for one breath while the water carries it out of sight
  const fresh = useLinger(stage === 'intro', 1400) && stage !== 'intro'
  const leavingDive = useLinger(asking, LEAVE_MS)

  const question = (k: number, out?: boolean) => {
    const x = qs[k]
    if (!x) return null
    return (
      <div key={x.id} ref={out ? undefined : cardRef} tabIndex={-1} className={styles.q} data-dir={dir} data-out={out || undefined} inert={out} aria-hidden={out || undefined} aria-live={out ? undefined : 'polite'}>
        <div className={styles.ask}>
          <h2 className={`display ${styles.prompt}`} id={`q-${x.id}`} data-long={x.prompt.length > 60 || undefined}>
            {x.prompt}
          </h2>
          {(x.help || !x.required) && <p className={styles.help}>{[x.help, !x.required && !x.help?.includes('اختیاری') ? 'اختیاری است.' : null].filter(Boolean).join(' ')}</p>}
        </div>
        <div className={styles.answers}>
          <AnswerKeys q={x} value={answers[x.id]} onChange={setAnswer} surveySlug={survey.slug} />
          {error && !out && (
            <Notice tone="error" role="alert">
              {error}
            </Notice>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {!over && (
        <Shore
          away={stage !== 'intro'}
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
            <Button size="big" className={styles.begin} onClick={() => void begin()}>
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
      {(asking || leavingDive) && q && (
        <div className={`${underwater} ${styles.dive}`} data-first={fresh || undefined} data-out={!asking ? (over ? 'down' : 'up') : undefined} inert={!asking} aria-hidden={!asking || undefined}>
          <Bubbles key={`b-${q.id}`} />
          <div className={styles.way} style={{ '--i': i, '--n': qs.length } as CSSProperties}>
            <ol className={styles.rope} aria-label={`پرسش ${toFaDigits(i + 1)} از ${toFaDigits(qs.length)}`}>
              {qs.map((x, k) => (
                <li key={x.id} data-state={k === i ? 'current' : isAnswered(x) ? 'done' : k < i ? 'passed' : 'todo'} data-behind={k <= i || undefined}>
                  <Press onClick={() => moveTo(k)} aria-label={`پرسش ${toFaDigits(k + 1)}`} aria-current={k === i ? 'step' : undefined}>
                    <span />
                  </Press>
                </li>
              ))}
            </ol>
            {/* the guest on the rope: slides from knot to knot */}
            <span className={styles.diver} aria-hidden="true">
              <b key={i}>{toFaDigits(i + 1)}</b>
            </span>
          </div>

          {left !== null && left !== i && question(left, true)}
          {question(i)}

          <div className={styles.nav}>
            {i === qs.length - 1 ? (
              <Button variant="ghost" size="big" className={styles.onward} onClick={() => void send()} disabled={stage === 'sending'}>
                {stage === 'sending' ? 'در حال فرستادن…' : stage === 'error' ? 'دوباره بفرست' : 'بفرست'}
              </Button>
            ) : (
              <Button variant={!isAnswered(q) && !q.required ? 'ghostLight' : 'ghost'} size="big" className={styles.onward} onClick={() => go(1)}>
                {!isAnswered(q) && !q.required ? 'رد شو' : 'بعدی'}
                <Icon name="arrowDown" size={20} stroke={2.6} />
              </Button>
            )}
            {/* always there, so the big key never changes its place or size */}
            <Button variant="ghostLight" size="big" className={styles.back} onClick={() => go(-1)}>
              قبلی
              <Icon name="arrowUp" size={20} stroke={2.6} />
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

/** True while `on`, and for `ms` more after it goes off: time for a way out. */
function useLinger(on: boolean, ms: number): boolean {
  const [still, setStill] = useState(on)
  useEffect(() => {
    if (on) return setStill(true)
    const t = setTimeout(() => setStill(false), ms)
    return () => clearTimeout(t)
  }, [on, ms])
  return on || still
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
          <Button href="/menu" variant="ghost" size="big">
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
