'use client'

import { useEffect, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { MOOD_LABELS } from '@/modules/voices/constants'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { deleteSurveyAction, saveSurveyAction, setSurveyStatusAction } from './actions'
import type { DraftQuestion, NoteSurvey, QType } from './data'
import styles from './notebook.module.css'

const STATUS: { v: NoteSurvey['status']; label: string; hint: string }[] = [
  { v: 'draft', label: 'پیش‌نویس', hint: 'فقط اینجا دیده می‌شود' },
  { v: 'open', label: 'باز', hint: 'مهمان‌ها پاسخ می‌دهند' },
  { v: 'closed', label: 'بسته', hint: 'پاسخ تازه نمی‌گیرد' },
]
const TYPES: { v: QType; label: string; hint: string; glyph: string }[] = [
  { v: 'single', label: 'یک انتخاب', hint: 'از چند گزینه یکی', glyph: '◉' },
  { v: 'multiple', label: 'چند انتخاب', hint: 'هر چند گزینه که خواست', glyph: '☑' },
  { v: 'rating', label: 'امتیاز', hint: 'از ۱ تا ۵ فنجان', glyph: '★' },
  { v: 'scale', label: 'طیف', hint: 'مثلاً ۰ تا ۱۰', glyph: '↔' },
  { v: 'mood', label: 'حال و هوا', hint: 'شش حال آبی', glyph: '☺' },
  { v: 'text', label: 'نوشتن', hint: 'جواب آزاد', glyph: '✎' },
  { v: 'voice', label: 'صدا', hint: 'پاسخ با صدای خودش', glyph: '◎' },
]
const MOOD_HEX: Record<string, string> = { calm: '#3a70a6', joy: '#e0a73a', nostalgic: '#c8693f', inspired: '#d8412f', tender: '#6fa5d4', playful: '#4f7d5b' }
const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' }).format(new Date(iso))
const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0)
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

/**
 * «دفتر نظرها»: every survey is a page in the café's notebook. The page shows what guests
 * said, drawn by hand: ink bars, cups for ratings, the six moods, notes left in the margin.
 * Opening, closing, sharing (a link and a QR for the tables) and writing questions are all here.
 */
