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

function blockingIntervals(spans: Span[], day: string) {
  return [...new Set(spans.map(span => {
    const startDay = span.start.slice(0, 10)
    return (startDay === day ? '' : dateLabel(startDay) + ' • ') + spanLabel(span)
  }))].join('، ')
}

export function SeriesDesk({ source, people, close, saved }: Props) {
  const [scope, setScope] = useState<SeriesScope>('person')
  const [operation, setOperation] = useState<SeriesChange['operation']>('move')
  const [start, setStart] = useState('')
  const [preview, setPreview] = useState<SeriesPreview | null>(null)
  const [selected, setSelected] = useState<Set<number>>(() => new Set())
  const [needsReview, setNeedsReview] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const locked = useRef(false)
  const previewedScope = useRef(false)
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
  const chosen = preview?.rows.filter(row => selected.has(row.ref.id)) ?? []
  const blocked = !needsReview && chosen.some(row => row.issue)
  const checking = !preview || needsReview
  const canSubmit = !busy && (preview ? chosen.length > 0 && !blocked : operation === 'stop' || !!start)
  const submitText = preview
    ? needsReview ? 'بررسی انتخاب‌ها' : operation === 'stop' ? 'تأیید لغو نوبت‌ها' : 'تأیید جابه‌جایی نوبت‌ها'
    : 'بررسی نوبت‌ها'
  useEffect(() => {
    if (preview) previewHeading.current?.focus()
  }, [preview])

  function select(ids: number[], checked: boolean) {
    setSelected(previous => {
      const next = new Set(previous)
      for (const id of ids) {
        if (checked) next.add(id)
        else next.delete(id)
      }
      return next
    })
    if (operation === 'move') setNeedsReview(true)
  }

  function showPreview(next: SeriesPreview, preserve: boolean) {
    previewedScope.current = true
    setPreview(next)
    setSelected(previous => new Set(next.rows.map(row => row.ref.id).filter(id => !preserve || previous.has(id))))
  }

  function changeScope(next: SeriesScope) {
    if (next === scope) return
    previewedScope.current = false
    setSelected(new Set())
    setScope(next)
    setError('')
  }

  async function submit() {
    if (!canSubmit || locked.current) return
    locked.current = true
    setBusy(true)
    setError('')
    try {
      if (checking) {
        const preserve = previewedScope.current
        const result = await previewSeriesChangeAction(command, preserve ? [...selected] : undefined)
        if (!result.ok) { setError(result.error); return }
        showPreview(result.preview, preserve)
        setNeedsReview(false)
        return
      }
      const result = await applySeriesChangeAction(command, chosen.map(row => row.ref), 'selected')
      if (!result.ok) { setError(result.error); return }
      if (result.result.kind === 'changed') {
        showPreview(result.result.preview, true)
        setNeedsReview(true)
        setError('برنامه از زمان بررسی تغییر کرده است. انتخاب‌ها را دوباره بررسی کن.')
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
          data-tone={!checking && operation === 'stop' ? 'red' : 'cream'} disabled={!canSubmit}>
          {busy ? checking ? 'در حال بررسی…' : 'در حال ثبت…' : submitText}
        </button>
        {preview && <button className={c.cBtn} type="button" disabled={busy} onClick={() => {
          setPreview(null)
          setNeedsReview(false)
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
          <button type="button" aria-pressed={scope === 'person'} onClick={() => changeScope('person')}>فقط این همکار</button>
          <button type="button" aria-pressed={scope === 'team'} onClick={() => changeScope('team')}>همه همکاران این برنامه</button>
        </div>
        <div className={f.segmented} role="group" aria-label="نوع تغییر برنامه">
          <button type="button" aria-pressed={operation === 'move'} onClick={() => setOperation('move')}>جابه‌جایی ساعت</button>
          <button type="button" aria-pressed={operation === 'stop'} onClick={() => setOperation('stop')}>لغو نوبت‌های آینده</button>
        </div>
        {operation === 'move' ? <div className={s.time}>
          <ClockField label="ساعت شروع جدید" value={start} onChange={setStart}
            placeholder={toFaDigits(source.segments[0].start.slice(11))} />
          <p className={f.muted}>مدت شیفت و فاصله بین پاره‌ها حفظ می‌شود.</p>
        </div> : <p className={f.muted}>نوبت‌های انتخاب‌شده پس از تأیید از تقویم برداشته می‌شوند.</p>}
      </fieldset> : <section className={f.stack} aria-labelledby={form + '-preview'}>
        <div className={f.previewHead}>
          <h3 id={form + '-preview'} ref={previewHeading} tabIndex={-1}>پیش‌نمایش نوبت‌ها</h3>
          <p role="status">{preview.rows.length === 0 ? 'نوبت آینده‌ای برای این تغییر پیدا نشد.'
            : toFaDigits(chosen.length) + ' از ' + toFaDigits(preview.rows.length) + ' نوبت برای ' +
              (operation === 'move' ? 'جابه‌جایی' : 'لغو') + ' انتخاب شده است.'}</p>
          {needsReview && chosen.length > 0 && <p>انتخاب‌ها را دوباره بررسی کن تا تأیید تغییر فعال شود.</p>}
          {!chosen.length && preview.rows.length > 0 && <p>یک یا چند نوبت انتخاب کن.</p>}
          {blocked && <p className={f.error}>انتخاب نوبت‌های دارای تداخل را تغییر بده یا ساعت تازه‌ای وارد کن.</p>}
          {(preview.overrides > 0 || preview.started > 0) && <p>
            {[preview.overrides > 0 ? toFaDigits(preview.overrides) + ' نوبتِ جداگانه ویرایش‌شده' : '',
              preview.started > 0 ? toFaDigits(preview.started) + ' نوبتِ شروع‌شده' : ''].filter(Boolean).join(' و ')} بدون تغییر می‌مانند.
          </p>}
        </div>
        {preview.rows.length > 1 && <label className={s.choice}>
          <input type="checkbox" checked={chosen.length === preview.rows.length} disabled={busy} ref={element => {
            if (element) element.indeterminate = chosen.length > 0 && chosen.length < preview.rows.length
          }} onChange={event => select(preview.rows.map(row => row.ref.id), event.target.checked)} />
          همه نوبت‌ها
        </label>}
        {preview.rows.length > 0 && <ul className={s.rows} role="list">
          {preview.rows.map(({ ref, current, next, issue, blockedBy }) => {
            const day = current[0].start.slice(0, 10)
            const checked = selected.has(ref.id)
            const conflict = checked && !needsReview ? issue : undefined
            const warningId = form + '-issue-' + ref.id
            return <li className={s.row} key={ref.id} data-series-day={day} data-series-id={ref.id} data-issue={!!conflict}>
              <label className={s.choice}>
                <input type="checkbox" disabled={busy} checked={checked} aria-describedby={conflict ? warningId : undefined}
                  onChange={event => select([ref.id], event.target.checked)} />
                <strong>{dateLabel(day)} • <bdi>{memberName(ref.personId)}</bdi></strong>
              </label>
              <p className={f.muted}>{operation === 'move' && 'ساعت فعلی • '}{intervals(current)}</p>
              {next && checked && <p>ساعت جدید • {intervals(next)}</p>}
              {conflict && <div id={warningId} className={s.issue}>
                <p>{issues[conflict]}</p>
                {!!blockedBy?.length && <p>بازه دارای تداخل • {blockingIntervals(blockedBy, day)}</p>}
              </div>}
            </li>
          })}
        </ul>}
      </section>}
    </form>
  </ShiftSheet>
}
