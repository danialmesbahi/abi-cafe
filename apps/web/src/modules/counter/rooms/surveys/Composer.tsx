'use client'

import { useEffect, useId, useMemo, useState, useTransition } from 'react'
import type { AnswerValue } from '@abi/contracts/constants'
import { tehranDate } from '@/lib/tehran'
import { askFacts } from '@/modules/surveys/askTime'
import { Answers } from '@/modules/surveys/components/Answers'
import { Water } from '@/modules/surveys/components/Sea'
import { seaTones, underwater } from '@/modules/surveys/components/water'
import type { PublicQuestion } from '@/modules/surveys/queries'
import guest from '@/modules/surveys/components/survey.module.css'
import { Icon } from '@/ui/Icon'
import { CloseKey } from '@/ui/CloseKey'
import { Button } from '@/ui/Button'
import { Field, FieldLabel, Input, Textarea } from '@/ui/Field'
import { faNum } from '@/lib/persian'
import { Dialog, useDialog } from '@/ui/Sheet'
import { useToast } from '@/ui/Toast'
import { Empty } from '@/ui/Empty'
import { Toggle } from '@/ui/Toggle'
import { MoveKeys } from '@/ui/MoveKeys'
import { Press } from '@/ui/Press'
import { Dropdown } from '@/ui/Dropdown'
import { Glyph } from '@/ui/Glyph'
import kit from '../rooms.module.css'
import { deleteSurveyAction, saveSurveyAction } from './actions'
import type { DraftQuestion, NoteSurvey, QType } from './data'
import styles from './composer.module.css'

