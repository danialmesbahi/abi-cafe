'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { MOOD_LABELS } from '@/modules/voices/constants'
import keys from '../../components/counter.module.css'
import { faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { setSurveyStatusAction } from './actions'
import { Composer, TYPE } from './Composer'
import type { NoteSurvey } from './data'
import styles from './desk.module.css'

type Status = NoteSurvey['status']
const STATUS: { v: Status; label: string; hint: string }[] = [
  { v: 'open', label: 'باز', hint: 'مهمان‌ها با نشانی و QR پاسخ می‌دهند.' },
  { v: 'draft', label: 'پیش‌نویس', hint: 'فقط اینجا دیده می‌شود؛ مهمان‌ها هنوز آن را نمی‌بینند.' },
  { v: 'closed', label: 'بسته', hint: 'پاسخ تازه نمی‌گیرد؛ پاسخ‌های قبلی سر جایشان هستند.' },
]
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

      <Composer
        survey={writing}
        onClose={() => setWriting(null)}
        onSaved={(id, isNew) => {
          setWriting(null)
          setSelected(id)
          if (isNew) setReading(true)
          toast.say(isNew ? 'نظرسنجی ساخته شد؛ هر وقت آماده بود «باز»ش کن.' : 'نظرسنجی ذخیره شد.')
          router.refresh()
        }}
        onDeleted={(id) => {
          setWriting(null)
          setReading(false)
          setSurveys((all) => all.filter((x) => x.id !== id))
          setSelected((cur) => (cur === id ? (surveys.find((x) => x.id !== id)?.id ?? null) : cur))
          toast.say('نظرسنجی پاک شد.')
        }}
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
  const t = TYPE[q.type]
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
