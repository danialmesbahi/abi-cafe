'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { VOICE_PHOTO_LIMITS, type VoiceMood, type VoiceTheme } from '@abi/contracts/constants'
import { track } from '@/modules/analytics/client'
import { formatDuration, toFaDigits } from '@/lib/persian'
import { MOOD_LABELS, MOOD_ORDER, MOOD_TAPE, THEME_LABELS } from '../constants'
import { ALL_SPARKS, THEME_WORDS } from '../forms'
import { fetchToken, uploadWithProgress } from './audio'
import { Cassette } from './Cassette'
import { PhoneDesk, type DeskState } from './PhoneDesk'
import { Stage } from './Stage'
import { beep, clack } from './sfx'
import { MAX_MS, useTake } from './useTake'
import styles from './record.module.css'

type Stage = 'record' | 'about' | 'mood' | 'label' | 'check' | 'send' | 'done'
/** The label is written one question at a time. */
const LABEL_STEPS: Stage[] = ['about', 'mood', 'label', 'check']
const STEPS: { label: string; stages: Stage[] }[] = [
  { label: 'ضبط', stages: ['record'] },
  { label: 'موضوع', stages: ['about'] },
  { label: 'حس', stages: ['mood'] },
  { label: 'برچسب', stages: ['label'] },
  { label: 'فرستادن', stages: ['check', 'send', 'done'] },
]
/** What a tape can be about, the warm ones first (as on the voices page). */
const THEME_ORDER: VoiceTheme[] = ['memory', 'letter', 'story', 'feeling', 'experience', 'feedback']
type Photo = { blob: Blob; url: string; width: number; height: number }


/**
 * «نوار خودت را پر کن» on the café's red telephone: beside it «پیغام‌گیر آبی», an answering
 * machine with a blank cassette under its lid.
 *   1. Lift the handset: the machine says its one line, a beep, and the reels turn while you
 *      speak (three minutes of tape). Put the handset back: the machine ejects the tape.
 *   2. Its label, one question a screen, the tape in the window taking each answer as it is given:
 *      what it is about (one tap), the colour of its shell (your feeling: one tap), then a title,
 *      your name and a photo if you like. A pick never moves on by itself: the guest presses «بعدی».
 *      Listen back whenever you want.
 *   3. A last look (each answer can be changed from there), the consents, and eject: the tape
 *      comes out of the recorder and goes to the café; heard first, then shared.
 */
