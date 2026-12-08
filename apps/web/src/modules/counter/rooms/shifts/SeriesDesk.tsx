import { useEffect, useId, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { SeriesChange, SeriesCommand, SeriesPreview, SeriesScope, SeriesUndo, Shift, Span } from '@/modules/shifts/contract'
import c from '../../components/counter.module.css'
import { applySeriesChangeAction, previewSeriesChangeAction } from './actions'
import { ClockField } from './ClockField'
import { ShiftSheet } from './ShiftSheet'
import { dateLabel, spanLabel } from './timelineLogic'
import f from './scheduleForms.module.css'
import s from './seriesDesk.module.css'

type Props = {
  source: Shift
  people: { id: number; name: string }[]
  close: () => void
  saved: (operation: SeriesChange['operation'], count: number, undo: SeriesUndo) => void
}

const issues = {
  shift: 'تداخل با شیفت دیگر',
  absence: 'تداخل با عدم حضور',
  started: 'ساعت پیشنهادی گذشته است',
}

function intervals(spans: Span[]) {
  return spans.map(spanLabel).join('، ')
}

export function SeriesDesk({ source, people, close, saved }: Props) {
  const [scope, setScope] = useState<SeriesScope>('person')
  const [operation, setOperation] = useState<SeriesChange['operation']>('move')
  const [start, setStart] = useState('')
  const [preview, setPreview] = useState<SeriesPreview | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const locked = useRef(false)
  const previewHeading = useRef<HTMLHeadingElement>(null)
  const form = useId()
  const memberName = (id: number) => people.find(person => person.id === id)?.name ?? 'همکار'
  const anchorDay = source.segments[0].start.slice(0, 10)
  const member = memberName(source.personId)
  const command: SeriesCommand = {
    source: { id: source.id, revision: source.revision },
    scope,
    change: operation === 'move' ? { operation, start } : { operation },
  }
  const blocked = preview?.rows.some(row => row.issue) ?? false
  const canSubmit = !busy && (preview ? preview.rows.length > 0 && !blocked : operation === 'stop' || !!start)
  const submitText = preview
    ? operation === 'stop' ? 'تأیید لغو نوبت‌ها' : 'تأیید جابه‌جایی نوبت‌ها'
    : 'بررسی نوبت‌ها'
  useEffect(() => {
    if (preview) previewHeading.current?.focus({ preventScroll: true })
  }, [preview])

  async function submit() {
    if (!canSubmit || locked.current) return
    locked.current = true
    setBusy(true)
    setError('')
    try {
      if (!preview) {
        const result = await previewSeriesChangeAction(command)
        if (!result.ok) { setError(result.error); return }
        setPreview(result.preview)
        return
      }
      const result = await applySeriesChangeAction(command, preview.rows.map(row => row.ref))
      if (!result.ok) { setError(result.error); return }
      if (result.result.kind === 'changed') {
        setPreview(result.result.preview)
        setError('برنامه از زمان بررسی تغییر کرده است. نوبت‌های تازه را دوباره بررسی کن.')
        return
      }
      saved(operation, result.result.count, result.result.undo)
    } catch {
      setError('پاسخ نرسید. تقویم را دوباره باز کن و وضعیت نوبت‌ها را بررسی کن.')
    } finally {
      locked.current = false
      setBusy(false)
    }
  }

  return <ShiftSheet open title="مدیریت شیفت‌های تکراری" tone="night"
    onClose={() => { if (!locked.current) close() }}
    footer={<div className={f.stepActions}>
      {error && <p role="alert" className={f.error}>{error}</p>}
      <div className={f.footer}>
        <button className={c.cBtn} type="submit" form={form} data-solid
          data-tone={preview && operation === 'stop' ? 'red' : 'cream'} disabled={!canSubmit}>
          {busy ? preview ? 'در حال ثبت…' : 'در حال بررسی…' : submitText}
        </button>
        {preview && <button className={c.cBtn} type="button" disabled={busy} onClick={() => {
          setPreview(null)
          setError('')
        }}>بازگشت به تنظیم‌ها</button>}
        <button className={c.cBtn} type="button" disabled={busy} onClick={close}>انصراف</button>
      </div>
    </div>}>
    <form id={form} className={f.stack} aria-busy={busy} onSubmit={e => { e.preventDefault(); void submit() }}>
      <section className={f.summary} aria-label="محدوده تغییر">
        <strong>{scope === 'person' ? <bdi>{member}</bdi> : 'همه همکاران این برنامه'}</strong>
        <span>نوبت‌های آینده از {dateLabel(anchorDay)} به بعد</span>
      </section>
      {!preview ? <fieldset disabled={busy} className={f.step}>
        <div className={f.segmented} role="group" aria-label="همکاران مشمول تغییر">
          <button type="button" aria-pressed={scope === 'person'} onClick={() => setScope('person')}>فقط این همکار</button>
          <button type="button" aria-pressed={scope === 'team'} onClick={() => setScope('team')}>همه همکاران این برنامه</button>
        </div>
        <div className={f.segmented} role="group" aria-label="نوع تغییر برنامه">
          <button type="button" aria-pressed={operation === 'move'} onClick={() => setOperation('move')}>جابه‌جایی ساعت</button>
          <button type="button" aria-pressed={operation === 'stop'} onClick={() => setOperation('stop')}>لغو نوبت‌های آینده</button>
        </div>
        {operation === 'move' ? <div className={s.time}>
          <ClockField label="ساعت شروع جدید" value={start} onChange={setStart}
            placeholder={toFaDigits(source.segments[0].start.slice(11))} />
          <p className={f.muted}>مدت شیفت و فاصله بین پاره‌ها حفظ می‌شود.</p>
        </div> : <p className={f.muted}>نوبت‌های آینده این برنامه پس از تأیید از تقویم برداشته می‌شوند.</p>}
      </fieldset> : <section className={f.stack} aria-labelledby={form + '-preview'}>
        <div className={f.previewHead}>
          <h3 id={form + '-preview'} ref={previewHeading} tabIndex={-1}>پیش‌نمایش نوبت‌ها</h3>
          {preview.rows.length === 0
            ? <p>نوبت آینده‌ای برای این تغییر پیدا نشد.</p>
            : <p>{toFaDigits(preview.rows.length)} نوبت برای {operation === 'move' ? 'جابه‌جایی' : 'لغو'}</p>}
          {blocked && <p className={f.error}>بازه‌های مشخص‌شده را بررسی کن یا ساعت دیگری انتخاب کن.</p>}
          {(preview.overrides > 0 || preview.started > 0) && <p>
            {[preview.overrides > 0 ? toFaDigits(preview.overrides) + ' نوبتِ جداگانه ویرایش‌شده' : '',
              preview.started > 0 ? toFaDigits(preview.started) + ' نوبتِ شروع‌شده' : ''].filter(Boolean).join(' و ')} بدون تغییر می‌مانند.
          </p>}
        </div>
        {preview.rows.length > 0 && <ul className={s.rows}>
          {preview.rows.map(({ ref, current, next, issue }) => <li className={s.row} key={ref.id} data-issue={!!issue}>
            <strong>{dateLabel(current[0].start.slice(0, 10))} • <bdi>{memberName(ref.personId)}</bdi></strong>
            <p className={f.muted}>{operation === 'move' && 'ساعت فعلی • '}{intervals(current)}</p>
            {next && <p>ساعت جدید • {intervals(next)}</p>}
            {issue && <p className={s.issue}>{issues[issue]}</p>}
          </li>)}
        </ul>}
      </section>}
    </form>
  </ShiftSheet>
}
