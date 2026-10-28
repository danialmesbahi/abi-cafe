'use client'

import { useEffect, useId, useMemo, useState, useTransition } from 'react'
import type { AnswerValue } from '@abi/contracts/constants'
import { tehranDate } from '@/lib/tehran'
import { Question } from '@/modules/surveys/components/SurveyRunner'
import type { PublicQuestion } from '@/modules/surveys/queries'
import guest from '@/modules/surveys/components/survey.module.css'
import keys from '../../components/counter.module.css'
import { faNum, useDialog } from '../kit'
import { Dropdown } from '../menu/Dropdown'
import kit from '../rooms.module.css'
import { deleteSurveyAction, saveSurveyAction } from './actions'
import type { DraftQuestion, NoteSurvey, QType } from './data'
import styles from './composer.module.css'

export const TYPES: { v: QType; label: string; hint: string; glyph: string }[] = [
  { v: 'rating', label: 'امتیاز', hint: 'فنجان‌ها، از ۱ تا ۵', glyph: '★' },
  { v: 'single', label: 'یک انتخاب', hint: 'از چند گزینه یکی', glyph: '◉' },
  { v: 'multiple', label: 'چند انتخاب', hint: 'هر چند گزینه که خواست', glyph: '☑' },
  { v: 'scale', label: 'طیف', hint: 'عددی روی یک خط، مثلاً ۰ تا ۱۰', glyph: '↔' },
  { v: 'mood', label: 'حال و هوا', hint: 'شش حال آبی', glyph: '☺' },
  { v: 'text', label: 'نوشتن', hint: 'جواب آزاد', glyph: '✎' },
  { v: 'voice', label: 'صدا', hint: 'جواب با صدای خودش', glyph: '◎' },
]
export const TYPE = Object.fromEntries(TYPES.map((t) => [t.v, t])) as Record<QType, (typeof TYPES)[number]>
const isChoice = (t: QType) => t === 'single' || t === 'multiple'

type Q = DraftQuestion & { k: string }
type Words = { title: string; intro: string; outro: string; closesAt: string | null; oncePerVisitor: boolean; questions: Q[] }
/** what the right side shows: the survey's opening, its ending and rules, the type picker, or a question (by its key) */
type Pane = 'about' | 'end' | 'add' | string

let seq = 0
const newKey = () => `n${++seq}`
const blankQ = (type: QType): Q => ({
  k: newKey(),
  type,
  prompt: '',
  help: '',
  required: false,
  options: isChoice(type) ? [{ value: '', label: '' }, { value: '', label: '' }] : [],
  min: type === 'scale' ? 0 : null,
  max: type === 'rating' ? 5 : type === 'scale' ? 10 : null,
  minLabel: '',
  maxLabel: '',
  maxLength: type === 'text' ? 600 : null,
  placeholder: '',
})
const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' }).format(new Date(iso))
/** the end of a Tehran day, `days` from today */
const endOfDay = (days: number) => new Date(`${tehranDate(new Date(Date.now() + days * 864e5))}T23:59:00+03:30`).toISOString()
const CLOSES = [
  { k: '', label: 'تا وقتی خودم ببندم' },
  { k: '0', label: 'آخر امروز' },
  { k: '7', label: 'یک هفته دیگر' },
  { k: '14', label: 'دو هفته دیگر' },
  { k: '30', label: 'یک ماه دیگر' },
]
const strip = (w: Words) => JSON.stringify({ ...w, questions: w.questions.map(({ k: _k, ...q }) => q) })

function wordsOf(s: NoteSurvey | 'new'): Words {
  if (s === 'new') return { title: '', intro: '', outro: 'ممنون که وقت گذاشتی. آبی منتظرته.', closesAt: null, oncePerVisitor: true, questions: [blankQ('rating')] }
  return { title: s.title, intro: s.intro, outro: s.outro, closesAt: s.closesAt, oncePerVisitor: s.oncePerVisitor, questions: s.questions.map((q) => ({ ...q, k: q.id ?? newKey() })) }
}