export function RecordFlow() {
  const t = useTake()
  const [stage, setStage] = useState<Stage>('record')
  const [spark, setSpark] = useState(0)
  const [theme, setTheme] = useState<VoiceTheme | null>(null)
  const [mood, setMood] = useState<VoiceMood | null>(null)
  const [title, setTitle] = useState('')
  const [name, setName] = useState('')
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [consentTerms, setConsentTerms] = useState(false)
  const [consentPublish, setConsentPublish] = useState(false)
  const [progress, setProgress] = useState(0)
  const [formError, setFormError] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [online, setOnline] = useState(true)
  const [listen, setListen] = useState({ playing: false, progress: 0 })
  const [sentPublic, setSentPublic] = useState(false)
  const [opening, setOpening] = useState(false)
  const [ejecting, setEjecting] = useState(false)
  const tokenRef = useRef<string | null>(null)
  const audioEl = useRef<HTMLAudioElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const topRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    void fetchToken('voice').then((tk) => (tokenRef.current = tk))
    const on = () => setOnline(navigator.onLine)
    on()
    addEventListener('online', on)
    addEventListener('offline', on)
    return () => {
      removeEventListener('online', on)
      removeEventListener('offline', on)
    }
  }, [])

  // a finished take moves on to writing its label
  useEffect(() => {
    if (t.phase.k !== 'ready' || !t.take || stage !== 'record') return
    // a taken file has no tape to eject; a call lets the tape come out first
    const wait = setTimeout(() => (setEjecting(false), go('about')), ejecting && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 1100 : 0)
    return () => clearTimeout(wait)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.phase.k, t.take, stage])

  const go = (to: Stage) => {
    setFormError(null)
    setStage(to)
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }))
  }
  const forward = () => go(stage === 'about' ? 'mood' : stage === 'mood' ? 'label' : 'check')
  const back = () => go(stage === 'check' ? 'label' : stage === 'label' ? 'mood' : 'about')

  // the handset lifted: the line opens, the machine says its one line, a beep, and the tape runs
  const rec = async () => {
    setOpening(true)
    const stream = await t.open()
    if (!stream) return setOpening(false)
    await new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1300))
    beep()
    await new Promise((r) => setTimeout(r, 480))
    setOpening(false)
    t.record(stream)
  }
  // the handset back on its cradle: the machine stops and ejects the tape
  const stop = () => {
    clack()
    setEjecting(true)
    t.stop()
  }

  const pickPhoto = async (file: File | undefined) => {
    setFileError(null)
    if (!file) return
    if (!file.type.startsWith('image/')) return setFileError('این فایل عکس نیست.')
    try {
      const shrunk = await shrinkPhoto(file)
      if (shrunk.blob.size > VOICE_PHOTO_LIMITS.maxBytes) return setFileError('این عکس بزرگ‌تر از حد مجاز است.')
      if (photo) URL.revokeObjectURL(photo.url)
      setPhoto(shrunk)
    } catch {
      setFileError('این عکس خوانده نشد. یک عکس JPG یا PNG امتحان کن.')
    }
  }

  const again = () => {
    audioEl.current?.pause()
    setEjecting(false)
    setListen({ playing: false, progress: 0 })
    t.reset()
    go('record')
  }

  const submit = async () => {
    setFormError(null)
    const take = t.take
    if (!take) return
    if (!theme) return go('about')
    if (!mood) return go('mood')
    if (!consentTerms) return setFormError('برای فرستادن، باید شرایط را بپذیری.')
    if (!online) return setFormError('اتصال اینترنت قطع است. نوارت همین‌جا می‌ماند؛ وقتی وصل شدی دوباره بفرست.')
    const token = tokenRef.current ?? (await fetchToken('voice'))
    if (!token) return setFormError('ارتباط با سرور برقرار نشد. دوباره امتحان کن.')

    const type = take.blob.type
    const ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : type.includes('mpeg') ? 'mp3' : type.includes('wav') ? 'wav' : 'webm'
    const fd = new FormData()
    fd.append('file', take.blob, `voice.${ext}`)
    if (photo) fd.append('photo', photo.blob, 'photo.jpg')
    fd.append(
      'meta',
      JSON.stringify({ displayName: name.trim(), title: title.trim(), mood, theme, durationMs: take.durationMs, peaks: take.peaks, consentTerms: true, consentPublish, website: '', formToken: token }),
    )
    audioEl.current?.pause()
    abortRef.current = new AbortController()
    setProgress(0)
    go('send')
    const ejected = new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1800))
    try {
      const res = await uploadWithProgress('/api/public/voices', fd, setProgress, abortRef.current.signal)
      if (res.status === 201) {
        await ejected
        setSentPublic(consentPublish)
        track('voice_submit', { theme, mood, publish: consentPublish, source: take.source, embedded: false, photo: Boolean(photo) })
        setStage('done')
        return
      }
      const err = (res.json as { error?: string } | null)?.error
      if (err === 'token') tokenRef.current = await fetchToken('voice')
      setFormError(
        err === 'rate_limited'
          ? 'امروز چند نوار از این دستگاه رسیده. کمی بعد دوباره امتحان کن.'
          : err === 'too_large'
            ? 'فایل بزرگ‌تر از حد مجاز است.'
            : err === 'photo_too_large' || err === 'photo_type'
              ? 'عکس پذیرفته نشد. یک عکس دیگر انتخاب کن یا بدون عکس بفرست.'
              : err === 'unsupported_type'
                ? 'قالب این فایل صوتی پشتیبانی نمی‌شود.'
                : err === 'token'
                  ? 'صفحه مدت زیادی باز مانده بود. دوباره بفرست.'
                  : 'فرستادن نوار ناموفق بود. نوارت نگه داشته شده؛ دوباره امتحان کن.',
      )
    } catch (e) {
      setFormError((e as Error).message === 'aborted' ? 'فرستادن لغو شد.' : 'اتصال در میانه ارسال قطع شد. نوارت نگه داشته شده؛ دوباره بفرست.')
    }
    setStage('check')
  }

  const recording = t.phase.k === 'recording'
  const shell = mood ? MOOD_TAPE[mood] : '#e9ddbd'
  const sparks = theme ? THEME_WORDS[theme].sparks : ALL_SPARKS
  const step = STEPS.findIndex((x) => x.stages.includes(stage)) + 1

  const deskState: DeskState = opening || t.phase.k === 'requesting' ? 'calling' : recording ? 'recording' : ejecting ? 'ejecting' : 'idle'

  // the tape out of the machine, being labelled: every answer lands on it as it is given
  const tape = (
    <Stage lit={listen.playing} tint={mood ? MOOD_TAPE[mood] : undefined}>
      <Cassette shell={shell} title={title.trim() || (theme ? THEME_LABELS[theme] : 'نوار تو')} name={name.trim() || 'تو'} photo={photo?.url} playing={listen.playing} progress={listen.progress} />
    </Stage>
  )

  return (
    <div className={styles.flow} ref={topRef}>
      {stage !== 'done' && (
        <ol className={styles.steps} aria-label="مراحل">
          {STEPS.map(({ label, stages }, i) => {
            const state = i + 1 < step ? 'done' : i + 1 === step ? 'current' : 'todo'
            // a step already answered can be gone back to (not the recording: that would lose the take)
            const reachable = state === 'done' && i > 0 && stage !== 'send'
            return (
              <li key={label} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                {reachable ? (
                  <button type="button" className={styles.stepKey} onClick={() => go(stages[0]!)}>
                    <span className={styles.stepNo}>{toFaDigits(i + 1)}</span>
                    <span className={styles.stepName}>{label}</span>
                  </button>
                ) : (
                  <>
                    <span className={styles.stepNo}>{toFaDigits(i + 1)}</span>
                    <span className={styles.stepName}>{label}</span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      )}
      {!online && <p className="notice notice--error">اتصال اینترنت قطع است. ضبط ممکن است، ولی فرستادن باید صبر کند.</p>}

      {/* ─────────── 1. record */}
      {stage === 'record' && (
        <section className={styles.stage} aria-labelledby="rec-title">
          <header className={styles.head}>
            <p className={styles.kicker}>تلفن قرمز آبی</p>
            <h1 id="rec-title" className={styles.title}>
              {recording ? 'در حال ضبط…' : deskState === 'calling' ? 'الو؟' : ejecting ? 'نوارت بیرون می‌آید…' : 'گوشی را بردار و حرف بزن'}
            </h1>
            {deskState === 'idle' && (
              <p className={styles.lede}>از یک خاطره، یک حس، یک قصه یا هر چه دلت می‌خواهد بگو. پیغام‌گیر آبی صدایت را روی یک نوار ضبط می‌کند؛ نوار تا {toFaDigits(3)} دقیقه جا دارد.</p>
            )}
          </header>
          <PhoneDesk
            state={deskState}
            level={t.level}
            progress={t.elapsed / MAX_MS}
            disabled={t.phase.k === 'processing'}
            onLift={() => void rec()}
            onHang={stop}
          />
          <div className={styles.console}>
            {recording && (
              <div className={styles.used} aria-hidden="true" style={{ '--used': t.elapsed / MAX_MS } as React.CSSProperties}>
                <span />
              </div>
            )}
            <button
              type="button"
              className={recording ? 'btn btn--big' : 'btn btn--clay btn--big'}
              onClick={recording ? stop : () => void rec()}
              disabled={deskState === 'calling' || deskState === 'ejecting' || t.phase.k === 'processing'}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={recording ? styles.hangIcon : undefined}>
                <path d="M5.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3.5 5.5a2 2 0 0 1 2-2z" fill="currentColor" />
              </svg>
              {recording ? 'گوشی را بگذار' : deskState === 'calling' ? 'بعد از بوق حرف بزن…' : ejecting || t.phase.k === 'processing' ? 'نوارت بیرون می‌آید…' : 'گوشی را بردار'}
            </button>
            {/* the other way in, a second key right under the first: a voice already on the phone */}
            {deskState === 'idle' && t.phase.k !== 'processing' && (
              <label className={`btn btn--ghost btn--small ${styles.fileKey}`}>
                <input type="file" accept="audio/*" onChange={(e) => (void t.fromFile(e.target.files?.[0]).then(setFileError), (e.target.value = ''))} />
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M9 18.5V6l10-2.5v12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="6.5" cy="18.5" r="2.5" fill="currentColor" />
                  <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
                </svg>
                یا یک فایل صوتی بفرست
              </label>
            )}
            <div className={styles.status} aria-live="polite">
              {recording && (
                <p className={styles.timer}>
                  <span className={styles.redDot} aria-hidden="true" />
                  <span className="num">{formatDuration(t.elapsed)}</span>
                  <span className={styles.left}>، {formatDuration(Math.max(0, MAX_MS - t.elapsed))} نوار مانده</span>
                </p>
              )}
              {t.phase.k === 'requesting' && <p>مرورگر اجازه استفاده از میکروفون را می‌پرسد…</p>}
              {t.phase.k === 'denied' && (
                <p className="notice notice--error">
                  <strong>اجازه میکروفون داده نشد.</strong> از تنظیمات مرورگر (نماد قفل کنار نشانی) میکروفون را برای این سایت روشن کن و دوباره بزن، یا یک فایل صوتی بفرست.
                </p>
              )}
              {t.phase.k === 'nodevice' && <p className="notice notice--error">میکروفونی پیدا نشد. می‌توانی یک فایل صوتی از گوشی‌ات انتخاب کنی.</p>}
              {t.phase.k === 'unsupported' && (
                <p className="notice notice--error">
                  {t.phase.why === 'insecure' ? 'ضبط صدا فقط روی اتصال امن (https) ممکن است.' : 'این مرورگر ضبط صدا را پشتیبانی نمی‌کند.'} می‌توانی یک فایل صوتی بفرست.
                </p>
              )}
              {t.phase.k === 'error' && <p className="notice notice--error">{t.phase.message}</p>}
              {fileError && <p className="notice notice--error">{fileError}</p>}
            </div>
          </div>
          <div className={styles.spark}>
            <p className={styles.sparkHead}>{recording ? 'اگر حرفی ماند، از این هم بگو' : 'اگر نمی‌دانی از کجا شروع کنی'}</p>
            <p className={styles.sparkText} aria-live="polite">
              «{sparks[spark % sparks.length]}»
            </p>
            <button type="button" className={styles.link} onClick={() => setSpark((n) => n + 1)}>
              یک جرقه دیگر
            </button>
          </div>
        </section>
      )}

      {/* ─────────── 2–5. the label, one question at a time; the tape in the window takes each answer */}
      {LABEL_STEPS.includes(stage) && t.take && (
        <section className={styles.stage} aria-labelledby="label-title">
          <div className={styles.labelGrid}>
            <div className={styles.preview}>
              {tape}
              <div className={styles.listen}>
                <button
                  type="button"
                  className="btn btn--round btn--ghost"
                  onClick={() => {
                    const a = audioEl.current
                    if (!a) return
                    if (a.paused) void a.play()
                    else a.pause()
                  }}
                  aria-label={listen.playing ? 'مکث' : 'شنیدن نوارت'}
                >
                  {listen.playing ? (
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <path d="M8 5v14l11-7z" fill="currentColor" />
                    </svg>
                  )}
                </button>
                <span className={styles.listenText}>{listen.playing ? 'در حال شنیدن…' : 'نوارت را بشنو'}</span>
                <span className="num">{formatDuration(t.take.durationMs)}</span>
                <button type="button" className={styles.link} onClick={again}>
                  دوباره ضبط کن
                </button>
                <audio
                  ref={audioEl}
                  src={t.take.url}
                  preload="auto"
                  onPlay={() => setListen((l) => ({ ...l, playing: true }))}
                  onPause={() => setListen((l) => ({ ...l, playing: false }))}
                  onTimeUpdate={(e) => {
                    // read the element now: when React runs the updater later, the event's currentTarget is
                    // already null (reading it there threw and took the whole flow down). A recorded webm
                    // has no duration (Infinity), so the take's measured length stands in.
                    const a = e.currentTarget
                    const total = Number.isFinite(a.duration) && a.duration > 0 ? a.duration * 1000 : t.take?.durationMs
                    const progress = total ? Math.min(1, (a.currentTime * 1000) / total) : 0
                    setListen((l) => ({ ...l, progress }))
                  }}
                  onEnded={() => setListen({ playing: false, progress: 0 })}
                  className="sr-only"
                />
              </div>
            </div>

            <div className={styles.ask} key={stage}>
              {stage === 'about' && (
                <>
                  <header className={styles.head}>
                    <p className={styles.kicker}>نوارت پر شد</p>
                    <h1 id="label-title" className={styles.title}>
                      نوارت درباره‌ی چیست؟
                    </h1>
                  </header>
                  <div className={styles.tiles} role="group" aria-labelledby="label-title">
                    {THEME_ORDER.map((th) => (
                      <button key={th} type="button" className={styles.tile} aria-pressed={theme === th} onClick={() => setTheme(th)}>
                        <span className={styles.tileName}>{THEME_LABELS[th]}</span>
                        <span className={styles.tileHint}>{THEME_WORDS[th].about}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {stage === 'mood' && (
                <>
                  <header className={styles.head}>
                    <p className={styles.kicker}>رنگ نوار، رنگ حالت</p>
                    <h1 id="label-title" className={styles.title}>
                      حالت چه رنگی است؟
                    </h1>
                    <p className={styles.lede}>هر حس یک رنگ دارد؛ نوارت با همین رنگ در «صداهای آبی» دیده می‌شود.</p>
                  </header>
                  <div className={styles.moods} role="group" aria-labelledby="label-title">
                    {MOOD_ORDER.map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={styles.mood}
                        style={{ '--shell': MOOD_TAPE[m] } as React.CSSProperties}
                        aria-pressed={mood === m}
                        onClick={() => setMood(m)}
                      >
                        <span className={styles.moodTape} aria-hidden="true">
                          <i />
                          <i />
                        </span>
                        {MOOD_LABELS[m]}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {stage === 'label' && (
                <>
                  <header className={styles.head}>
                    <p className={styles.kicker}>برچسب نوار</p>
                    <h1 id="label-title" className={styles.title}>
                      برچسبش را بنویس
                    </h1>
                    <p className={styles.lede}>همه اختیاری است؛ اگر عنوان را خالی بگذاری، اسم موضوع رویش می‌نشیند.</p>
                  </header>
                  <div className={styles.fields}>
                    <div className="field">
                      <label htmlFor="v-title">عنوان روی برچسب</label>
                      <input
                        id="v-title"
                        className="input"
                        maxLength={80}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={theme ? THEME_WORDS[theme].titleHint : 'مثلاً اولین قهوه، کنار پنجره'}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="v-name">اسمت روی برچسب</label>
                      <input id="v-name" className="input" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} placeholder="می‌توانی خالی بگذاری" autoComplete="nickname" />
                    </div>
                    <div className={styles.group}>
                      <p className={styles.legend}>یک عکس روی نوارت</p>
                      {photo ? (
                        <div className={styles.photoSet}>
                          <span className={styles.photoPrint}>
                            <img src={photo.url} alt="عکسی که روی نوارت می‌نشیند" />
                          </span>
                          <div className={styles.photoKeys}>
                            <label className={`btn btn--cream ${styles.photoBtn}`}>
                              <input type="file" accept="image/jpeg,image/png,image/webp,image/*" onChange={(e) => (void pickPhoto(e.target.files?.[0]), (e.target.value = ''))} />
                              عکس دیگر
                            </label>
                            <button type="button" className={styles.link} onClick={() => setPhoto(null)}>
                              بدون عکس
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label className={styles.photoTile}>
                          <input type="file" accept="image/jpeg,image/png,image/webp,image/*" onChange={(e) => (void pickPhoto(e.target.files?.[0]), (e.target.value = ''))} />
                          <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                            <path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                            <circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                          </svg>
                          <span className={styles.photoTileText}>یک عکس روی نوارت بگذار</span>
                          <span className={styles.hint}>از خودت، از آن روز، از میز کنار پنجره؛ هر عکسی که با این صدا جور است.</span>
                        </label>
                      )}
                      <p className={styles.hint}>عکس با جوهر سرمه‌ای روی کاغذ کرم چاپ می‌شود. پیش از فرستادن در گوشی خودت کوچک و اطلاعات پنهانش (مثل مکان) پاک می‌شود.</p>
                      {fileError && <p className="notice notice--error">{fileError}</p>}
                    </div>
                  </div>
                </>
              )}

              {stage === 'check' && (
                <>
                  <header className={styles.head}>
                    <p className={styles.kicker}>آخرین قدم</p>
                    <h1 id="label-title" className={styles.title}>
                      نوارت آماده است
                    </h1>
                    <p className={styles.lede}>یک بار بشنو، اگر خواستی چیزی را عوض کن، و بفرست.</p>
                  </header>
                  <dl className={styles.summary}>
                    <div>
                      <dt>موضوع</dt>
                      <dd>
                        <button type="button" className={styles.change} onClick={() => go('about')}>
                          {theme ? THEME_LABELS[theme] : 'انتخاب نشده'}
                        </button>
                      </dd>
                    </div>
                    <div>
                      <dt>حس</dt>
                      <dd>
                        <button type="button" className={styles.change} onClick={() => go('mood')}>
                          {mood && <span className={styles.dot} style={{ '--shell': MOOD_TAPE[mood] } as React.CSSProperties} aria-hidden="true" />}
                          {mood ? MOOD_LABELS[mood] : 'انتخاب نشده'}
                        </button>
                      </dd>
                    </div>
                    <div>
                      <dt>برچسب</dt>
                      <dd>
                        <button type="button" className={styles.change} onClick={() => go('label')}>
                          {title.trim() || (theme ? THEME_LABELS[theme] : 'بی‌عنوان')}، از {name.trim() || 'بی‌نام'}
                          {photo ? '، با عکس' : ''}
                        </button>
                      </dd>
                    </div>
                  </dl>
                  <div className={styles.consent}>
                    <label className="check">
                      <input type="checkbox" checked={consentTerms} onChange={(e) => setConsentTerms(e.target.checked)} />
                      <span>
                        می‌دانم این نوار برای کافه آبی فرستاده می‌شود و{' '}
                        <Link href="/privacy#voices" className="link-ink" target="_blank">
                          شرایط صداها
                        </Link>{' '}
                        را می‌پذیرم.
                      </span>
                    </label>
                    <label className="check">
                      <input type="checkbox" checked={consentPublish} onChange={(e) => setConsentPublish(e.target.checked)} />
                      <span>
                        دوست دارم بعد از شنیدن و تأیید کافه، نوارم در «صداهای آبی» پخش شود. <small>(بدون این، نوار فقط برای خود کافه می‌ماند.)</small>
                      </span>
                    </label>
                    <p className={styles.hint}>هیچ نواری خودکار منتشر نمی‌شود؛ همه را اول آدم‌های آبی گوش می‌دهند.</p>
                  </div>
                </>
              )}

              {formError && <p className="notice notice--error">{formError}</p>}
              <div className={styles.nav}>
                {stage === 'check' ? (
                  <button type="button" className="btn btn--clay btn--big" onClick={() => void submit()}>
                    نوار را دربیاور و بفرست
                  </button>
                ) : (
                  <button type="button" className="btn btn--big" onClick={forward} disabled={(stage === 'about' && !theme) || (stage === 'mood' && !mood)}>
                    {stage === 'label' ? 'ادامه' : 'بعدی'}
                  </button>
                )}
                {stage !== 'about' && (
                  <button type="button" className={styles.link} onClick={back}>
                    برگشت
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────── 3. eject and send */}
      {(stage === 'send' || stage === 'done') && (
        <section className={styles.stage} aria-labelledby="sent-title" role={stage === 'done' ? 'status' : undefined}>
          <div className={styles.out} aria-hidden="true">
            <Cassette shell={shell} title={title.trim() || (theme ? THEME_LABELS[theme] : 'نوار تو')} name={name.trim() || 'تو'} photo={photo?.url} />
          </div>
          {stage === 'send' ? (
            <div className={styles.head}>
              <h1 id="sent-title" className={styles.title}>
                نوارت در راه آبی است…
              </h1>
              <div className={styles.progress} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="در حال فرستادن">
                <span style={{ inlineSize: `${Math.round(progress * 100)}%` }} />
              </div>
              <button type="button" className={styles.link} onClick={() => abortRef.current?.abort()}>
                لغو
              </button>
            </div>
          ) : (
            <div className={styles.head}>
              <h1 id="sent-title" className={styles.title}>
                نوارت به آبی رسید.
              </h1>
              <p className={styles.lede}>
                ممنون که برای آبی حرف زدی. هر نوار را اول خودمان گوش می‌دهیم.
                {sentPublic ? ' اگر مناسب باشد، به‌زودی در «صداهای آبی» کنار بقیه پخش می‌شود.' : ' این نوار فقط برای خود کافه می‌ماند و منتشر نمی‌شود.'}
              </p>
              <div className={styles.doneKeys}>
                <Link href="/voices" className="btn">
                  برگشت به صداهای آبی
                </Link>
                <Link href="/menu" className="btn btn--ghost">
                  منوی امروز
                </Link>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

/** Shrink a photo in the browser (longest side 1600px, JPEG): faster to send, and its EXIF/GPS is gone. */
async function shrinkPhoto(file: File): Promise<Photo> {
  let source: CanvasImageSource & { width: number; height: number }
  try {
    source = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    const img = new Image()
    img.src = URL.createObjectURL(file)
    await img.decode()
    source = img
  }
  const scale = Math.min(1, VOICE_PHOTO_LIMITS.maxSide / Math.max(source.width, source.height))
  const width = Math.round(source.width * scale)
  const height = Math.round(source.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  canvas.getContext('2d')!.drawImage(source, 0, 0, width, height)
  const blob = await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.86))
  return { blob, url: URL.createObjectURL(blob), width, height }
}