export function Notebook({ surveys: initial, qr, site }: { surveys: NoteSurvey[]; qr: Record<number, string>; site: string }) {
  const router = useRouter()
  const [surveys, setSurveys] = useState(initial)
  const [selected, setSelected] = useState<number | null>(initial[0]?.id ?? null)
  const [writing, setWriting] = useState<NoteSurvey | 'new' | null>(null)
  const [, start] = useTransition()
  const toast = useToast()
  useEffect(() => setSurveys(initial), [initial])
  const s = surveys.find((x) => x.id === selected) ?? null

  function setStatus(x: NoteSurvey, status: NoteSurvey['status']) {
    const was = x.status
    setSurveys((all) => all.map((y) => (y.id === x.id ? { ...y, status } : y)))
    start(async () => {
      const r = await setSurveyStatusAction(x.id, status)
      if (!r.ok) {
        setSurveys((all) => all.map((y) => (y.id === x.id ? { ...y, status: was } : y)))
        return toast.fail(r.error)
      }
      toast.say(status === 'open' ? 'نظرسنجی باز شد؛ مهمان‌ها می‌توانند پاسخ بدهند.' : status === 'closed' ? 'نظرسنجی بسته شد. پاسخ‌ها سر جایشان هستند.' : 'به پیش‌نویس برگشت.')
    })
  }

  return (
    <>
      <div className={styles.layout}>
        <nav className={styles.tabs} aria-label="نظرسنجی‌ها">
          {surveys.map((x) => (
            <button key={x.id} type="button" className={styles.tab} aria-current={x.id === selected || undefined} data-status={x.status} onClick={() => setSelected(x.id)}>
              <span className={styles.tabTitle}>{x.title}</span>
              <span className={styles.tabMeta}>
                <em>{STATUS.find((t) => t.v === x.status)?.label}</em> · {faNum(x.results.total)} پاسخ
                {x.results.last7Days > 0 && ` · ${faNum(x.results.last7Days)} این هفته`}
              </span>
            </button>
          ))}
          <button type="button" className={`${styles.tab} ${styles.newTab}`} onClick={() => setWriting('new')}>
            <span aria-hidden="true">+</span> نظرسنجی تازه
          </button>
        </nav>

        {s ? (
          <article className={styles.page}>
            <span className={styles.rings} aria-hidden="true" />
            <header className={styles.pageHead}>
              <h2 className={styles.pageTitle}>{s.title}</h2>
              {s.intro && <p className={styles.pageIntro}>{s.intro}</p>}
              <div className={styles.status} role="radiogroup" aria-label="وضعیت">
                {STATUS.map((t) => (
                  <button key={t.v} type="button" role="radio" aria-checked={s.status === t.v} data-v={t.v} className={styles.statusBtn} onClick={() => s.status !== t.v && setStatus(s, t.v)}>
                    <strong>{t.label}</strong>
                    <small>{t.hint}</small>
                  </button>
                ))}
              </div>
            </header>

            <div className={styles.share}>
              {qr[s.id] && <span className={styles.qr} dangerouslySetInnerHTML={{ __html: qr[s.id]! }} />}
              <div className={styles.shareText}>
                <p className={kit.label}>نشانی کوتاه برای میزها و پوستر</p>
                <p className={styles.link} dir="ltr">
                  {site}/s/{s.slug}
                </p>
                <div className={styles.shareBtns}>
                  <button type="button" className={kit.btnGhost} onClick={() => (navigator.clipboard?.writeText(`${site}/s/${s.slug}`), toast.say('نشانی کپی شد.'))}>
                    کپی نشانی
                  </button>
                  {qr[s.id] && (
                    <a className={kit.btnGhost} href={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(qr[s.id]!)}`} download={`qr-${s.slug}.svg`}>
                      QR برای چاپ
                    </a>
                  )}
                  <a className={kit.btnGhost} href={`/surveys/${s.slug}`} target="_blank" rel="noreferrer">
                    دیدن مثل مهمان
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.tally}>
              <span>
                <b>{faNum(s.results.total)}</b> پاسخ
              </span>
              <span>
                <b>{faNum(s.results.last7Days)}</b> در هفته‌ی گذشته
              </span>
              {s.results.bySource.slice(0, 3).map((b) => (
                <span key={b.source}>
                  <b>{faNum(b.count)}</b> از {b.source === 'web' ? 'سایت' : b.source}
                </span>
              ))}
            </div>

            {s.results.questions.map((q, n) => (
              <section key={q.id} className={styles.q}>
                <h3 className={styles.qTitle}>
                  <span>{faNum(n + 1)}</span>
                  {q.prompt}
                </h3>
                <p className={styles.qMeta}>{faNum(q.answered)} نفر جواب داده‌اند</p>
                {(q.type === 'single' || q.type === 'multiple' || q.type === 'mood') && (
                  <ul className={styles.bars}>
                    {[...q.counts]
                      .sort((a, b) => b.count - a.count)
                      .map((c) => (
                        <li key={c.value} style={{ '--w': `${pct(c.count, Math.max(1, q.answered))}%`, '--c': q.type === 'mood' ? MOOD_HEX[c.value] : undefined } as React.CSSProperties}>
                          <span className={styles.barLabel}>{q.type === 'mood' ? (MOOD_LABELS[c.value as keyof typeof MOOD_LABELS] ?? c.label) : c.label}</span>
                          <span className={styles.bar} aria-hidden="true" />
                          <span className={styles.barNum}>
                            {faNum(c.count)} · {faNum(pct(c.count, Math.max(1, q.answered)))}٪
                          </span>
                        </li>
                      ))}
                  </ul>
                )}
                {(q.type === 'rating' || q.type === 'scale') && (
                  <div className={styles.rating}>
                    <p className={styles.avg}>
                      <b>{q.average === null ? '—' : faNum(q.average)}</b>
                      <small>میانگین</small>
                    </p>
                    <ol className={styles.cols}>
                      {q.distribution.map((d) => (
                        <li key={d.value} style={{ '--h': `${pct(d.count, Math.max(1, ...q.distribution.map((x) => x.count)))}%` } as React.CSSProperties}>
                          <span className={styles.col} title={`${faNum(d.count)} نفر`} />
                          <span>{faNum(d.value)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {q.type === 'text' &&
                  (q.latest.length ? (
                    <ul className={styles.notes}>
                      {q.latest.slice(0, 12).map((t, k) => (
                        <li key={k} style={{ '--tilt': `${[-1.6, 1.2, -0.8, 1.8][k % 4]}deg` } as React.CSSProperties}>
                          <p>{t.text}</p>
                          <time dateTime={t.at}>{dayOf(t.at)}</time>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.none}>هنوز کسی چیزی ننوشته.</p>
                  ))}
                {q.type === 'voice' && (
                  <p className={styles.none}>
                    {q.answered ? `${faNum(q.answered)} صدا رسیده؛ در «صداها» شنیده می‌شوند.` : 'هنوز صدایی نرسیده.'}{' '}
                    {q.answered > 0 && <Link href="/counter/voices">رفتن به صداها</Link>}
                  </p>
                )}
              </section>
            ))}

            <footer className={styles.pageFoot}>
              <button type="button" className={kit.btn} onClick={() => setWriting(s)}>
                نوشتن پرسش‌ها
              </button>
              {s.results.total > 0 && (
                <a className={kit.btnGhost} href={`/api/surveys/${s.id}/export.csv`}>
                  خروجی برای اکسل
                </a>
              )}
            </footer>
          </article>
        ) : (
          <div className={kit.empty}>هنوز نظرسنجی‌ای در دفتر نیست. اولی را بنویس.</div>
        )}
      </div>

      <Builder
        survey={writing}
        onClose={() => setWriting(null)}
        onSaved={(id, isNew) => {
          setWriting(null)
          setSelected(id)
          toast.say(isNew ? 'نظرسنجی در دفتر نوشته شد؛ هر وقت آماده بود «باز»ش کن.' : 'پرسش‌ها ذخیره شد.')
          router.refresh()
        }}
        onDeleted={(id) => {
          setWriting(null)
          setSurveys((all) => all.filter((x) => x.id !== id))
          setSelected((cur) => (cur === id ? null : cur))
          toast.say('نظرسنجی از دفتر پاک شد.')
        }}
        onError={toast.fail}
      />
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ writing the questions */

function Builder({ survey, onClose, onSaved, onDeleted, onError }: { survey: NoteSurvey | 'new' | null; onClose: () => void; onSaved: (id: number, isNew: boolean) => void; onDeleted: (id: number) => void; onError: (t: string) => void }) {
  type W = { title: string; intro: string; outro: string; closesAt: string | null; oncePerVisitor: boolean; questions: DraftQuestion[] }
  const fresh: W = { title: '', intro: '', outro: 'ممنون که وقت گذاشتی. آبی منتظرته.', closesAt: null, oncePerVisitor: true, questions: [blankQ('rating')] }
  const [w, setW] = useState<W>(fresh)
  const [last, setLast] = useState<NoteSurvey | 'new' | null>(null)
  const [busy, start] = useTransition()
  if (survey !== last) {
    setLast(survey)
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

  return (
    <Sheet open={Boolean(survey)} onClose={onClose} title={isNew ? 'نظرسنجی تازه' : 'نوشتن پرسش‌ها'} wide>
      {answered > 0 && <p className={styles.warn}>این نظرسنجی {faNum(answered)} پاسخ دارد. پرسش‌های قبلی را حذف نکن و معنی‌شان را عوض نکن، وگرنه پاسخ‌ها گم می‌شوند.</p>}
      <label className={kit.field}>
        <span className={kit.label}>عنوان</span>
        <input className={kit.input} value={w.title} maxLength={120} onChange={(e) => setW({ ...w, title: e.target.value })} placeholder="مثلاً: یک دقیقه با آبی" />
      </label>
      <label className={kit.field}>
        <span className={kit.label}>جمله‌ی آغاز</span>
        <textarea className={kit.textarea} rows={2} value={w.intro} maxLength={600} onChange={(e) => setW({ ...w, intro: e.target.value })} />
      </label>

      <ol className={styles.qList}>
        {w.questions.map((q, n) => {
          const t = TYPES.find((x) => x.v === q.type)!
          return (
            <li key={q.id ?? `new-${n}`} className={styles.qCard}>
              <div className={styles.qCardHead}>
                <span className={styles.qType}>
                  <span aria-hidden="true">{t.glyph}</span> {faNum(n + 1)}. {t.label}
                </span>
                <span className={styles.qTools}>
                  <button type="button" onClick={() => moveQ(n, -1)} disabled={n === 0} aria-label="بالاتر">
                    ↑
                  </button>
                  <button type="button" onClick={() => moveQ(n, 1)} disabled={n === w.questions.length - 1} aria-label="پایین‌تر">
                    ↓
                  </button>
                  <button type="button" onClick={() => setW({ ...w, questions: w.questions.filter((_, k) => k !== n) })} aria-label="حذف پرسش">
                    ×
                  </button>
                </span>
              </div>
              <input className={kit.input} value={q.prompt} maxLength={200} onChange={(e) => setQ(n, { prompt: e.target.value })} placeholder="پرسش" aria-label="متن پرسش" />
              <input className={kit.input} value={q.help} maxLength={200} onChange={(e) => setQ(n, { help: e.target.value })} placeholder="راهنما (اختیاری)" aria-label="راهنما" />
              {(q.type === 'single' || q.type === 'multiple') && (
                <div className={styles.opts}>
                  {q.options.map((o, k) => (
                    <span key={k} className={styles.opt}>
                      <input className={kit.input} value={o.label} maxLength={80} placeholder={`گزینه‌ی ${faNum(k + 1)}`} aria-label={`گزینه‌ی ${k + 1}`} onChange={(e) => setQ(n, { options: q.options.map((x, j) => (j === k ? { ...x, label: e.target.value } : x)) })} />
                      {q.options.length > 2 && (
                        <button type="button" onClick={() => setQ(n, { options: q.options.filter((_, j) => j !== k) })} aria-label="حذف گزینه">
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
                <label className={styles.inline}>
                  بیشترین امتیاز
                  <input className={kit.input} type="number" min={3} max={10} value={q.max ?? 5} onChange={(e) => setQ(n, { max: Number(e.target.value) })} />
                </label>
              )}
              {q.type === 'scale' && (
                <div className={styles.scaleRow}>
                  <input className={kit.input} value={q.minLabel} maxLength={40} placeholder="برچسب ابتدا (مثلاً اصلاً)" aria-label="برچسب ابتدا" onChange={(e) => setQ(n, { minLabel: e.target.value })} />
                  <input className={kit.input} value={q.maxLabel} maxLength={40} placeholder="برچسب انتها (مثلاً خیلی زیاد)" aria-label="برچسب انتها" onChange={(e) => setQ(n, { maxLabel: e.target.value })} />
                </div>
              )}
              {q.type === 'text' && <input className={kit.input} value={q.placeholder} maxLength={80} placeholder="متن کم‌رنگ داخل کادر (اختیاری)" aria-label="متن راهنما داخل کادر" onChange={(e) => setQ(n, { placeholder: e.target.value })} />}
              <button type="button" role="switch" aria-checked={q.required} className={styles.req} onClick={() => setQ(n, { required: !q.required })}>
                <span className={kit.lever} aria-hidden="true" /> جواب این پرسش لازم است
              </button>
            </li>
          )
        })}
      </ol>

      {w.questions.length < 20 && (
        <div className={kit.field}>
          <span className={kit.label}>پرسش تازه</span>
          <div className={styles.types}>
            {TYPES.map((t) => (
              <button key={t.v} type="button" className={styles.typeBtn} onClick={() => setW({ ...w, questions: [...w.questions, blankQ(t.v)] })}>
                <span aria-hidden="true">{t.glyph}</span>
                <strong>{t.label}</strong>
                <small>{t.hint}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      <label className={kit.field}>
        <span className={kit.label}>پیام پایان</span>
        <textarea className={kit.textarea} rows={2} value={w.outro} maxLength={600} onChange={(e) => setW({ ...w, outro: e.target.value })} />
      </label>
      <div className={styles.scaleRow}>
        <label className={kit.field}>
          <span className={kit.label}>بسته شدن خودکار (اختیاری)</span>
          <input className={kit.input} type="datetime-local" value={w.closesAt ? w.closesAt.slice(0, 16) : ''} onChange={(e) => setW({ ...w, closesAt: e.target.value ? new Date(e.target.value).toISOString() : null })} />
        </label>
        <button type="button" role="switch" aria-checked={w.oncePerVisitor} className={kit.switch} onClick={() => setW({ ...w, oncePerVisitor: !w.oncePerVisitor })}>
          <span>
            هر نفر یک بار
            <small>جلوی پاسخ تکراری از یک گوشی را می‌گیرد</small>
          </span>
          <span className={kit.lever} aria-hidden="true" />
        </button>
      </div>

      <div className={kit.sheetActions}>
        {survey && survey !== 'new' && (
          <button
            type="button"
            className={kit.btnDanger}
            disabled={busy || answered > 0}
            title={answered ? 'پاسخ دارد؛ ببندش' : undefined}
            onClick={() =>
              start(async () => {
                const r = await deleteSurveyAction(survey.id)
                if (!r.ok) return onError(r.error)
                onDeleted(survey.id)
              })
            }
          >
            {answered ? 'پاسخ دارد' : 'پاک کردن'}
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
          {busy ? 'در حال نوشتن…' : isNew ? 'در دفتر بنویس' : 'ذخیره'}
        </button>
      </div>
    </Sheet>
  )
}