export const TYPES: { v: QType; label: string; hint: string; glyph: string }[] = [
  { v: 'rating', label: 'امتیاز', hint: 'حباب‌هایی که بزرگ می‌شوند، از ۱ تا ۵', glyph: '★' },
  { v: 'single', label: 'یک انتخاب', hint: 'از چند گزینه یکی', glyph: '◉' },
  { v: 'multiple', label: 'چند انتخاب', hint: 'هر چند گزینه که خواست', glyph: '☑' },
  { v: 'scale', label: 'طیف', hint: 'عددی روی یک خط، مثلاً ۰ تا ۱۰', glyph: '↔' },
  { v: 'mood', label: 'حال و هوا', hint: 'شش حال، هر کدام با موج خودش', glyph: '☺' },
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
 * and each part shows beside its fields as the guest's own screen. On a phone the outline is the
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
  const toast = useToast()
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
      toast.clear()
    }
  }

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

  if (!w) return <Dialog ref={dialog.ref} className={styles.composer} aria-label="نظرسنجی" />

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
    toast.say(`پرسش ${faNum(n + 1)} برداشته شد.`, () => {
      setW((x) => (x ? { ...x, questions: [...x.questions.slice(0, n), gone, ...x.questions.slice(n)] } : x))
      setPane(gone.k)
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
    <Dialog ref={dialog.ref} className={`${kit.night} ${styles.composer}`} onCancel={dialog.onCancel} onClick={dialog.onClick} aria-labelledby={titleId} data-in-pane={inPane || undefined}>
      <header className={styles.bar}>
        <CloseKey variant="tile" onClick={requestClose} />
        <div className={styles.barText}>
          <h2 id={titleId}>{editing ? editing.title || 'نظرسنجی' : 'نظرسنجی تازه'}</h2>
          <p data-tone={missing ? 'red' : dirty ? 'gold' : undefined} aria-live="polite">
            {missing ? `${faNum(missing)} جا هنوز کامل نیست` : dirty ? 'تغییرها هنوز ذخیره نشده' : editing ? 'همه چیز ذخیره است' : 'هنوز ساخته نشده'}
          </p>
        </div>
        <Button surface="staff" onClick={save} disabled={busy || (Boolean(editing) && !dirty)}>
          {busy ? 'در حال ذخیره…' : editing ? 'ذخیره' : 'ساختن'}
        </Button>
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
            <Button surface="staff" tile autoFocus onClick={() => setAsking(null)}>
              بمون
            </Button>
            <Button surface="staff" tile variant="red" onClick={onClose}>
              بیرون برو، ذخیره نکن
            </Button>
          </div>
        </div>
      )}

      <div className={styles.body}>
        {/* ─────────── the outline */}
        <nav className={styles.outline} aria-label="بخش‌های نظرسنجی">
          <Press className={styles.part} aria-current={pane === 'about' || undefined} data-bad={(tried && problems.has('title')) || undefined} onClick={() => open('about')}>
            <Glyph>
              ✉
            </Glyph>
            <span className={styles.partText}>
              <b>شروع</b>
              <small>{w.title.trim() || 'عنوان و جمله آغاز'}</small>
            </span>
          </Press>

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
                    <Press className={styles.part} aria-current={pane === x.k || undefined} data-bad={bad || undefined} onClick={() => open(x.k)}>
                      <Glyph>
                        {TYPE[x.type].glyph}
                      </Glyph>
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
                    </Press>
                  </li>
                )
              })}
            </ol>
          ) : (
            <Empty surface="staff" line className={styles.empty} data-bad={(tried && problems.has('questions')) || undefined}>
              هنوز پرسشی نیست.
            </Empty>
          )}
          {w.questions.length < 20 && (
            <Press className={styles.addKey} aria-current={pane === 'add' || undefined} onClick={() => open('add')}>
              <span aria-hidden="true">+</span> پرسش تازه
            </Press>
          )}

          <p className={styles.groupName}>پایان</p>
          <Press className={styles.part} aria-current={pane === 'end' || undefined} onClick={() => open('end')}>
            <Glyph>
              ✓
            </Glyph>
            <span className={styles.partText}>
              <b>پیام پایان و قاعده‌ها</b>
              <small>
                {w.closesAt ? `تا ${dayOf(w.closesAt)}` : 'بی‌تاریخ بستن'}
                {w.oncePerVisitor && ' • هر نفر یک بار'}
              </small>
            </span>
          </Press>
        </nav>

        {/* ─────────── the part in hand */}
        <section className={styles.pane} aria-label="ویرایش">
          <Button surface="staff" tile className={styles.back} onClick={() => setInPane(false)}>
            <Icon name="chevronRight" size={18} stroke={2.4} />
            همه بخش‌ها
          </Button>

          {pane === 'about' && (
            <div className={styles.split}>
              <div className={styles.fields}>
                <h3 className={styles.paneTitle}>شروع نظرسنجی</h3>
                {answers > 0 && <p className={styles.warn}>این نظرسنجی {faNum(answers)} پاسخ دارد. پرسش‌هایی که جواب دارند را برندار و معنی‌شان را عوض نکن؛ جواب‌هایشان گم می‌شوند.</p>}
                <Field surface="staff" label="عنوان" count={[w.title.length, 120]} error={tried ? problems.get('title') : undefined}>
                  {(p) => <Input {...p} surface="staff" value={w.title} maxLength={120} onChange={(e) => set({ title: e.target.value })} placeholder="مثلاً: یک دقیقه با آبی" />}
                </Field>
                <Field surface="staff" label="جمله آغاز" hint="اختیاری؛ زیر عنوان، پیش از دکمه «شروع»." count={[w.intro.length, 600]}>
                  {(p) => <Textarea {...p} surface="staff" rows={3} value={w.intro} maxLength={600} onChange={(e) => set({ intro: e.target.value })} placeholder="مثلاً: چند پرسش کوتاه درباره امروزت در آبی." />}
                </Field>
              </div>
              <GuestPreview>
                <h4 className={`display ${guest.prompt}`}>{w.title.trim() || 'عنوان نظرسنجی'}</h4>
                {w.intro.trim() && <p className={guest.help}>{w.intro}</p>}
                <Button as="span" size="big" aria-hidden="true">
                  شروع
                </Button>
                <p className={guest.facts}>{askFacts(w.questions)}</p>
              </GuestPreview>
            </div>
          )}

          {pane === 'add' && (
            <div className={styles.fields}>
              <h3 className={styles.paneTitle}>پرسش تازه از چه نوعی؟</h3>
              {tried && problems.has('questions') && <p className={styles.err}>{problems.get('questions')}</p>}
              {w.questions.length < 20 ? (
                <div className={styles.types}>
                  {TYPES.map((t) => (
                    <Press key={t.v} className={styles.type} onClick={() => add(t.v)}>
                      <Glyph className={styles.typeGlyph}>
                        {t.glyph}
                      </Glyph>
                      <span>
                        <b>{t.label}</b>
                        <small>{t.hint}</small>
                      </span>
                    </Press>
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
                  <MoveKeys name={`پرسش ${faNum(qIndex + 1)}`} first={qIndex === 0} last={qIndex === w.questions.length - 1} onMove={(d) => move(q.k, d)}>
                    <Button surface="staff" tile round variant="danger" onClick={() => (answeredOf(q) > 0 && asking !== 'delete' ? setAsking('delete') : remove(q.k))} aria-label="برداشتن پرسش">
                      <Icon name="trash" size={18} stroke={2.2} />
                    </Button>
                  </MoveKeys>
                </div>
                {asking === 'delete' && (
                  <div className={styles.ask} role="alert">
                    <p>
                      <b>این پرسش {faNum(answeredOf(q))} جواب دارد.</b> با برداشتنش جواب‌هایش در نتیجه‌ها دیده نمی‌شوند.
                    </p>
                    <div>
                      <Button surface="staff" tile onClick={() => setAsking(null)}>
                        بمون
                      </Button>
                      <Button surface="staff" tile variant="red" onClick={() => remove(q.k)}>
                        بردار
                      </Button>
                    </div>
                  </div>
                )}

                <Field surface="staff">
                  <FieldLabel surface="staff">نوع</FieldLabel>
                  {q.id ? (
                    <p className={styles.fixed}>
                      <Glyph>
                        {TYPE[q.type].glyph}
                      </Glyph>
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
                </Field>
                <Field surface="staff" label="متن پرسش" count={[q.prompt.length, 200]} error={tried && !q.prompt.trim() ? problems.get(q.k) : undefined} id={`prompt-${q.k}`}>
                  {(p) => <Input {...p} surface="staff" value={q.prompt} maxLength={200} onChange={(e) => setQ(q.k, { prompt: e.target.value })} placeholder="مثلاً: قهوه امروز چطور بود؟" />}
                </Field>
                <Field surface="staff" label="راهنمای کوتاه" hint="اختیاری؛ یک خط کم‌رنگ زیر پرسش." count={[q.help.length, 200]}>
                  {(p) => <Input {...p} surface="staff" value={q.help} maxLength={200} onChange={(e) => setQ(q.k, { help: e.target.value })} />}
                </Field>

                {isChoice(q.type) && <Options q={q} error={tried && q.prompt.trim() ? problems.get(q.k) : undefined} onChange={(options) => setQ(q.k, { options })} answered={answeredOf(q) > 0} />}
                {q.type === 'rating' && (
                  <Field surface="staff">
                    <FieldLabel surface="staff">چند حباب</FieldLabel>
                    <Dropdown label="چند حباب" value={String(q.max ?? 5)} options={[3, 4, 5, 7, 10].map((v) => ({ k: String(v), label: `از ۱ تا ${faNum(v)}` }))} onChange={(v) => setQ(q.k, { max: Number(v) })} />
                  </Field>
                )}
                {q.type === 'scale' && (
                  <>
                    <div className={styles.pair}>
                      <Field surface="staff">
                        <FieldLabel surface="staff">از</FieldLabel>
                        <Dropdown label="شروع طیف" value={String(q.min ?? 0)} options={[0, 1].map((v) => ({ k: String(v), label: faNum(v) }))} onChange={(v) => setQ(q.k, { min: Number(v) })} />
                      </Field>
                      <Field surface="staff">
                        <FieldLabel surface="staff">تا</FieldLabel>
                        <Dropdown label="پایان طیف" value={String(q.max ?? 10)} options={[5, 7, 10].map((v) => ({ k: String(v), label: faNum(v) }))} onChange={(v) => setQ(q.k, { max: Number(v) })} />
                      </Field>
                    </div>
                    <div className={styles.pair}>
                      <Field surface="staff" label="کنار عدد کوچک" hint="مثلاً «اصلاً»" count={[q.minLabel.length, 40]}>
                        {(p) => <Input {...p} surface="staff" value={q.minLabel} maxLength={40} onChange={(e) => setQ(q.k, { minLabel: e.target.value })} />}
                      </Field>
                      <Field surface="staff" label="کنار عدد بزرگ" hint="مثلاً «حتماً»" count={[q.maxLabel.length, 40]}>
                        {(p) => <Input {...p} surface="staff" value={q.maxLabel} maxLength={40} onChange={(e) => setQ(q.k, { maxLabel: e.target.value })} />}
                      </Field>
                    </div>
                  </>
                )}
                {q.type === 'text' && (
                  <div className={styles.pair}>
                    <Field surface="staff" label="متن کم‌رنگ داخل کادر" hint="اختیاری" count={[q.placeholder.length, 80]}>
                      {(p) => <Input {...p} surface="staff" value={q.placeholder} maxLength={80} onChange={(e) => setQ(q.k, { placeholder: e.target.value })} />}
                    </Field>
                    <Field surface="staff">
                      <FieldLabel surface="staff">بلندی جواب</FieldLabel>
                      <Dropdown label="بلندی جواب" value={String(q.maxLength ?? 600)} options={[200, 600, 1000, 2000].map((v) => ({ k: String(v), label: `تا ${faNum(v)} حرف` }))} onChange={(v) => setQ(q.k, { maxLength: Number(v) })} />
                    </Field>
                  </div>
                )}
                {q.type === 'mood' && <p className={styles.hint}>شش حال آبی خودشان می‌آیند؛ چیزی برای نوشتن ندارد.</p>}
                {q.type === 'voice' && <p className={styles.hint}>مهمان با ضبط‌کننده آبی جواب می‌دهد؛ صداها در اتاق «صداها» شنیده می‌شوند.</p>}

                <Toggle tone="paper" on={q.required} onChange={() => setQ(q.k, { required: !q.required })} label="جواب این پرسش لازم است" hint={q.required ? 'بدون جواب نمی‌شود رفت جلو.' : 'مهمان می‌تواند «رد شدن» را بزند.'} />

                <div className={styles.step}>
                  <Button surface="staff" tile disabled={qIndex === 0} onClick={() => open(w.questions[qIndex - 1]!.k)}>
                    پرسش قبلی
                  </Button>
                  {qIndex < w.questions.length - 1 ? (
                    <Button surface="staff" tile onClick={() => open(w.questions[qIndex + 1]!.k)}>
                      پرسش بعدی
                    </Button>
                  ) : (
                    w.questions.length < 20 && (
                      <Button surface="staff" tile onClick={() => open('add')}>
                        + پرسش تازه
                      </Button>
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
                <Field surface="staff" label="پیام پایان" hint="بعد از «بفرست» دیده می‌شود." count={[w.outro.length, 600]}>
                  {(p) => <Textarea {...p} surface="staff" rows={3} value={w.outro} maxLength={600} onChange={(e) => set({ outro: e.target.value })} />}
                </Field>
                <Field surface="staff">
                  <FieldLabel surface="staff">بسته شدن خودکار</FieldLabel>
                  <Dropdown
                    label="بسته شدن خودکار"
                    value={w.closesAt ? 'kept' : ''}
                    options={w.closesAt ? [{ k: 'kept', label: `تا ${dayOf(w.closesAt)}` }, ...CLOSES] : CLOSES}
                    onChange={(k) => k !== 'kept' && set({ closesAt: k === '' ? null : endOfDay(Number(k)) })}
                  />
                </Field>
                <Toggle tone="paper" on={w.oncePerVisitor} onChange={() => set({ oncePerVisitor: !w.oncePerVisitor })} label="هر نفر یک بار" hint="از هر کارت آبی فقط یک پاسخ گرفته می‌شود." />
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
              <GuestPreview>
                <h4 className={`display ${guest.prompt}`}>رسید. ممنون!</h4>
                <p className={guest.help}>{w.outro.trim() || 'نظرت به دست ما رسید.'}</p>
              </GuestPreview>
            </div>
          )}
        </section>
      </div>

      {toast.view}
    </Dialog>
  )
}

/* ------------------------------------------------------------------ small parts */

/** a labelled field with its count, a quiet hint, and what is wrong with it said right under it */

function Options({ q, error, answered, onChange }: { q: Q; error?: string; answered: boolean; onChange: (o: DraftQuestion['options']) => void }) {
  const focus = (n: number) => requestAnimationFrame(() => document.getElementById(`opt-${q.k}-${n}`)?.focus())
  return (
    <Field surface="staff" data-bad={error ? '' : undefined}>
      <span className={styles.fieldHead}>
        <FieldLabel surface="staff">گزینه‌ها</FieldLabel>
        <small className={styles.count}>{faNum(q.options.length)} از ۱۲</small>
      </span>
      <ol className={styles.opts}>
        {q.options.map((o, n) => (
          <li key={n}>
            <span className={styles.optMark} data-type={q.type} aria-hidden="true" />
            <Input
              id={`opt-${q.k}-${n}`}
              surface="staff"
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
            <CloseKey variant="bare" small label={`برداشتن گزینه ${n + 1}`} className={styles.optOut} disabled={q.options.length <= 2} onClick={() => onChange(q.options.filter((_, j) => j !== n))} />
          </li>
        ))}
      </ol>
      {q.options.length < 12 && (
        <Button surface="staff" tile variant="dashed" className={styles.addOpt}
          onClick={() => {
            onChange([...q.options, { value: '', label: '' }])
            focus(q.options.length)
          }}
        >
          + گزینه
        </Button>
      )}
      <small className={error ? styles.err : styles.hint}>{error ?? (answered ? 'گزینه‌ای که جواب گرفته را برندار؛ متنش را فقط درست کن.' : 'دکمه Enter گزینه بعدی را باز می‌کند.')}</small>
    </Field>
  )
}

function DeleteSurvey({ id, disabled, onDeleted, onError }: { id: number; disabled: boolean; onDeleted: (id: number) => void; onError: (t: string) => void }) {
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  return (
    <Button surface="staff" tile variant="red"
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
    </Button>
  )
}


/** the part in hand as a guest meets it: a patch of the survey's own sea, beside the fields */
function GuestPreview({ children }: { children: React.ReactNode }) {
  return (
    <figure className={styles.preview}>
      <figcaption>مهمان این‌طور می‌بیند</figcaption>
      <div className={`${seaTones} ${underwater} ${styles.sea}`}>
        <Water still />
        {children}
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
    <GuestPreview>
      <p className={guest.facts}>
        پرسش {faNum(n)} از {faNum(count)}
      </p>
      <h4 className={`display ${guest.prompt}`} id={`q-${pq.id}`}>
        {pq.prompt}
      </h4>
      {(pq.help || !q.required) && <p className={guest.help}>{[pq.help, !q.required && !pq.help?.includes('اختیاری') ? 'اختیاری است.' : null].filter(Boolean).join(' ')}</p>}
      {q.type === 'voice' ? (
        <p className={styles.voiceNote}>این‌جا ضبط‌کننده صدای مهمان می‌آید.</p>
      ) : isChoice(q.type) && !pq.options.length ? (
        <p className={styles.voiceNote}>گزینه‌ها این‌جا می‌آیند.</p>
      ) : (
        <div className={guest.answers}>
          <Answers q={pq} value={value} onChange={(v) => setValue(v)} surveySlug="preview" />
        </div>
      )}
    </GuestPreview>
  )
}
