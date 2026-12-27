'use client'

import Link from 'next/link'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { MOODS, VOICE_LIMITS, VOICE_THEMES, isAllowedAudioMime, type Mood, type VoiceTheme } from '@abi/contracts/constants'
import { track } from '@/modules/analytics/client'
import { guestName, isGuest, needGuest } from '@/modules/members/gate'
import { formatDuration, toFaDigits } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import { Check, Field, Input } from '@/ui/Field'
import { Notice } from '@/ui/Notice'
import { Press } from '@/ui/Press'
import { Chip, ChipRow } from '@/ui/Chip'
import { Swatch, Swatches } from '@/ui/Swatches'
import { MOOD_INK, MOOD_LABELS, THEME_LABELS } from '../constants'
import { fetchToken } from '@/lib/fetchToken'
import { analyse, peaksFromLevels, pickRecorderType, recordSupport, uploadWithProgress } from './audio'
import { RotaryDial } from './RotaryDial'
import styles from './recorder.module.css'

type Phase =
  | { k: 'idle' }
  | { k: 'requesting' }
  | { k: 'denied' }
  | { k: 'nodevice' }
  | { k: 'unsupported'; why: 'insecure' | 'unsupported' }
  | { k: 'recording'; startedAt: number }
  | { k: 'processing' }
  | { k: 'review' }
  | { k: 'uploading'; progress: number }
  | { k: 'done'; id: string }
  | { k: 'error'; message: string }

interface Take {
  blob: Blob
  url: string
  peaks: number[]
  durationMs: number
  source: 'mic' | 'file'
}

const MAX = VOICE_LIMITS.maxDurationMs

/**
 * «پیام روی تلفن قرمز»: leave a message on the café's red rotary phone.
 * Full flow: permission → record (dial fills as time passes) → listen back → re-record
 * → mood / name / consent → upload with progress → retry on failure → thanks.
 * `embedded` mode is used inside surveys and reports the new voice id upward.
 */
