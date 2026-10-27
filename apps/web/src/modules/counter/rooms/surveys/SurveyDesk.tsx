'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { tehranDate } from '@/lib/tehran'
import { MOOD_LABELS } from '@/modules/voices/constants'
import keys from '../../components/counter.module.css'
import { Sheet, faNum, useToast } from '../kit'
import { Dropdown } from '../menu/Dropdown'
import kit from '../rooms.module.css'
import { deleteSurveyAction, saveSurveyAction, setSurveyStatusAction } from './actions'
import type { DraftQuestion, NoteSurvey, QType } from './data'
import styles from './desk.module.css'

type Status = NoteSurvey['status']
const STATUS: { v: Status; label: string; hint: string }[] = [
  { v: 'open', label: 'باز', hint: 'مهمان‌ها با نشانی و QR پاسخ می‌دهند.' },
  { v: 'draft', label: 'پیش‌نویس', hint: 'فقط اینجا دیده می‌شود؛ مهمان‌ها هنوز آن را نمی‌بینند.' },
  { v: 'closed', label: 'بسته', hint: 'پاسخ تازه نمی‌گیرد؛ پاسخ‌های قبلی سر جایشان هستند.' },
]
const TYPES: { v: QType; label: string; hint: string; glyph: string }[] = [
  { v: 'rating', label: 'امتیاز', hint: 'از ۱ تا ۵', glyph: '★' },
  { v: 'single', label: 'یک انتخاب', hint: 'از چند گزینه یکی', glyph: '◉' },
  { v: 'multiple', label: 'چند انتخاب', hint: 'هر چند گزینه', glyph: '☑' },
  { v: 'scale', label: 'طیف', hint: 'مثلاً ۰ تا ۱۰', glyph: '↔' },
  { v: 'mood', label: 'حال و هوا', hint: 'شش حال آبی', glyph: '☺' },
  { v: 'text', label: 'نوشتن', hint: 'جواب آزاد', glyph: '✎' },
  { v: 'voice', label: 'صدا', hint: 'با صدای خودش', glyph: '◎' },
]
const TYPE = Object.fromEntries(TYPES.map((t) => [t.v, t])) as Record<QType, (typeof TYPES)[number]>
type Filter = Status | ''
const FILTERS: { v: Filter; label: string }[] = [
  { v: '', label: 'همه' },
  { v: 'open', label: 'باز' },
  { v: 'draft', label: 'پیش‌نویس' },
  { v: 'closed', label: 'بسته' },
]

const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' }).format(new Date(iso))
const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0)
const avgOf = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 1 })
/** the end of a Tehran day, `days` from today */
const endOfDay = (days: number) => new Date(`${tehranDate(new Date(Date.now() + days * 864e5))}T23:59:00+03:30`).toISOString()
const blankQ = (type: QType): DraftQuestion => ({
  type,
  prompt: '',
  help: '',
  required: false,
  options: type === 'single' || type === 'multiple' ? [{ value: '', label: '' }, { value: '', label: '' }] : [],
  min: type === 'scale' ? 0 : null,
  max: type === 'rating' ? 5 : type === 'scale' ? 10 : null,
  minLabel: '',
  maxLabel: '',
  maxLength: type === 'text' ? 600 : null,
  placeholder: '',
})

/** the one line under a survey's name in the list and on its page */
function metaOf(s: NoteSurvey) {
  const bits = [STATUS.find((t) => t.v === s.status)!.label, `${faNum(s.questions.length)} پرسش`]
  if (s.status === 'open' && s.closesAt) bits.push(`تا ${dayOf(s.closesAt)}`)
  return bits.join(' • ')
}

function Glass() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

/**
 * «نظرسنجی‌ها», laid out like «امروز»: a side that stays put (a field that finds a survey, its
 * status as four keys, the list with how many answered and how many this week) and beside it the
 * survey in hand: its status, the short link and QR for the tables, the numbers, and what guests
 * said, one quiet card per question. Writing the questions opens a night sheet.
 * On a phone the list is the page; a survey opens over it and «همه نظرسنجی‌ها» goes back.
 */
