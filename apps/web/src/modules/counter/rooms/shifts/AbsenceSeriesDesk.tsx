'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { Absence, Span } from '@/modules/shifts/contract'
import { SHIFT_REASON_MAX } from '@/modules/shifts/contract'
import type { AbsenceSeriesChange, AbsenceSeriesCommand, AbsenceSeriesPreview, AbsenceSeriesResult } from '@/modules/shifts/absenceSeriesContract'
import { moveDay, validMinute } from '@/modules/shifts/time'
import { Icon } from '@/ui/Icon'
import { Textarea } from '@/ui/Field'
import c from '../../components/counter.module.css'
import { ClockField } from './ClockField'
import { ShiftSheet } from './ShiftSheet'
import { absencePeriod, dateLabel, isAllDaySpan } from './timelineLogic'
import { openDatePicker, WeekDatePicker } from './WeekDatePicker'
import f from './scheduleForms.module.css'
import s from './absenceSeries.module.css'

type Props = {
  source: Absence
  today: string
  close: () => void
  preview: (command: AbsenceSeriesCommand) => Promise<{ ok: true; data: AbsenceSeriesPreview } | { ok: false; error: string }>
  save: (command: AbsenceSeriesCommand, expected: AbsenceSeriesPreview) => Promise<{ ok: true; result: AbsenceSeriesResult } | { ok: false; error: string }>
  onSaved: (operation: AbsenceSeriesChange['operation'], count: number, undo: string) => void
}