export function VoiceRecorder({ embedded = false, surveySlug, onSubmitted }: { embedded?: boolean; surveySlug?: string; onSubmitted?: (id: string) => void }) {
  const [phase, setPhase] = useState<Phase>({ k: 'idle' })
  const [take, setTake] = useState<Take | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [level, setLevel] = useState(0)
  const themesId = useId()
  const moodsId = useId()
  const [theme, setTheme] = useState<VoiceTheme>(embedded ? 'feedback' : 'experience')
  const [mood, setMood] = useState<Mood | null>(null)
  // the guest's card's name, until they write another (or none)
  const [card, setCard] = useState('')
  const [written, setDisplayName] = useState<string | null>(null)
  const displayName = written ?? card
  const [title, setTitle] = useState('')
  const [consentTerms, setConsentTerms] = useState(false)
  const [consentPublish, setConsentPublish] = useState(false)
  const [playProgress, setPlayProgress] = useState(0)
  const [formError, setFormError] = useState<string | null>(null)
  const [online, setOnline] = useState(true)

  const recRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunks = useRef<Blob[]>([])
  const levels = useRef<number[]>([])
  const raf = useRef(0)
  const ctxRef = useRef<AudioContext | null>(null)
  const tokenRef = useRef<string | null>(null)
  const audioEl = useRef<HTMLAudioElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    setCard(guestName())
    void fetchToken('voice').then((t) => (tokenRef.current = t))
    const on = () => setOnline(navigator.onLine)
    on()
    addEventListener('online', on)
    addEventListener('offline', on)
    return () => {
      removeEventListener('online', on)
      removeEventListener('offline', on)
      stopStream()
      cancelAnimationFrame(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    void ctxRef.current?.close().catch(() => {})
    ctxRef.current = null
  }

  const finish = useCallback(async () => {
    const rec = recRef.current
    if (rec && rec.state !== 'inactive') rec.stop()
  }, [])

  const start = async () => {
    const support = recordSupport()
    if (support !== 'ok') return setPhase({ k: 'unsupported', why: support })
    if (!(await needGuest('voice'))) return
    setCard(guestName())
    setPhase({ k: 'requesting' })
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
    } catch (e) {
      const name = (e as DOMException)?.name
      return setPhase(name === 'NotFoundError' || name === 'OverconstrainedError' ? { k: 'nodevice' } : { k: 'denied' })
    }
    streamRef.current = stream
    const startedAt = Date.now()
    const type = pickRecorderType()
    const rec = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 64_000 } : undefined)
    recRef.current = rec
    chunks.current = []
    levels.current = []
    rec.ondataavailable = (ev) => ev.data.size && chunks.current.push(ev.data)
    rec.onstop = async () => {
      cancelAnimationFrame(raf.current)
      stopStream()
      setPhase({ k: 'processing' })
      const blob = new Blob(chunks.current, { type: rec.mimeType || type || 'audio/webm' })
      const measured = await analyse(blob)
      const durationMs = measured?.durationMs && Number.isFinite(measured.durationMs) ? measured.durationMs : Date.now() - startedAt
      if (durationMs < VOICE_LIMITS.minDurationMs) {
        setPhase({ k: 'error', message: 'ضبط خیلی کوتاه بود. کمی بیشتر حرف بزن و دوباره امتحان کن.' })
        return
      }
      if (take) URL.revokeObjectURL(take.url)
      setTake({ blob, url: URL.createObjectURL(blob), peaks: measured?.peaks ?? peaksFromLevels(levels.current), durationMs: Math.min(durationMs, MAX), source: 'mic' })
      setPhase({ k: 'review' })
    }

    // live level meter
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new Ctx()
      ctxRef.current = ctx
      const an = ctx.createAnalyser()
      an.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(an)
      const buf = new Uint8Array(an.fftSize)
      const loop = () => {
        an.getByteTimeDomainData(buf)
        let sum = 0
        for (const v of buf) sum += ((v - 128) / 128) ** 2
        const rms = Math.sqrt(sum / buf.length)
        levels.current.push(rms)
        setLevel(Math.min(1, rms * 4))
        const t = Date.now() - startedAt
        setElapsed(t)
        if (t >= MAX) void finish()
        else raf.current = requestAnimationFrame(loop)
      }
      raf.current = requestAnimationFrame(loop)
    } catch {
      const tick = () => {
        const t = Date.now() - startedAt
        setElapsed(t)
        if (t >= MAX) void finish()
        else raf.current = requestAnimationFrame(tick)
      }
      raf.current = requestAnimationFrame(tick)
    }

    rec.start(1000)
    setElapsed(0)
    setPhase({ k: 'recording', startedAt })
    track('voice_record_start', { embedded })
  }

  const onFile = async (file: File | undefined) => {
    setFormError(null)
    if (!file) return
    if (file.size > VOICE_LIMITS.maxBytes) return setFormError(`حجم فایل بیشتر از ${toFaDigits(12)} مگابایت است.`)
    if (!isAllowedAudioMime(file.type || 'audio/mpeg')) return setFormError('این نوع فایل پشتیبانی نمی‌شود. یک فایل صوتی (m4a، mp3، ogg، webm یا wav) انتخاب کن.')
    setPhase({ k: 'processing' })
    const measured = await analyse(file)
    if (!measured) return setPhase({ k: 'error', message: 'این فایل صوتی خوانده نشد. شاید خراب باشد یا قالبش پشتیبانی نشود.' })
    if (measured.durationMs > MAX) return setPhase({ k: 'error', message: `صدا باید کمتر از ${toFaDigits(3)} دقیقه باشد.` })
    if (measured.durationMs < VOICE_LIMITS.minDurationMs) return setPhase({ k: 'error', message: 'این فایل خیلی کوتاه است.' })
    if (take) URL.revokeObjectURL(take.url)
    setTake({ blob: file, url: URL.createObjectURL(file), peaks: measured.peaks, durationMs: measured.durationMs, source: 'file' })
    setPhase({ k: 'review' })
  }

  const reset = () => {
    if (take) URL.revokeObjectURL(take.url)
    setTake(null)
    setPlayProgress(0)
    setPhase({ k: 'idle' })
  }

  const submit = async (again = false) => {
    setFormError(null)
    if (!take) return
    if (!mood) return setFormError('حالت را انتخاب کن.')
    if (!consentTerms) return setFormError('برای فرستادن، باید شرایط را بپذیری.')
    if (!online) return setFormError('اتصال اینترنت قطع است. صدا همین‌جا نگه داشته می‌شود؛ وقتی وصل شدی دوباره بفرست.')
    const token = tokenRef.current ?? (await fetchToken('voice'))
    if (!token) return setPhase({ k: 'error', message: 'ارتباط با سرور برقرار نشد. دوباره امتحان کن.' })

    const ext = take.blob.type.includes('mp4') ? 'm4a' : take.blob.type.includes('ogg') ? 'ogg' : take.blob.type.includes('mpeg') ? 'mp3' : take.blob.type.includes('wav') ? 'wav' : 'webm'
    const fd = new FormData()
    fd.append('file', take.blob, `voice.${ext}`)
    fd.append(
      'meta',
      JSON.stringify({
        displayName: displayName.trim(),
        title: title.trim(),
        mood,
        theme,
        durationMs: take.durationMs,
        peaks: take.peaks,
        consentTerms: true,
        consentPublish,
        surveySlug,
        website: '',
        formToken: token,
      }),
    )
    abortRef.current = new AbortController()
    setPhase({ k: 'uploading', progress: 0 })
    try {
      const res = await uploadWithProgress('/api/public/voices', fd, (p) => setPhase({ k: 'uploading', progress: p }), abortRef.current.signal)
      if (res.status === 201) {
        const id = (res.json as { id: string }).id
        setPhase({ k: 'done', id })
        track('voice_submit', { theme, mood, publish: consentPublish, source: take.source, embedded })
        onSubmitted?.(id)
        return
      }
      const err = (res.json as { error?: string } | null)?.error
      if (err === 'signed_out' && !again && (await needGuest('voice', { again: true }))) return void submit(true)
      const message =
        err === 'rate_limited'
          ? 'امروز چند صدا از این دستگاه رسیده. کمی بعد دوباره امتحان کن.'
          : err === 'too_large'
            ? 'فایل بزرگ‌تر از حد مجاز است.'
            : err === 'unsupported_type'
              ? 'قالب این فایل صوتی پشتیبانی نمی‌شود.'
              : err === 'signed_out'
                ? 'برای فرستادن باید وارد شوی. صدایت همین‌جا مانده.'
                : err === 'token'
                  ? 'صفحه مدت زیادی باز مانده بود. دوباره بفرست.'
                  : 'فرستادن صدا ناموفق بود. صدا نگه داشته شده؛ دوباره امتحان کن.'
      if (err === 'token') tokenRef.current = await fetchToken('voice')
      setPhase({ k: 'error', message })
    } catch (e) {
      setPhase({ k: 'error', message: (e as Error).message === 'aborted' ? 'ارسال لغو شد.' : 'اتصال در میانه ارسال قطع شد. صدا نگه داشته شده؛ دوباره بفرست.' })
    }
  }

  /* ------------------------------------------------------------------ render */

  const recording = phase.k === 'recording'
  const remaining = Math.max(0, MAX - elapsed)

  if (phase.k === 'done') {
    return (
      <div className={styles.done} role="status">
        <div className={styles.doneStamp} aria-hidden="true">
          <span>رسید</span>
        </div>
        <h2 className="display">صدایت رسید.</h2>
        {embedded ? (
          <p>صدایت کنار پاسخ‌هایت ثبت شد.</p>
        ) : (
          <p>
            ممنون که برای آبی حرف زدی. هر صدا را اول خودمان گوش می‌دهیم.
            {consentPublish ? ' اگر مناسب انتشار باشد، ممکن است به‌زودی در «صداهای آبی» شنیده شود.' : ' این صدا فقط برای خود کافه می‌ماند و منتشر نمی‌شود.'}
          </p>
        )}
        {!embedded && (
          <div className={styles.row}>
            <Button href="/voices">
              شنیدن صداهای دیگر
            </Button>
            <Button href="/menu" variant="ghost">
              برگشت به منو
            </Button>
          </div>
        )}
      </div>
    )
  }

  const step = take ? 3 : recording || phase.k === 'processing' ? 2 : 1
  return (
    <div className={`${styles.recorder} ${embedded ? styles.embedded : ''}`} data-recording={recording || undefined}>
      {!embedded && (
        <ol className={styles.steps} aria-label="مراحل">
          {['موضوع', 'ضبط', 'بفرست'].map((label, i) => (
            <li key={label} data-state={i + 1 < step ? 'done' : i + 1 === step ? 'current' : 'todo'} aria-current={i + 1 === step ? 'step' : undefined}>
              <span className={styles.stepNo}>{toFaDigits(i + 1)}</span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
      )}
      {!online && <Notice tone="error">اتصال اینترنت قطع است. ضبط ممکن است، ولی فرستادن باید صبر کند.</Notice>}

      {!take && !embedded && (
        <fieldset className={styles.themes} disabled={recording}>
          <legend id={themesId} className={styles.legend}>درباره چه می‌خواهی بگویی؟</legend>
          <ChipRow radio wrap aria-labelledby={themesId}>
            {VOICE_THEMES.map((t) => (
              <Chip key={t} kind="radio" on={theme === t} onClick={() => setTheme(t)}>
                {THEME_LABELS[t]}
              </Chip>
            ))}
          </ChipRow>
        </fieldset>
      )}

      {!take && (
        <div className={styles.stage}>
          <RotaryDial progress={elapsed / MAX} level={level} active={recording} size={embedded ? 180 : 260}>
            <Press
              className={styles.recBtn}
              data-recording={recording || undefined}
              onClick={recording ? () => void finish() : () => void start()}
              disabled={phase.k === 'requesting' || phase.k === 'processing'}
              aria-label={recording ? 'پایان ضبط' : 'شروع ضبط'}
            >
              <span className={styles.recIcon} aria-hidden="true" />
            </Press>
          </RotaryDial>

          <div className={styles.status} aria-live="polite">
            {phase.k === 'idle' && <p>دکمه قرمز را بزن و حرف بزن. تا {toFaDigits(3)} دقیقه.</p>}
            {phase.k === 'requesting' && <p>مرورگر اجازه استفاده از میکروفون را می‌پرسد…</p>}
            {recording && (
              <p className={styles.timer}>
                <span className={styles.redDot} aria-hidden="true" /> در حال ضبط، <span className="num">{formatDuration(elapsed)}</span>
                <span className={styles.remaining}>، {formatDuration(remaining)} مانده</span>
              </p>
            )}
            {phase.k === 'processing' && <p>در حال آماده کردن صدا…</p>}
            {phase.k === 'denied' && (
              <Notice as="div" tone="error">
                <p>
                  <strong>اجازه میکروفون داده نشد.</strong> از تنظیمات مرورگر (نماد قفل کنار نشانی) میکروفون را برای این سایت روشن کن و دوباره بزن. می‌توانی به‌جایش یک فایل صوتی هم بفرستی.
                </p>
              </Notice>
            )}
            {phase.k === 'nodevice' && <Notice tone="error">میکروفونی پیدا نشد. می‌توانی یک فایل صوتی از گوشی‌ات انتخاب کنی.</Notice>}
            {phase.k === 'unsupported' && (
              <Notice tone="error">
                {phase.why === 'insecure' ? 'ضبط صدا فقط روی اتصال امن (https) ممکن است.' : 'این مرورگر ضبط صدا را پشتیبانی نمی‌کند.'} می‌توانی یک فایل صوتی بفرستی.
              </Notice>
            )}
            {phase.k === 'error' && <Notice tone="error">{phase.message}</Notice>}
          </div>

          {!recording && phase.k !== 'processing' && (
            <Button as="label" variant="ghostLight" size="small" className={styles.fileAlt}>
              <input
                type="file"
                accept="audio/*"
                onClick={(e) => {
                  if (isGuest()) return
                  e.preventDefault()
                  void needGuest('voice').then(() => setCard(guestName()))
                }}
                onChange={(e) => void onFile(e.target.files?.[0])}
              />
              <Icon name="music" size={20} />
              یا یک فایل صوتی انتخاب کن
            </Button>
          )}
          {formError && !take && <Notice tone="error">{formError}</Notice>}
        </div>
      )}

      {take && (
        <div className={styles.review}>
          <div className={styles.listen}>
            <Press
              className={styles.playBtn}
              onClick={() => {
                const a = audioEl.current
                if (!a) return
                if (a.paused) void a.play()
                else a.pause()
              }}
              aria-label="شنیدن ضبط"
            >
              ▶
            </Press>
            <div className={styles.listenWave} dir="ltr">
              <Waveform peaks={take.peaks} progress={playProgress} color={mood ? MOOD_INK[mood] : 'var(--ink)'} height={56} />
            </div>
            <span className="num">{formatDuration(take.durationMs)}</span>
            <audio
              ref={audioEl}
              src={take.url}
              preload="auto"
              onTimeUpdate={(e) => setPlayProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)}
              onEnded={() => setPlayProgress(1)}
              className="sr-only"
              controls
            />
          </div>
          <Button variant="ghost" onClick={reset} disabled={phase.k === 'uploading'}>
            دوباره ضبط کن
          </Button>

          <fieldset className={styles.moods} disabled={phase.k === 'uploading'}>
            <legend id={moodsId} className={styles.legend}>حالت را با یک رنگ بگو</legend>
            <Swatches labelledBy={moodsId} className={styles.moodGrid}>
              {MOODS.map((m) => (
                <Swatch key={m} on={mood === m} label={MOOD_LABELS[m]} named bare className={styles.mood} style={{ '--m': MOOD_INK[m] } as React.CSSProperties} onClick={() => setMood(m)}>
                  <span className={styles.blot} />
                </Swatch>
              ))}
            </Swatches>
          </fieldset>

          {!embedded && (
            <div className={styles.fields}>
              <Field>
                <label htmlFor="v-title">یک عنوان کوتاه (اختیاری)</label>
                <Input id="v-title" maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثلاً عصر جمعه، کنار پنجره" />
              </Field>
              <Field>
                <label htmlFor="v-name">اسمی که کنار صدا بیاید (اختیاری)</label>
                <Input id="v-name" maxLength={40} value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="می‌توانی خالی بگذاری" autoComplete="nickname" />
              </Field>
            </div>
          )}
          <Input bare type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" defaultValue="" />

          <div className={styles.consent}>
            <Check checked={consentTerms} onChange={(e) => setConsentTerms(e.target.checked)}>
                می‌دانم این صدا برای کافه آبی فرستاده می‌شود و{' '}
                <Link href="/privacy#voices" className="link-ink" target="_blank">
                  شرایط صداها
                </Link>{' '}
                را می‌پذیرم.
              </Check>
            <Check checked={consentPublish} onChange={(e) => setConsentPublish(e.target.checked)}>
                  اجازه می‌دهم، بعد از شنیدن و تأیید کافه، این صدا در سایت منتشر شود. <small>(اختیاری؛ بدون این اجازه، صدا فقط برای کافه می‌ماند.)</small>
                </Check>
            <p className={styles.moderation}>هیچ صدایی خودکار منتشر نمی‌شود؛ همه را اول آدم‌های آبی گوش می‌دهند.</p>
          </div>

          {formError && <Notice tone="error">{formError}</Notice>}
          {phase.k === 'error' && <Notice tone="error">{phase.message}</Notice>}

          {phase.k === 'uploading' ? (
            <div className={styles.progress} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(phase.progress * 100)} aria-label="در حال فرستادن">
              <span style={{ inlineSize: `${Math.round(phase.progress * 100)}%` }} />
              <p>
                در حال فرستادن… <span className="num">{toFaDigits(Math.round(phase.progress * 100))}٪</span>
              </p>
              <Button variant="ghost" onClick={() => abortRef.current?.abort()}>
                لغو
              </Button>
            </div>
          ) : (
            <Button variant="clay" size="big" onClick={() => void submit()}>
              {phase.k === 'error' ? 'دوباره بفرست' : 'بفرست برای آبی'}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