export function SurveyDesk({ surveys: initial, qr, site }: { surveys: NoteSurvey[]; qr: Record<number, string>; site: string }) {
  const router = useRouter()
  const [surveys, setSurveys] = useState(initial)
  const [selected, setSelected] = useState<number | null>(initial[0]?.id ?? null)
  const [reading, setReading] = useState(false)
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('')
  const [writing, setWriting] = useState<NoteSurvey | 'new' | null>(null)
  const [, start] = useTransition()
  const toast = useToast()
  useEffect(() => setSurveys(initial), [initial])
  const s = surveys.find((x) => x.id === selected) ?? null

  const shown = useMemo(() => {
    const words = q.trim()
    return surveys.filter((x) => (!filter || x.status === filter) && (!words || x.title.includes(words) || x.intro.includes(words)))
  }, [surveys, q, filter])
  const count = (f: Filter) => (f ? surveys.filter((x) => x.status === f).length : surveys.length)

  function open(id: number) {
    setSelected(id)
    setReading(true)
    window.scrollTo({ top: 0 })
  }

  function setStatus(x: NoteSurvey, status: Status, undo = true) {
    const was = x.status
    setSurveys((all) => all.map((y) => (y.id === x.id ? { ...y, status } : y)))
    start(async () => {
      const r = await setSurveyStatusAction(x.id, status)
      if (!r.ok) {
        setSurveys((all) => all.map((y) => (y.id === x.id ? { ...y, status: was } : y)))
        return toast.fail(r.error)
      }
      const said = status === 'open' ? 'باز شد؛ مهمان‌ها می‌توانند پاسخ بدهند.' : status === 'closed' ? 'بسته شد. پاسخ‌ها سر جایشان هستند.' : 'به پیش‌نویس برگشت.'
      toast.say(`«${x.title}» ${said}`, undo ? () => setStatus({ ...x, status }, was, false) : undefined)
    })
  }

  return (
    <>
      <div className={`${kit.night} ${styles.room}`} data-reading={reading || undefined}>
        <aside className={styles.side} aria-label="فهرست نظرسنجی‌ها">
          <label className={styles.search}>
            <Glass />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="پیدا کردن نظرسنجی" aria-label="پیدا کردن نظرسنجی" />
            {q && (
              <button type="button" className={styles.clear} onClick={() => setQ('')} aria-label="پاک کردن جست‌وجو">
                ×
              </button>
            )}
          </label>

          <div className={styles.filters} role="group" aria-label="وضعیت">
            {FILTERS.map((f) => (
              <button key={f.v || 'all'} type="button" className={styles.filter} aria-pressed={filter === f.v} onClick={() => setFilter(f.v)}>
                {f.label}
                <i>{faNum(count(f.v))}</i>
              </button>
            ))}
          </div>

          <div className={styles.listPanel}>
            {shown.length ? (
              <ul className={styles.list}>
                {shown.map((x) => (
                  <li key={x.id}>
                    <button type="button" className={styles.row} aria-current={x.id === selected || undefined} onClick={() => open(x.id)}>
                      <span className={styles.dot} data-s={x.status} aria-hidden="true" />
                      <span className={styles.rowText}>
                        <b>{x.title}</b>
                        <small>{metaOf(x)}</small>
                      </span>
                      <span className={styles.rowNum}>
                        {x.results.total > 0 ? (
                          <>
                            <b>{faNum(x.results.total)}</b>
                            {x.results.last7Days > 0 && <small>{faNum(x.results.last7Days)} این هفته</small>}
                          </>
                        ) : (
                          <small>بی‌پاسخ</small>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.nothing}>{surveys.length ? 'نظرسنجی‌ای با این نشانه‌ها نیست.' : 'هنوز نظرسنجی‌ای نیست.'}</p>
            )}
            <button type="button" className={`${keys.cBtn} ${styles.newKey}`} onClick={() => setWriting('new')}>
              <span aria-hidden="true">+</span> نظرسنجی تازه
            </button>
          </div>
        </aside>

        <div className={styles.main}>
          {s ? (
            <Dossier key={s.id} s={s} qr={qr[s.id]} site={site} onBack={() => setReading(false)} onStatus={(v) => setStatus(s, v)} onWrite={() => setWriting(s)} onCopied={() => toast.say('نشانی کپی شد.')} />
          ) : (
            <div className={kit.empty}>
              هنوز نظرسنجی‌ای نیست. اولی را بنویس، بعد بازش کن تا مهمان‌ها با QR میزها پاسخ بدهند.
              <button type="button" className={kit.btn} onClick={() => setWriting('new')}>
                نظرسنجی تازه
              </button>
            </div>
          )}
        </div>
      </div>

      <Builder
        survey={writing}
        onClose={() => setWriting(null)}
        onSaved={(id, isNew) => {
          setWriting(null)
          setSelected(id)
          if (isNew) setReading(true)
          toast.say(isNew ? 'نظرسنجی ساخته شد؛ هر وقت آماده بود «باز»ش کن.' : 'پرسش‌ها ذخیره شد.')
          router.refresh()
        }}
        onDeleted={(id) => {
          setWriting(null)
          setReading(false)
          setSurveys((all) => all.filter((x) => x.id !== id))
          setSelected((cur) => (cur === id ? (surveys.find((x) => x.id !== id)?.id ?? null) : cur))
          toast.say('نظرسنجی پاک شد.')
        }}
        onError={toast.fail}
      />
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ the survey in hand */

function Dossier({ s, qr, site, onBack, onStatus, onWrite, onCopied }: { s: NoteSurvey; qr?: string; site: string; onBack: () => void; onStatus: (v: Status) => void; onWrite: () => void; onCopied: () => void }) {
  const url = `${site}/s/${s.slug}`
  const rated = s.results.questions.find((x) => x.type === 'rating')
  const average = rated && rated.type === 'rating' ? rated.average : null
  return (
    <article className={styles.dossier} aria-labelledby="survey-title">
      <button type="button" className={styles.back} onClick={onBack}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
        همه نظرسنجی‌ها
      </button>

      <section className={styles.card}>
        <header className={styles.top}>
          <div className={styles.titleBox}>
            <h2 id="survey-title" className={styles.title}>
              {s.title}
            </h2>
            <p className={styles.meta}>
              {faNum(s.questions.length)} پرسش{s.oncePerVisitor && ' • هر نفر یک بار'}
              {s.closesAt && ` • ${s.status === 'closed' ? 'بسته شد' : 'بسته می‌شود'} ${dayOf(s.closesAt)}`}
            </p>
          </div>
          <button type="button" className={kit.btn} onClick={onWrite}>
            ویرایش پرسش‌ها
          </button>
        </header>
        {s.intro && <p className={styles.intro}>{s.intro}</p>}

        <div className={styles.statusRow}>
          <div className={styles.seg} role="radiogroup" aria-label="وضعیت نظرسنجی">
            {STATUS.map((t) => (
              <button key={t.v} type="button" role="radio" aria-checked={s.status === t.v} data-v={t.v} onClick={() => s.status !== t.v && onStatus(t.v)}>
                {t.v === 'open' && <span className={styles.dot} data-s="open" aria-hidden="true" />}
                {t.label}
              </button>
            ))}
          </div>
          <p className={styles.hint}>{STATUS.find((t) => t.v === s.status)!.hint}</p>
        </div>

        <div className={styles.share}>
          {qr && <span className={styles.qr} dangerouslySetInnerHTML={{ __html: qr }} />}
          <div className={styles.shareText}>
            <span className={styles.shareLabel}>نشانی کوتاه برای میزها و پوستر</span>
            <span className={styles.link} dir="ltr">
              {url.replace(/^https?:\/\//, '')}
            </span>
          </div>
        </div>
        <div className={styles.keys}>
          <button type="button" className={keys.cBtn} onClick={() => (navigator.clipboard?.writeText(url), onCopied())}>
            کپی نشانی
          </button>
          {qr && (
            <a className={keys.cBtn} href={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(qr)}`} download={`qr-${s.slug}.svg`}>
              QR برای چاپ
            </a>
          )}
          <a className={keys.cBtn} href={`/surveys/${s.slug}`} target="_blank" rel="noreferrer">
            دیدن مثل مهمان
          </a>
          {s.results.total > 0 && (
            <a className={keys.cBtn} href={`/api/surveys/${s.id}/export.csv`}>
              خروجی اکسل
            </a>
          )}
        </div>
      </section>

      <p className={styles.tally} aria-label="در یک نگاه">
        <span>
          <b>{faNum(s.results.total)}</b> پاسخ
        </span>
        <span>
          <b>{faNum(s.results.last7Days)}</b> این هفته
        </span>
        {average !== null ? (
          <span>
            <b>{avgOf(average)}</b> امتیاز
          </span>
        ) : (
          <span>
            <b>{faNum(s.questions.length)}</b> پرسش
          </span>
        )}
      </p>

      {s.results.total === 0 ? (
        <section className={styles.waiting}>
          <p>
            <b>هنوز پاسخی نرسیده.</b> {s.status === 'open' ? 'QR را روی میزها بگذار؛ پاسخ‌ها همین‌جا جمع می‌شوند.' : s.status === 'draft' ? 'وقتی آماده بود، «باز»ش کن تا مهمان‌ها پاسخ بدهند.' : 'این نظرسنجی بسته است.'}
          </p>
          <ol className={styles.preview}>
            {s.questions.map((x, n) => (
              <li key={x.id ?? n}>
                <span className={styles.glyph} aria-hidden="true">
                  {TYPE[x.type].glyph}
                </span>
                <span>{x.prompt}</span>
                <small>{TYPE[x.type].label}</small>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <div className={styles.results}>
          {s.results.questions.map((x, n) => (
            <Result key={x.id} q={x} n={n} />
          ))}
        </div>
      )}
    </article>
  )
}

function Result({ q, n }: { q: NoteSurvey['results']['questions'][number]; n: number }) {
  const [more, setMore] = useState(false)
  const t = TYPE[q.type as QType]
  return (
    <section className={styles.q} data-wide={q.type === 'text' || undefined} aria-labelledby={`q-${q.id}`}>
      <header className={styles.qHead}>
        <span className={styles.glyph} aria-hidden="true">
          {t?.glyph}
        </span>
        <h3 id={`q-${q.id}`} className={styles.qTitle}>
          <span className={styles.qNum}>{faNum(n + 1)}.</span> {q.prompt}
        </h3>
        <span className={styles.qCount}>{faNum(q.answered)} نفر</span>
      </header>

      {q.answered === 0 && <p className={styles.none}>هنوز کسی به این پرسش جواب نداده.</p>}

      {q.answered > 0 && (q.type === 'single' || q.type === 'multiple' || q.type === 'mood') && (
        <ul className={styles.bars}>
          {[...q.counts]
            .sort((a, b) => b.count - a.count)
            .map((c, k) => (
              <li key={c.value} data-top={(k === 0 && c.count > 0) || undefined} style={{ '--w': `${pct(c.count, q.answered)}%` } as React.CSSProperties}>
                <span className={styles.barLabel}>{q.type === 'mood' ? (MOOD_LABELS[c.value as keyof typeof MOOD_LABELS] ?? c.label) : c.label}</span>
                <span className={styles.bar} aria-hidden="true" />
                <span className={styles.barNum}>
                  {faNum(c.count)} <small>{faNum(pct(c.count, q.answered))}٪</small>
                </span>
              </li>
            ))}
        </ul>
      )}

      {q.answered > 0 && (q.type === 'rating' || q.type === 'scale') && (
        <div className={styles.rating}>
          <p className={styles.avg}>
            <b>{q.average === null ? '—' : avgOf(q.average)}</b>
            <small>میانگین</small>
          </p>
          <ol className={styles.cols}>
            {q.distribution.map((d) => (
              <li key={d.value} style={{ '--h': `${pct(d.count, Math.max(1, ...q.distribution.map((x) => x.count)))}%` } as React.CSSProperties} aria-label={`${faNum(d.value)}: ${faNum(d.count)} نفر`}>
                <small>{d.count ? faNum(d.count) : ''}</small>
                <span className={styles.col} aria-hidden="true" />
                <span>{faNum(d.value)}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {q.answered > 0 && q.type === 'text' && (
        <>
          <ul className={styles.notes}>
            {q.latest.slice(0, more ? 50 : 6).map((x, k) => (
              <li key={k}>
                <p>{x.text}</p>
                <time dateTime={x.at}>{dayOf(x.at)}</time>
              </li>
            ))}
          </ul>
          {q.latest.length > 6 && (
            <button type="button" className={`${keys.cBtn} ${styles.more}`} aria-expanded={more} onClick={() => setMore((m) => !m)}>
              {more ? 'کمتر' : `${faNum(Math.min(50, q.latest.length) - 6)} جواب دیگر`}
            </button>
          )}
        </>
      )}

      {q.answered > 0 && q.type === 'voice' && (
        <p className={styles.none}>
          {faNum(q.answered)} صدا رسیده؛ در «صداها» شنیده می‌شوند. <Link href="/counter/voices">رفتن به صداها</Link>
        </p>
      )}
    </section>
  )
}

/* ------------------------------------------------------------------ writing the questions */

type Words = { title: string; intro: string; outro: string; closesAt: string | null; oncePerVisitor: boolean; questions: DraftQuestion[] }
const CLOSES = [
  { k: '', label: 'تا وقتی خودم ببندم' },
  { k: '0', label: 'آخر امروز' },
  { k: '7', label: 'یک هفته دیگر' },
  { k: '14', label: 'دو هفته دیگر' },
  { k: '30', label: 'یک ماه دیگر' },
]

function Builder({ survey, onClose, onSaved, onDeleted, onError }: { survey: NoteSurvey | 'new' | null; onClose: () => void; onSaved: (id: number, isNew: boolean) => void; onDeleted: (id: number) => void; onError: (t: string) => void }) {
  const fresh: Words = { title: '', intro: '', outro: 'ممنون که وقت گذاشتی. آبی منتظرته.', closesAt: null, oncePerVisitor: true, questions: [blankQ('rating')] }
  const [w, setW] = useState<Words>(fresh)
  const [last, setLast] = useState<NoteSurvey | 'new' | null>(null)
  const [asking, setAsking] = useState(false)
  const [busy, start] = useTransition()
  if (survey !== last) {
    setLast(survey)
    setAsking(false)
    if (survey === 'new') setW(fresh)
    else if (survey) setW({ title: survey.title, intro: survey.intro, outro: survey.outro, closesAt: survey.closesAt, oncePerVisitor: survey.oncePerVisitor, questions: survey.questions })
  }
  const isNew = survey === 'new'
  const answered = survey && survey !== 'new' ? survey.results.total : 0
  const setQ = (n: number, p: Partial<DraftQuestion>) => setW((x) => ({ ...x, questions: x.questions.map((q, k) => (k === n ? { ...q, ...p } : q)) }))
  const moveQ = (n: number, dir: -1 | 1) =>
    setW((x) => {
      const qs = [...x.questions]
      const j = n + dir
      if (j < 0 || j >= qs.length) return x
      ;[qs[n], qs[j]] = [qs[j]!, qs[n]!]
      return { ...x, questions: qs }
    })
  // a date already set stays a choice of its own («تا ۲۰ آبان») until another is picked
  const closes = w.closesAt ? [{ k: 'kept', label: `تا ${dayOf(w.closesAt)}` }, ...CLOSES] : CLOSES

  return (
    <Sheet open={Boolean(survey)} onClose={onClose} title={survey && survey !== 'new' ? `ویرایش «${survey.title}»` : 'نظرسنجی تازه'} wide tone="night">
      <div className={`${kit.night} ${styles.form}`}>
        {answered > 0 && <p className={styles.warn}>این نظرسنجی {faNum(answered)} پاسخ دارد. پرسش‌های قبلی را حذف نکن و معنی‌شان را عوض نکن؛ پاسخ‌هایشان گم می‌شوند.</p>}

        <fieldset className={styles.group}>
          <legend>سر نظرسنجی</legend>
          <label className={kit.field}>
            <span className={kit.label}>عنوان</span>
            <input className={kit.input} value={w.title} maxLength={120} onChange={(e) => setW({ ...w, title: e.target.value })} placeholder="مثلاً: یک دقیقه با آبی" />
          </label>
          <label className={kit.field}>
            <span className={kit.label}>جمله آغاز (اختیاری)</span>
            <textarea className={kit.textarea} rows={2} value={w.intro} maxLength={600} onChange={(e) => setW({ ...w, intro: e.target.value })} />
          </label>
        </fieldset>

        <fieldset className={styles.group}>
          <legend>
            پرسش‌ها <small>{faNum(w.questions.length)} از ۲۰</small>
          </legend>
          <ol className={styles.qList}>
            {w.questions.map((q, n) => {
              const t = TYPE[q.type]
              return (
                <li key={q.id ?? `new-${n}`} className={styles.qCard}>
                  <div className={styles.qCardHead}>
                    <span className={styles.glyph} aria-hidden="true">
                      {t.glyph}
                    </span>
                    <span className={styles.qType}>
                      {faNum(n + 1)}. {t.label}
                    </span>
                    <span className={styles.tools}>
                      <button type="button" onClick={() => moveQ(n, -1)} disabled={n === 0} aria-label={`پرسش ${n + 1} بالاتر`}>
                        ↑
                      </button>
                      <button type="button" onClick={() => moveQ(n, 1)} disabled={n === w.questions.length - 1} aria-label={`پرسش ${n + 1} پایین‌تر`}>
                        ↓
                      </button>
                      <button type="button" data-tone="red" onClick={() => setW({ ...w, questions: w.questions.filter((_, k) => k !== n) })} aria-label={`حذف پرسش ${n + 1}`}>
                        ×
                      </button>
                    </span>
                  </div>
                  <input className={kit.input} value={q.prompt} maxLength={200} onChange={(e) => setQ(n, { prompt: e.target.value })} placeholder="متن پرسش" aria-label={`متن پرسش ${n + 1}`} />
                  <input className={kit.input} value={q.help} maxLength={200} onChange={(e) => setQ(n, { help: e.target.value })} placeholder="راهنمای کوتاه زیر پرسش (اختیاری)" aria-label={`راهنمای پرسش ${n + 1}`} />
                  {(q.type === 'single' || q.type === 'multiple') && (
                    <div className={styles.opts}>
                      {q.options.map((o, k) => (
                        <span key={k} className={styles.opt}>
                          <input className={kit.input} value={o.label} maxLength={80} placeholder={`گزینه ${faNum(k + 1)}`} aria-label={`گزینه ${k + 1} پرسش ${n + 1}`} onChange={(e) => setQ(n, { options: q.options.map((x, j) => (j === k ? { ...x, label: e.target.value } : x)) })} />
                          {q.options.length > 2 && (
                            <button type="button" onClick={() => setQ(n, { options: q.options.filter((_, j) => j !== k) })} aria-label={`حذف گزینه ${k + 1}`}>
                              ×
                            </button>
                          )}
                        </span>
                      ))}
                      {q.options.length < 12 && (
                        <button type="button" className={styles.addOpt} onClick={() => setQ(n, { options: [...q.options, { value: '', label: '' }] })}>
                          + گزینه
                        </button>
                      )}
                    </div>
                  )}
                  {q.type === 'rating' && (
                    <Dropdown label="بیشترین امتیاز" value={String(q.max ?? 5)} options={[3, 4, 5, 7, 10].map((v) => ({ k: String(v), label: `از ۱ تا ${faNum(v)}` }))} onChange={(v) => setQ(n, { max: Number(v) })} />
                  )}
                  {q.type === 'scale' && (
                    <div className={styles.pair}>
                      <input className={kit.input} value={q.minLabel} maxLength={40} placeholder="برچسب ابتدا (مثلاً اصلاً)" aria-label="برچسب ابتدا" onChange={(e) => setQ(n, { minLabel: e.target.value })} />
                      <input className={kit.input} value={q.maxLabel} maxLength={40} placeholder="برچسب انتها (مثلاً خیلی زیاد)" aria-label="برچسب انتها" onChange={(e) => setQ(n, { maxLabel: e.target.value })} />
                    </div>
                  )}
                  {q.type === 'text' && <input className={kit.input} value={q.placeholder} maxLength={80} placeholder="متن کم‌رنگ داخل کادر (اختیاری)" aria-label="متن کم‌رنگ داخل کادر" onChange={(e) => setQ(n, { placeholder: e.target.value })} />}
                  <button type="button" role="switch" aria-checked={q.required} className={styles.req} onClick={() => setQ(n, { required: !q.required })}>
                    <span className={kit.lever} aria-hidden="true" /> جواب این پرسش لازم است
                  </button>
                </li>
              )
            })}
          </ol>
          {w.questions.length < 20 && (
            <div className={styles.add} role="group" aria-label="افزودن پرسش">
              {TYPES.map((t) => (
                <button key={t.v} type="button" className={styles.addType} onClick={() => setW({ ...w, questions: [...w.questions, blankQ(t.v)] })}>
                  <span className={styles.glyph} aria-hidden="true">
                    {t.glyph}
                  </span>
                  <span>
                    <b>+ {t.label}</b>
                    <small>{t.hint}</small>
                  </span>
                </button>
              ))}
            </div>
          )}
        </fieldset>

        <fieldset className={styles.group}>
          <legend>پایان و قاعده‌ها</legend>
          <label className={kit.field}>
            <span className={kit.label}>پیام پایان</span>
            <textarea className={kit.textarea} rows={2} value={w.outro} maxLength={600} onChange={(e) => setW({ ...w, outro: e.target.value })} />
          </label>
          <div className={styles.pair}>
            <div className={kit.field}>
              <span className={kit.label}>بسته شدن خودکار</span>
              <Dropdown label="بسته شدن خودکار" value={w.closesAt ? 'kept' : ''} options={closes} onChange={(k) => k !== 'kept' && setW({ ...w, closesAt: k === '' ? null : endOfDay(Number(k)) })} />
            </div>
            <button type="button" role="switch" aria-checked={w.oncePerVisitor} className={kit.switch} onClick={() => setW({ ...w, oncePerVisitor: !w.oncePerVisitor })}>
              <span>
                هر نفر یک بار
                <small>جلوی پاسخ تکراری از یک گوشی را می‌گیرد</small>
              </span>
              <span className={kit.lever} aria-hidden="true" />
            </button>
          </div>
        </fieldset>

        <div className={styles.actions}>
          {survey && survey !== 'new' && (
            <button
              type="button"
              className={keys.cBtn}
              data-tone="red"
              data-solid={asking || undefined}
              disabled={busy || answered > 0}
              title={answered ? 'پاسخ دارد؛ به‌جای پاک کردن ببندش' : undefined}
              onClick={() => {
                if (!asking) return setAsking(true)
                start(async () => {
                  const r = await deleteSurveyAction(survey.id)
                  if (!r.ok) return onError(r.error)
                  onDeleted(survey.id)
                })
              }}
            >
              {answered ? 'پاسخ دارد؛ پاک نمی‌شود' : asking ? 'مطمئنی؟ پاک کن' : 'پاک کردن'}
            </button>
          )}
          <button
            type="button"
            className={kit.btn}
            disabled={busy || !w.title.trim()}
            onClick={() =>
              start(async () => {
                const r = await saveSurveyAction(survey && survey !== 'new' ? survey.id : null, w)
                if (!r.ok) return onError(r.error)
                onSaved(r.id, isNew)
              })
            }
          >
            {busy ? 'در حال ذخیره…' : isNew ? 'ساختن نظرسنجی' : 'ذخیره'}
          </button>
        </div>
      </div>
    </Sheet>
  )
}