export function AbsenceSeriesDesk({ source, today, close, preview, save, onSaved }: Props) {
  const anchor = source.start.slice(0, 10)
  const originalEnd = source.end.slice(0, 10)
  const whole = isAllDaySpan(source)
  const [operation, setOperation] = useState<AbsenceSeriesChange['operation']>('move')
  const [reason, setReason] = useState(source.reason)
  const [last, setLast] = useState(() => whole ? moveDay(originalEnd, -1) : originalEnd)
  const [clocks, setClocks] = useState({ start: source.start.slice(11), end: source.end.slice(11) })
  const [picker, setPicker] = useState(false)
  const [data, setData] = useState<AbsenceSeriesPreview | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const lock = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const focusSettings = useRef(false)
  const form = useId()
  const span: Span = { start: anchor + 'T' + clocks.start, end: whole ? moveDay(last, 1) + 'T00:00' : last + 'T' + clocks.end }
  const command: AbsenceSeriesCommand = {
    source: { id: source.id, revision: source.revision },
    change: operation === 'stop' ? { operation } : { operation, span, reason: reason.trim() },
  }
  const timingIssue = whole && last < anchor ? 'روز پایان را در همان روز آغاز یا بعد از آن انتخاب کن.'
    : span.start >= span.end ? 'پایان باید بعد از آغاز باشد.' : ''
  const changed = span.start !== source.start || span.end !== source.end || reason.trim() !== source.reason.trim()
  const canMove = changed && validMinute(span.start) && validMinute(span.end) && !timingIssue && !!reason.trim()
  const blocked = data?.rows.some(row => row.issue)
  const canSubmit = !busy && (data ? data.rows.length > 0 && !blocked : operation === 'stop' || canMove)
  const buttonLabel = data ? operation === 'stop' ? 'تأیید توقف تکرار' : 'تأیید تغییر نوبت‌ها' : 'بررسی نوبت‌ها'

  useEffect(() => {
    if (data || focusSettings.current) heading.current?.focus()
    focusSettings.current = false
  }, [data])

  function choose(change: AbsenceSeriesChange['operation']) {
    setOperation(change)
    setError('')
  }

  async function submit() {
    if (!canSubmit || lock.current) return
    lock.current = true
    setBusy(true)
    setError('')
    try {
      if (!data) {
        const response = await preview(command)
        if (!response.ok) return setError(response.error)
        setData(response.data)
      } else {
        const response = await save(command, data)
        if (!response.ok) return setError(response.error)
        if (response.result.kind === 'saved') {
          onSaved(operation, response.result.count, response.result.undo)
          return
        }
        setData(response.result.data)
        setError('برنامه تغییر کرده است. پیش‌نمایش تازه را بررسی کن.')
      }
    } catch {
      setError('پاسخ نرسید. پیش از تلاش دوباره، برنامه را بررسی کن.')
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return <>
    <ShiftSheet open tone="night" title="مدیریت تکرار عدم حضور" onClose={() => { if (!lock.current) close() }}
      footer={<div className={f.stepActions}>
        {error && <p className={f.error} role="alert">{error}</p>}
        <div className={f.footer}>
          <button type="submit" form={form} className={c.cBtn} data-solid data-tone={operation === 'stop' && data ? 'red' : 'cream'}
            disabled={!canSubmit}>{busy ? data ? 'در حال ثبت…' : 'در حال بررسی…' : buttonLabel}</button>
          <button type="button" className={c.cBtn} disabled={busy} onClick={() => {
            if (!data) close()
            else { focusSettings.current = true; setData(null); setError('') }
          }}>{data ? 'بازگشت به تنظیم‌ها' : 'انصراف'}</button>
        </div>
      </div>}>
      <form id={form} className={f.stack} aria-busy={busy} onSubmit={event => { event.preventDefault(); void submit() }}>
        <section className={f.summary} aria-label="محدوده تغییر">
          <strong>نوبت‌های آینده از {dateLabel(anchor)} به بعد</strong>
          <span>نوبت‌های گذشته، ویرایش‌های تکی و تصمیم‌های مدیر حفظ می‌شوند.</span>
        </section>
        {!data ? <fieldset className={f.step} disabled={busy}>
          <h3 ref={heading} tabIndex={-1}>تغییر نوبت‌های آینده</h3>
          <div className={f.segmented} role="group" aria-label="نوع تغییر تکرار">
            <button type="button" aria-pressed={operation === 'move'} onClick={() => choose('move')}>تغییر زمان یا دلیل</button>
            <button type="button" aria-pressed={operation === 'stop'} onClick={() => choose('stop')}>توقف تکرار</button>
          </div>
          {operation === 'stop' ? <p className={f.muted}>پس از تأیید، نوبت‌های مشخص‌شده از تقویم برداشته می‌شوند.</p> : <>
            {source.series?.exception && <p className={s.note}>این نوبت جداگانه تغییر کرده و به همین شکل می‌ماند. بازه و دلیل زیر برای نوبت‌های عادی آینده است.</p>}
            {whole ? <p className={f.muted}>آغاز نوبت‌های تمام‌روز از ابتدای روز است.</p> : <div className={f.columns}>
              <ClockField label="ساعت آغاز جدید" value={clocks.start} onChange={start => { setClocks(value => ({ ...value, start })); setError('') }} />
              <ClockField label="ساعت پایان جدید" value={clocks.end} onChange={end => { setClocks(value => ({ ...value, end })); setError('') }} />
            </div>}
            <div className={f.field}>روز پایان بازه مبنا
              <button type="button" className={c.cBtn} aria-label="انتخاب روز پایان جدید" aria-haspopup="dialog" aria-expanded={picker}
                aria-describedby={form + '-end'} data-selected-date={last} onClick={openDatePicker(() => setPicker(true))}>
                <time id={form + '-end'} dateTime={last}>{dateLabel(last)}</time> <Icon name="chevronDown" size={18} stroke={2.2} />
              </button>
            </div>
            <p className={f.muted}>{timingIssue || (whole ? 'روز پایان هم کامل در بازه حساب می‌شود.'
              : 'برای بازه شبانه، روز پایان را بعد از روز آغاز انتخاب کن.')}</p>
            <label className={f.field}>دلیل جدید عدم حضور
              <Textarea bare rows={2} maxLength={SHIFT_REASON_MAX} required value={reason}
                onChange={event => { setReason(event.target.value); setError('') }} />
            </label>
            {!changed && <p className={f.muted}>برای تغییر نوبت‌ها، بازه یا دلیل تازه را وارد کن.</p>}
          </>}
        </fieldset> : <section className={f.stack} aria-label="پیش‌نمایش نوبت‌ها">
          <div className={f.previewHead}>
            <h3 ref={heading} tabIndex={-1}>پیش‌نمایش نوبت‌ها</h3>
            <p role="status">{data.rows.length ? toFaDigits(data.rows.length) + (operation === 'stop' ? ' نوبت برای برداشتن' : ' نوبت برای تغییر')
              : 'نوبت آینده‌ای برای این تغییر پیدا نشد.'}</p>
            {blocked && <p className={f.error}>بازه‌های مشخص‌شده را بررسی کن و زمان دیگری انتخاب کن.</p>}
          </div>
          <ul className={s.rows} role="list">{data.rows.map(row => <li key={row.ref.id} className={s.row} data-warning={!!row.issue || row.hasShift}>
            <strong>{operation === 'move' && 'بازه فعلی • '}{absencePeriod(row.current)}</strong>
            {row.next && <p>بازه جدید • {absencePeriod(row.next)}</p>}
            {row.issue && <span>{row.issue === 'absence' ? 'تداخل با عدم حضور دیگر' : 'زمان شروع بازه جدید گذشته است'}</span>}
            {row.hasShift && <span>هم‌زمان با شیفت</span>}
          </li>)}</ul>
        </section>}
      </form>
    </ShiftSheet>
    <ShiftSheet compact open={picker} title="انتخاب روز پایان جدید" tone="night" onClose={() => setPicker(false)}>
      {picker && <WeekDatePicker day={last} today={today} onPick={day => { setLast(day); setPicker(false); setError('') }} />}
    </ShiftSheet>
  </>
}