/** what still stops a save, by where it is: «title», «questions», or a question's key */
function problemsOf(w: Words) {
  const p = new Map<string, string>()
  if (!w.title.trim()) p.set('title', 'عنوان نظرسنجی را بنویس.')
  if (!w.questions.length) p.set('questions', 'دست‌کم یک پرسش لازم است.')
  for (const q of w.questions) {
    if (!q.prompt.trim()) p.set(q.k, 'متن پرسش را بنویس.')
    else if (isChoice(q.type) && q.options.filter((o) => o.label.trim()).length < 2) p.set(q.k, 'دست‌کم دو گزینه بنویس.')
  }
  return p
}

/**
 * Writing a survey: one night room over the page. On a wide screen the survey's outline (its
 * opening, every question, its ending and rules, «+ پرسش تازه») stays beside the one part in hand,
 * and each part shows beside its fields as the guest's own postcard. On a phone the outline is the
 * screen and a part opens over it. «ذخیره» is always in the bar; what is missing is marked on the
 * outline and said under its field; closing with changes asks first; a removed question comes back
 * with «برگردون».
 */
export function Composer({ survey, onClose, onSaved, onDeleted }: { survey: NoteSurvey | 'new' | null; onClose: () => void; onSaved: (id: number, isNew: boolean) => void; onDeleted: (id: number) => void }) {
  const [w, setW] = useState<Words | null>(null)
  const [base, setBase] = useState('')
  const [last, setLast] = useState<NoteSurvey | 'new' | null>(null)
  const [pane, setPane] = useState<Pane>('about')
  const [inPane, setInPane] = useState(false) // phones: a part is open over the outline
  const [tried, setTried] = useState(false)
  const [error, setError] = useState('')
  const [asking, setAsking] = useState<'leave' | 'delete' | null>(null)
  const [note, setNote] = useState<{ text: string; undo?: () => void } | null>(null)
  const [busy, start] = useTransition()
  if (survey !== last) {
    setLast(survey)
    if (survey) {
      const fresh = wordsOf(survey)
      setW(fresh)
      setBase(strip(fresh))
      setPane('about')
      setInPane(survey === 'new')
      setTried(false)
      setError('')
      setAsking(null)
      setNote(null)
    }
  }
  useEffect(() => {
    if (!note) return
    const t = setTimeout(() => setNote(null), note.undo ? 6500 : 3500)
    return () => clearTimeout(t)
  }, [note])

  const editing = survey && survey !== 'new' ? survey : null
  const dirty = w !== null && strip(w) !== base
  const problems = useMemo(() => (w ? problemsOf(w) : new Map<string, string>()), [w])
  const answeredOf = (q: Q) => (q.id && editing ? (editing.results.questions.find((r) => r.id === q.id)?.answered ?? 0) : 0)

  function requestClose() {
    if (busy) return
    if (dirty) return setAsking('leave')
    onClose()
  }
  const dialog = useDialog(Boolean(survey), requestClose)
  const titleId = useId()

  // ⌘S / Ctrl+S saves
  useEffect(() => {
    if (!survey) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        save()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  if (!w) return <dialog ref={dialog.ref} className={styles.composer} aria-label="نظرسنجی" />

  const set = (p: Partial<Words>) => setW((x) => (x ? { ...x, ...p } : x))
  const setQ = (k: string, p: Partial<DraftQuestion>) => setW((x) => (x ? { ...x, questions: x.questions.map((q) => (q.k === k ? { ...q, ...p } : q)) } : x))
  const open = (p: Pane) => {
    setPane(p)
    setInPane(true)
    setAsking(null)
  }

  function move(k: string, dir: -1 | 1) {
    setW((x) => {
      if (!x) return x
      const qs = [...x.questions]
      const n = qs.findIndex((q) => q.k === k)
      const j = n + dir
      if (n < 0 || j < 0 || j >= qs.length) return x
      ;[qs[n], qs[j]] = [qs[j]!, qs[n]!]
      return { ...x, questions: qs }
    })
  }
  function remove(k: string) {
    if (!w) return
    const n = w.questions.findIndex((q) => q.k === k)
    const gone = w.questions[n]
    if (!gone) return
    const rest = w.questions.filter((q) => q.k !== k)
    set({ questions: rest })
    setAsking(null)
    setPane(rest[Math.min(n, rest.length - 1)]?.k ?? 'add')
    setNote({
      text: `پرسش ${faNum(n + 1)} برداشته شد.`,
      undo: () => {
        setW((x) => (x ? { ...x, questions: [...x.questions.slice(0, n), gone, ...x.questions.slice(n)] } : x))
        setPane(gone.k)
      },
    })
  }
  function add(type: QType) {
    const q = blankQ(type)
    set({ questions: [...w!.questions, q] })
    open(q.k)
    requestAnimationFrame(() => document.getElementById(`prompt-${q.k}`)?.focus())
  }
  function save() {
    if (!w || busy) return
    setTried(true)
    setError('')
    const first = [...problems.keys()][0]
    if (first) {
      open(first === 'title' ? 'about' : first === 'questions' ? 'add' : first)
      return
    }
    start(async () => {
      const r = await saveSurveyAction(editing?.id ?? null, { ...w, questions: w.questions.map(({ k: _k, ...q }) => q) })
      if (!r.ok) return setError(r.error)
      setBase(strip(w))
      onSaved(r.id, !editing)
    })
  }

  const qIndex = w.questions.findIndex((q) => q.k === pane)
  const q = qIndex >= 0 ? w.questions[qIndex]! : null
  const missing = tried ? problems.size : 0
  const answers = editing?.results.total ?? 0

  return (
    <dialog ref={dialog.ref} className={`${kit.night} ${styles.composer}`} onCancel={dialog.onCancel} onClick={dialog.onClick} aria-labelledby={titleId} data-in-pane={inPane || undefined}>
      <header className={styles.bar}>
        <button type="button" className={styles.close} onClick={requestClose} aria-label="بستن">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div className={styles.barText}>
          <h2 id={titleId}>{editing ? editing.title || 'نظرسنجی' : 'نظرسنجی تازه'}</h2>
          <p data-tone={missing ? 'red' : dirty ? 'gold' : undefined} aria-live="polite">
            {missing ? `${faNum(missing)} جا هنوز کامل نیست` : dirty ? 'تغییرها هنوز ذخیره نشده' : editing ? 'همه چیز ذخیره است' : 'هنوز ساخته نشده'}
          </p>
        </div>
        <button type="button" className={kit.btn} onClick={save} disabled={busy || (Boolean(editing) && !dirty)}>
          {busy ? 'در حال ذخیره…' : editing ? 'ذخیره' : 'ساختن'}
        </button>
      </header>

      {error && (
        <p className={styles.alert} role="alert">
          {error}
        </p>
      )}
      {asking === 'leave' && (
        <div className={styles.ask} role="alertdialog" aria-label="بیرون رفتن بدون ذخیره">
          <p>
            <b>تغییرها ذخیره نشده‌اند.</b> اگر بیرون بروی، از دست می‌روند.
          </p>
          <div>
            <button type="button" className={keys.cBtn} autoFocus onClick={() => setAsking(null)}>
              بمون
            </button>
            <button type="button" className={keys.cBtn} data-tone="red" data-solid="" onClick={onClose}>
              بیرون برو، ذخیره نکن
            </button>
          </div>
        </div>
      )}

      <div className={styles.body}>
        {/* ─────────── the outline */}
        <nav className={styles.outline} aria-label="بخش‌های نظرسنجی">
          <button type="button" className={styles.part} aria-current={pane === 'about' || undefined} data-bad={(tried && problems.has('title')) || undefined} onClick={() => open('about')}>
            <span className={styles.glyph} aria-hidden="true">
              ✉
            </span>
            <span className={styles.partText}>
              <b>شروع</b>
              <small>{w.title.trim() || 'عنوان و جمله آغاز'}</small>
            </span>
          </button>

          <p className={styles.groupName}>
            پرسش‌ها <small>{faNum(w.questions.length)} از ۲۰</small>
          </p>
          {w.questions.length > 0 ? (
            <ol className={styles.qs}>
              {w.questions.map((x, n) => {
                const bad = tried && problems.has(x.k)
                const got = answeredOf(x)
                return (
                  <li key={x.k}>
                    <button type="button" className={styles.part} aria-current={pane === x.k || undefined} data-bad={bad || undefined} onClick={() => open(x.k)}>
                      <span className={styles.glyph} aria-hidden="true">
                        {TYPE[x.type].glyph}
                      </span>
                      <span className={styles.partText}>
                        <b data-empty={!x.prompt.trim() || undefined}>
                          {faNum(n + 1)}. {x.prompt.trim() || 'بی‌متن'}
                        </b>
                        <small>
                          {TYPE[x.type].label}
                          {x.required && ' • لازم'}
                          {got > 0 && ` • ${faNum(got)} جواب`}
                        </small>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          ) : (
            <p className={styles.empty} data-bad={(tried && problems.has('questions')) || undefined}>
              هنوز پرسشی نیست.
            </p>
          )}
          {w.questions.length < 20 && (
            <button type="button" className={styles.addKey} aria-current={pane === 'add' || undefined} onClick={() => open('add')}>
              <span aria-hidden="true">+</span> پرسش تازه
            </button>
          )}

          <p className={styles.groupName}>پایان</p>
          <button type="button" className={styles.part} aria-current={pane === 'end' || undefined} onClick={() => open('end')}>
            <span className={styles.glyph} aria-hidden="true">
              ✓
            </span>
            <span className={styles.partText}>
              <b>پیام پایان و قاعده‌ها</b>
              <small>
                {w.closesAt ? `تا ${dayOf(w.closesAt)}` : 'بی‌تاریخ بستن'}
                {w.oncePerVisitor && ' • هر نفر یک بار'}
              </small>
            </span>
          </button>
        </nav>

        {/* ─────────── the part in hand */}
        <section className={styles.pane} aria-label="ویرایش">
          <button type="button" className={styles.back} onClick={() => setInPane(false)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 6 6 6-6 6" />
            </svg>
            همه بخش‌ها
          </button>

          {pane === 'about' && (
            <div className={styles.split}>
              <div className={styles.fields}>
                <h3 className={styles.paneTitle}>شروع نظرسنجی</h3>
                {answers > 0 && <p className={styles.warn}>این نظرسنجی {faNum(answers)} پاسخ دارد. پرسش‌هایی که جواب دارند را برندار و معنی‌شان را عوض نکن؛ جواب‌هایشان گم می‌شوند.</p>}
                <Field label="عنوان" count={[w.title.length, 120]} error={tried ? problems.get('title') : undefined}>
                  {(p) => <input {...p} className={kit.input} value={w.title} maxLength={120} onChange={(e) => set({ title: e.target.value })} placeholder="مثلاً: یک دقیقه با آبی" />}
                </Field>
                <Field label="جمله آغاز" hint="اختیاری؛ زیر عنوان، پیش از دکمه «شروع»." count={[w.intro.length, 600]}>
                  {(p) => <textarea {...p} className={kit.textarea} rows={3} value={w.intro} maxLength={600} onChange={(e) => set({ intro: e.target.value })} placeholder="مثلاً: چند پرسش کوتاه؛ کمتر از یک دقیقه." />}
                </Field>
              </div>
              <Card>
                <p className="kicker">{faNum(w.questions.length)} پرسش، کمتر از یک دقیقه</p>
                <h4 className={`display ${guest.title}`}>{w.title.trim() || 'عنوان نظرسنجی'}</h4>
                {w.intro.trim() && <p className={guest.intro}>{w.intro}</p>}
                <span className="btn btn--clay btn--big" aria-hidden="true">
                  شروع
                </span>
              </Card>
            </div>
          )}

          {pane === 'add' && (
            <div className={styles.fields}>
              <h3 className={styles.paneTitle}>پرسش تازه از چه نوعی؟</h3>
              {tried && problems.has('questions') && <p className={styles.err}>{problems.get('questions')}</p>}
              {w.questions.length < 20 ? (
                <div className={styles.types}>
                  {TYPES.map((t) => (
                    <button key={t.v} type="button" className={styles.type} onClick={() => add(t.v)}>
                      <span className={styles.glyph} aria-hidden="true">
                        {t.glyph}
                      </span>
                      <span>
                        <b>{t.label}</b>
                        <small>{t.hint}</small>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className={styles.hint}>بیست پرسش جا دارد؛ بیشتر از این نمی‌شود.</p>
              )}
            </div>
          )}

          {q && (
            <div className={styles.split} key={q.k}>
              <div className={styles.fields}>
                <div className={styles.qBar}>
                  <h3 className={styles.paneTitle}>
                    پرسش {faNum(qIndex + 1)} <small>از {faNum(w.questions.length)}</small>
                  </h3>
                  <span className={styles.tools}>
                    <button type="button" onClick={() => move(q.k, -1)} disabled={qIndex === 0} aria-label="بالاتر بردن پرسش">
                      <Arrow up />
                    </button>
                    <button type="button" onClick={() => move(q.k, 1)} disabled={qIndex === w.questions.length - 1} aria-label="پایین‌تر بردن پرسش">
                      <Arrow />
                    </button>
                    <button type="button" data-tone="red" onClick={() => (answeredOf(q) > 0 && asking !== 'delete' ? setAsking('delete') : remove(q.k))} aria-label="برداشتن پرسش">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" />
                      </svg>
                    </button>
                  </span>
                </div>
                {asking === 'delete' && (
                  <div className={styles.ask} role="alert">
                    <p>
                      <b>این پرسش {faNum(answeredOf(q))} جواب دارد.</b> با برداشتنش جواب‌هایش در نتیجه‌ها دیده نمی‌شوند.
                    </p>
                    <div>
                      <button type="button" className={keys.cBtn} onClick={() => setAsking(null)}>
                        بمون
                      </button>
                      <button type="button" className={keys.cBtn} data-tone="red" data-solid="" onClick={() => remove(q.k)}>
                        بردار
                      </button>
                    </div>
                  </div>
                )}

                <div className={kit.field}>
                  <span className={kit.label}>نوع</span>
                  {q.id ? (
                    <p className={styles.fixed}>
                      <span className={styles.glyph} aria-hidden="true">
                        {TYPE[q.type].glyph}
                      </span>
                      {TYPE[q.type].label}
                      <small>نوع پرسش ذخیره‌شده عوض نمی‌شود.</small>
                    </p>
                  ) : (
                    <Dropdown
                      label="نوع پرسش"
                      value={q.type}
                      options={TYPES.map((t) => ({ k: t.v, label: `${t.glyph}  ${t.label}` }))}
                      onChange={(v) => {
                        const t = v as QType
                        const fresh = blankQ(t)
                        setQ(q.k, { ...fresh, k: q.k, prompt: q.prompt, help: q.help, required: q.required, options: isChoice(t) && isChoice(q.type) ? q.options : fresh.options } as Partial<DraftQuestion>)
                      }}
                    />
                  )}
                </div>
                <Field label="متن پرسش" count={[q.prompt.length, 200]} error={tried && !q.prompt.trim() ? problems.get(q.k) : undefined} id={`prompt-${q.k}`}>
                  {(p) => <input {...p} className={kit.input} value={q.prompt} maxLength={200} onChange={(e) => setQ(q.k, { prompt: e.target.value })} placeholder="مثلاً: قهوه امروز چطور بود؟" />}
                </Field>
                <Field label="راهنمای کوتاه" hint="اختیاری؛ یک خط کم‌رنگ زیر پرسش." count={[q.help.length, 200]}>
                  {(p) => <input {...p} className={kit.input} value={q.help} maxLength={200} onChange={(e) => setQ(q.k, { help: e.target.value })} />}
                </Field>

                {isChoice(q.type) && <Options q={q} error={tried && q.prompt.trim() ? problems.get(q.k) : undefined} onChange={(options) => setQ(q.k, { options })} answered={answeredOf(q) > 0} />}
                {q.type === 'rating' && (
                  <div className={kit.field}>
                    <span className={kit.label}>چند فنجان</span>
                    <Dropdown label="چند فنجان" value={String(q.max ?? 5)} options={[3, 4, 5, 7, 10].map((v) => ({ k: String(v), label: `از ۱ تا ${faNum(v)}` }))} onChange={(v) => setQ(q.k, { max: Number(v) })} />
                  </div>
                )}
                {q.type === 'scale' && (
                  <>
                    <div className={styles.pair}>
                      <div className={kit.field}>
                        <span className={kit.label}>از</span>
                        <Dropdown label="شروع طیف" value={String(q.min ?? 0)} options={[0, 1].map((v) => ({ k: String(v), label: faNum(v) }))} onChange={(v) => setQ(q.k, { min: Number(v) })} />
                      </div>
                      <div className={kit.field}>
                        <span className={kit.label}>تا</span>
                        <Dropdown label="پایان طیف" value={String(q.max ?? 10)} options={[5, 7, 10].map((v) => ({ k: String(v), label: faNum(v) }))} onChange={(v) => setQ(q.k, { max: Number(v) })} />
                      </div>
                    </div>
                    <div className={styles.pair}>
                      <Field label="کنار عدد کوچک" hint="مثلاً «اصلاً»" count={[q.minLabel.length, 40]}>
                        {(p) => <input {...p} className={kit.input} value={q.minLabel} maxLength={40} onChange={(e) => setQ(q.k, { minLabel: e.target.value })} />}
                      </Field>
                      <Field label="کنار عدد بزرگ" hint="مثلاً «حتماً»" count={[q.maxLabel.length, 40]}>
                        {(p) => <input {...p} className={kit.input} value={q.maxLabel} maxLength={40} onChange={(e) => setQ(q.k, { maxLabel: e.target.value })} />}
                      </Field>
                    </div>
                  </>
                )}
                {q.type === 'text' && (
                  <div className={styles.pair}>
                    <Field label="متن کم‌رنگ داخل کادر" hint="اختیاری" count={[q.placeholder.length, 80]}>
                      {(p) => <input {...p} className={kit.input} value={q.placeholder} maxLength={80} onChange={(e) => setQ(q.k, { placeholder: e.target.value })} />}
                    </Field>
                    <div className={kit.field}>
                      <span className={kit.label}>بلندی جواب</span>
                      <Dropdown label="بلندی جواب" value={String(q.maxLength ?? 600)} options={[200, 600, 1000, 2000].map((v) => ({ k: String(v), label: `تا ${faNum(v)} حرف` }))} onChange={(v) => setQ(q.k, { maxLength: Number(v) })} />
                    </div>
                  </div>
                )}
                {q.type === 'mood' && <p className={styles.hint}>شش حال آبی خودشان می‌آیند؛ چیزی برای نوشتن ندارد.</p>}
                {q.type === 'voice' && <p className={styles.hint}>مهمان با ضبط‌کننده آبی جواب می‌دهد؛ صداها در اتاق «صداها» شنیده می‌شوند.</p>}

                <button type="button" role="switch" aria-checked={q.required} className={kit.switch} onClick={() => setQ(q.k, { required: !q.required })}>
                  <span>
                    جواب این پرسش لازم است
                    <small>{q.required ? 'بدون جواب نمی‌شود رفت جلو.' : 'مهمان می‌تواند «رد شدن» را بزند.'}</small>
                  </span>
                  <span className={`${kit.lever} ${styles.lever}`} aria-hidden="true" />
                </button>

                <div className={styles.step}>
                  <button type="button" className={keys.cBtn} disabled={qIndex === 0} onClick={() => open(w.questions[qIndex - 1]!.k)}>
                    پرسش قبلی
                  </button>
                  {qIndex < w.questions.length - 1 ? (
                    <button type="button" className={keys.cBtn} onClick={() => open(w.questions[qIndex + 1]!.k)}>
                      پرسش بعدی
                    </button>
                  ) : (
                    w.questions.length < 20 && (
                      <button type="button" className={keys.cBtn} onClick={() => open('add')}>
                        + پرسش تازه
                      </button>
                    )
                  )}
                </div>
              </div>
              <QuestionPreview q={q} n={qIndex + 1} count={w.questions.length} />
            </div>
          )}

          {pane === 'end' && (
            <div className={styles.split}>
              <div className={styles.fields}>
                <h3 className={styles.paneTitle}>پایان و قاعده‌ها</h3>
                <Field label="پیام پایان" hint="بعد از «بفرست» دیده می‌شود." count={[w.outro.length, 600]}>
                  {(p) => <textarea {...p} className={kit.textarea} rows={3} value={w.outro} maxLength={600} onChange={(e) => set({ outro: e.target.value })} />}
                </Field>
                <div className={kit.field}>
                  <span className={kit.label}>بسته شدن خودکار</span>
                  <Dropdown
                    label="بسته شدن خودکار"
                    value={w.closesAt ? 'kept' : ''}
                    options={w.closesAt ? [{ k: 'kept', label: `تا ${dayOf(w.closesAt)}` }, ...CLOSES] : CLOSES}
                    onChange={(k) => k !== 'kept' && set({ closesAt: k === '' ? null : endOfDay(Number(k)) })}
                  />
                </div>
                <button type="button" role="switch" aria-checked={w.oncePerVisitor} className={kit.switch} onClick={() => set({ oncePerVisitor: !w.oncePerVisitor })}>
                  <span>
                    هر نفر یک بار
                    <small>جلوی پاسخ تکراری از یک گوشی را می‌گیرد.</small>
                  </span>
                  <span className={`${kit.lever} ${styles.lever}`} aria-hidden="true" />
                </button>
                {editing && (
                  <div className={styles.danger}>
                    <p>
                      <b>پاک کردن نظرسنجی</b>
                      <small>{answers ? `${faNum(answers)} پاسخ دارد؛ به‌جای پاک کردن، از صفحه اتاق «بسته»اش کن تا پاسخ‌ها بمانند.` : 'هنوز پاسخی ندارد و برای همیشه پاک می‌شود.'}</small>
                    </p>
                    <DeleteSurvey id={editing.id} disabled={answers > 0 || busy} onDeleted={onDeleted} onError={setError} />
                  </div>
                )}
              </div>
              <Card>
                <h4 className={`display ${guest.title}`}>رسید. ممنون!</h4>
                <p className={guest.intro}>{w.outro.trim() || 'نظرت به دست ما رسید.'}</p>
              </Card>
            </div>
          )}
        </section>
      </div>

      {note && (
        <div className={kit.toast} role="status">
          <span>{note.text}</span>
          {note.undo && (
            <button type="button" className={kit.undo} onClick={() => (note.undo!(), setNote(null))}>
              برگردون
            </button>
          )}
        </div>
      )}
    </dialog>
  )
}

/* ------------------------------------------------------------------ small parts */

/** a labelled field with its count, a quiet hint, and what is wrong with it said right under it */
function Field({ label, hint, count, error, id, children }: { label: string; hint?: string; count?: [number, number]; error?: string; id?: string; children: (p: { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string }) => React.ReactNode }) {
  const own = useId()
  const fid = id ?? own
  const note = `${fid}-note`
  return (
    <div className={kit.field} data-bad={error ? '' : undefined}>
      <span className={styles.fieldHead}>
        <label className={kit.label} htmlFor={fid}>
          {label}
        </label>
        {count && count[0] > count[1] * 0.7 && (
          <small className={styles.count}>
            {faNum(count[0])} از {faNum(count[1])}
          </small>
        )}
      </span>
      {children({ id: fid, ...(error ? { 'aria-invalid': true as const } : {}), ...(error || hint ? { 'aria-describedby': note } : {}) })}
      {(error || hint) && (
        <small id={note} className={error ? styles.err : styles.hint}>
          {error ?? hint}
        </small>
      )}
    </div>
  )
}

function Options({ q, error, answered, onChange }: { q: Q; error?: string; answered: boolean; onChange: (o: DraftQuestion['options']) => void }) {
  const focus = (n: number) => requestAnimationFrame(() => document.getElementById(`opt-${q.k}-${n}`)?.focus())
  return (
    <div className={kit.field} data-bad={error ? '' : undefined}>
      <span className={styles.fieldHead}>
        <span className={kit.label}>گزینه‌ها</span>
        <small className={styles.count}>{faNum(q.options.length)} از ۱۲</small>
      </span>
      <ol className={styles.opts}>
        {q.options.map((o, n) => (
          <li key={n}>
            <span className={styles.optMark} data-type={q.type} aria-hidden="true" />
            <input
              id={`opt-${q.k}-${n}`}
              className={kit.input}
              value={o.label}
              maxLength={80}
              placeholder={`گزینه ${faNum(n + 1)}`}
              aria-label={`گزینه ${n + 1}`}
              onChange={(e) => onChange(q.options.map((x, j) => (j === n ? { ...x, label: e.target.value } : x)))}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
                e.preventDefault()
                if (n === q.options.length - 1 && q.options.length < 12) {
                  onChange([...q.options, { value: '', label: '' }])
                  focus(n + 1)
                } else focus(n + 1)
              }}
            />
            <button type="button" className={styles.optOut} disabled={q.options.length <= 2} onClick={() => onChange(q.options.filter((_, j) => j !== n))} aria-label={`برداشتن گزینه ${n + 1}`}>
              ×
            </button>
          </li>
        ))}
      </ol>
      {q.options.length < 12 && (
        <button
          type="button"
          className={styles.addOpt}
          onClick={() => {
            onChange([...q.options, { value: '', label: '' }])
            focus(q.options.length)
          }}
        >
          + گزینه
        </button>
      )}
      <small className={error ? styles.err : styles.hint}>{error ?? (answered ? 'گزینه‌ای که جواب گرفته را برندار؛ متنش را فقط درست کن.' : 'دکمه Enter گزینه بعدی را باز می‌کند.')}</small>
    </div>
  )
}

function DeleteSurvey({ id, disabled, onDeleted, onError }: { id: number; disabled: boolean; onDeleted: (id: number) => void; onError: (t: string) => void }) {
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  return (
    <button
      type="button"
      className={keys.cBtn}
      data-tone="red"
      data-solid={sure || undefined}
      disabled={disabled || busy}
      onClick={() => {
        if (!sure) return setSure(true)
        start(async () => {
          const r = await deleteSurveyAction(id)
          if (!r.ok) return onError(r.error)
          onDeleted(id)
        })
      }}
    >
      {sure ? 'مطمئنی؟ پاک کن' : 'پاک کردن'}
    </button>
  )
}

function Arrow({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={up ? 'M12 19V5m-6 6 6-6 6 6' : 'M12 5v14m-6-6 6 6 6-6'} />
    </svg>
  )
}

/** the guest's postcard, in the site's own paper, beside the fields */
function Card({ children }: { children: React.ReactNode }) {
  return (
    <figure className={styles.preview}>
      <figcaption>مهمان این‌طور می‌بیند</figcaption>
      <div className={styles.paper}>
        <div className={guest.card}>
          <div className={guest.cardInner}>{children}</div>
        </div>
      </div>
    </figure>
  )
}

function QuestionPreview({ q, n, count }: { q: Q; n: number; count: number }) {
  const [value, setValue] = useState<AnswerValue | undefined>(undefined)
  const pq: PublicQuestion = {
    id: `preview-${q.k}`,
    type: q.type,
    prompt: q.prompt.trim() || 'متن پرسش',
    help: q.help.trim() || undefined,
    required: q.required,
    options: isChoice(q.type) ? q.options.filter((o) => o.label.trim()).map((o, k) => ({ label: o.label, value: o.value || `o${k}` })) : [],
    min: q.min ?? undefined,
    max: q.max ?? undefined,
    minLabel: q.minLabel || undefined,
    maxLabel: q.maxLabel || undefined,
    maxLength: q.maxLength ?? undefined,
    placeholder: q.placeholder || undefined,
  }
  return (
    <Card>
      <p className={guest.qNum}>
        {faNum(n)} / {faNum(count)} {!q.required && <span>(اختیاری)</span>}
      </p>
      <h4 className={`display ${guest.prompt}`} id={`q-${pq.id}`}>
        {pq.prompt}
      </h4>
      {pq.help && <p className={guest.help}>{pq.help}</p>}
      {q.type === 'voice' ? (
        <p className={styles.voiceNote}>این‌جا ضبط‌کننده صدای مهمان می‌آید.</p>
      ) : isChoice(q.type) && !pq.options.length ? (
        <p className={styles.voiceNote}>گزینه‌ها این‌جا می‌آیند.</p>
      ) : (
        <Question q={pq} value={value} onChange={(v) => setValue(v)} surveySlug="preview" />
      )}
    </Card>
  )
}
