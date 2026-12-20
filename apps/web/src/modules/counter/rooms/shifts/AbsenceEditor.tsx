'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { Absence, Span } from '@/modules/shifts/contract'
import { SHIFT_REASON_MAX } from '@/modules/shifts/contract'
import { moveDay, tehranMinute, validMinute } from '@/modules/shifts/time'
import { Icon } from '@/ui/Icon'
import { Textarea } from '@/ui/Field'
import c from '../../components/counter.module.css'
import { readOwnShiftOverlapAction } from './actions'
import { ClockField } from './ClockField'
import { AbsenceDecisionTimes } from './AbsenceDecisionTimes'
import { AbsenceRepeat, type AbsenceRepeatCallbacks } from './AbsenceRepeat'
import { ShiftSheet } from './ShiftSheet'
import { absencePeriod, dateLabel, isAllDaySpan, offset } from './timelineLogic'
import { openDatePicker, WeekDatePicker } from './WeekDatePicker'
import s from './scheduleForms.module.css'

type Props = {
  today: string
  name: string
  span: Span
  source?: Absence
  reason: string
  editable: boolean
  busy: boolean
  error: string
  outdated: boolean
  reload?: () => void
  close: () => void
  closeLabel?: string
  change: (span: Span, reason: string) => void
  save: () => void
  remove: () => void
  repeat?: AbsenceRepeatCallbacks
  manageSeries?: () => void
}

export function AbsenceEditor({ today, name, span, source, reason, editable, busy, error, outdated, reload, close, closeLabel = 'لغو',
  change, save, remove, repeat, manageSeries }: Props) {
  const form = useId()
  const [whole, setWhole] = useState(isAllDaySpan(span))
  const [hourlyTimes, setHourlyTimes] = useState<{ start: string; end: string; endsAtMidnight: boolean } | null>(null)
  const [picker, setPicker] = useState<'start' | 'end' | null>(null)
  const startPicker = useRef<HTMLButtonElement>(null)
  const [confirmDelete, askDelete] = useState(false)
  const [repeating, setRepeating] = useState(false)
  const [preview, setPreview] = useState<{ span: Span; overlaps: Span[] } | null>(null)
  const { start, end } = span
  const first = start.slice(0, 10)
  const endDay = end.slice(0, 10)
  const last = whole ? moveDay(endDay, -1) : endDay
  const now = tehranMinute(new Date())
  const tomorrow = moveDay(now.slice(0, 10), 1)
  const valid = validMinute(span.start) && validMinute(span.end)
  const wholeDayStarted = whole && first < tomorrow
  const timingIssue = wholeDayStarted ? 'عدم حضور تمام روز از فردا قابل ثبت است.'
    : valid && span.start <= now ? 'برای اعلام عدم حضور، زمانی بعد از ساعت فعلی انتخاب کن.'
    : valid && span.end <= span.start ? 'پایان باید بعد از آغاز باشد.' : ''
  const canSave = !busy && !outdated && valid && !timingIssue && !!reason.trim() && !confirmDelete
  const matches = preview?.span.start === start && preview.span.end === end ? preview.overlaps : []

  useEffect(() => {
    if (!editable || !valid || timingIssue || outdated) return
    let active = true
    const span = { start, end }
    const timer = window.setTimeout(async () => {
      try {
        const result = await readOwnShiftOverlapAction(span)
        if (active) setPreview(result.ok ? { span, overlaps: result.overlaps } : null)
      } catch {
        if (active) setPreview(null)
      }
    }, 250)
    return () => { active = false; window.clearTimeout(timer) }
  }, [editable, valid, timingIssue, outdated, start, end])

  const seriesButton = manageSeries && !outdated && <button type="button" className={c.cBtn} disabled={busy} aria-haspopup="dialog"
    onClick={manageSeries}>مدیریت تکرار عدم حضور</button>

  function mode(allDay: boolean) {
    if (whole === allDay) return
    setWhole(allDay)
    if (allDay) {
      const endsAtMidnight = span.end.endsWith('T00:00') && endDay > first
      const inclusiveEnd = endsAtMidnight ? moveDay(endDay, -1) : endDay
      const lastDay = inclusiveEnd < first ? first : inclusiveEnd
      setHourlyTimes({ start: span.start.slice(11), end: span.end.slice(11), endsAtMidnight })
      change({ start: first + 'T00:00', end: moveDay(lastDay, 1) + 'T00:00' }, reason)
    } else {
      const hourlyEnd = hourlyTimes?.endsAtMidnight ? endDay : last
      change({ start: first + 'T' + (hourlyTimes?.start ?? '08:00'), end: hourlyEnd + 'T' + (hourlyTimes?.end ?? '09:00') }, reason)
    }
  }

  function changeStartDay(day: string) {
    const spanDays = offset(first, endDay + 'T00:00') / 1440
    change({ start: day + span.start.slice(10), end: moveDay(day, spanDays) + span.end.slice(10) }, reason)
  }

  function pick(day: string) {
    if (picker === 'start') {
      changeStartDay(day)
    } else {
      change({ ...span, end: whole ? moveDay(day, 1) + 'T00:00' : day + span.end.slice(10) }, reason)
    }
    setPicker(null)
  }

  return <>
    <ShiftSheet open title={editable ? source ? 'ویرایش عدم حضور' : 'اعلام عدم حضور' : 'جزئیات عدم حضور'} tone="night" onClose={close}
      footer={editable && <div className={s.footer}>
        <button className={c.cBtn} form={form} type="submit" data-solid data-tone="cream" disabled={!canSave}>ثبت عدم حضور</button>
        {!source && repeat && <button type="button" className={c.cBtn} aria-haspopup="dialog" disabled={!canSave}
          onClick={() => setRepeating(true)}>تکرار عدم حضور</button>}
        <button className={c.cBtn} type="button" disabled={busy} onClick={close}>{closeLabel}</button>
      </div>}>
      {editable ? <form id={form} className={s.stack} onSubmit={e => { e.preventDefault(); if (canSave) save() }}>
        <section className={s.summary} aria-label="خلاصه عدم حضور">
          <strong>{name}</strong>
          <span>{valid && span.start < span.end ? absencePeriod(span) : 'زمان آغاز و پایان را مشخص کن.'}</span>
        </section>
        {seriesButton}
        <div className={s.segmented} role="group" aria-label="نوع بازه">
          <button type="button" aria-pressed={!whole} disabled={busy} onClick={() => mode(false)}>بازه ساعتی</button>
          <button type="button" aria-pressed={whole} disabled={busy} onClick={() => mode(true)}>تمام روز</button>
        </div>
        <fieldset className={s.absenceFields} disabled={busy}>
          <legend>زمان عدم حضور</legend>
          <div className={s.columns}>
            {(['start', 'end'] as const).map(key => {
              const value = key === 'start' ? first : last
              const label = key === 'start' ? 'آغاز' : 'پایان'
              return <div className={s.field} key={key}>
                <span>{label}</span>
                <button type="button" className={c.cBtn} aria-label={'انتخاب روز ' + label}
                  ref={key === 'start' ? startPicker : undefined}
                  data-selected-date={value} aria-haspopup="dialog" aria-expanded={picker === key} onClick={openDatePicker(() => setPicker(key))}>
                  {dateLabel(value)} <Icon name="chevronDown" size={18} stroke={2.2} />
                </button>
                {!whole && <ClockField label={'ساعت ' + label} value={span[key].slice(11)}
                  placeholder={key === 'start' ? '۰۸:۰۰' : '۱۴:۰۰'}
                  onChange={time => change({ ...span, [key]: span[key].slice(0, 10) + 'T' + time }, reason)} />}
              </div>
            })}
          </div>
          {whole && <p className={s.muted}>روز پایان هم کامل در این عدم حضور حساب می‌شود.</p>}
          {timingIssue && <p role="status" className={s.error}>{timingIssue}</p>}
          {wholeDayStarted && <div className={s.choices}>
            <button type="button" className={c.cBtn} onClick={() => {
              changeStartDay(tomorrow)
              startPicker.current?.focus({ preventScroll: true })
            }}>شروع از فردا</button>
          </div>}
        </fieldset>
        <div aria-live="polite">
          {matches.length ? <section className={s.conflictNotice} aria-label="هم‌زمانی با شیفت">
            <h3>این بازه با شیفتت هم‌زمان است</h3>
            <ul>{matches.slice(0, 3).map(part => <li key={part.start}>{absencePeriod(part)}</li>)}</ul>
            {matches.length > 3 && <details key={start + '/' + end}>
              <summary>دیدن {toFaDigits(matches.length - 3)} بازه دیگر</summary>
              <ul>{matches.slice(3).map(part => <li key={part.start}>{absencePeriod(part)}</li>)}</ul>
            </details>}
            <p>مدیر تداخل را بررسی می‌کند. شیفت تا تغییر برنامه برقرار است.</p>
          </section> : <p className={s.muted}>مدیر این بازه را هنگام برنامه‌ریزی می‌بیند.</p>}
        </div>
        <fieldset className={s.absenceFields} disabled={busy}>
          <legend>دلیل عدم حضور</legend>
          <div className={s.choices} role="group" aria-label="دلیل‌های رایج">
            {['دانشگاه', 'مرخصی', 'کار شخصی'].map(label => <button key={label} type="button" className={c.cBtn}
              aria-pressed={reason === label} onClick={() => change(span, label)}>{label}</button>)}
          </div>
          <label className={s.field}>دلیل عدم حضور
            <Textarea bare rows={2} required maxLength={SHIFT_REASON_MAX} value={reason} onChange={e => change(span, e.target.value)}
              placeholder="یک دلیل بالا را انتخاب کن یا کوتاه بنویس." />
          </label>
        </fieldset>
        {error && <p role="alert" className={s.error}>{error}</p>}
        {outdated && (reload
          ? <button type="button" className={c.cBtn} onClick={() => { askDelete(false); reload() }}>جایگزینی پیش‌نویس با نسخه تازه</button>
          : <p role="status" className={s.muted}>این درخواست دیگر در برنامه وجود ندارد.</p>)}
        {source && !outdated && (confirmDelete
          ? <div className={s.summary}>
            <p>این بازه از برنامه برداشته می‌شود.</p>
            <div className={s.choices}>
              <button type="button" className={c.cBtn} disabled={busy} onClick={remove}>تأیید حذف عدم حضور</button>
              <button type="button" className={c.cBtn} disabled={busy} onClick={() => askDelete(false)}>نگه داشتن</button>
            </div>
          </div>
          : <button type="button" className={c.cBtn} disabled={busy} onClick={() => askDelete(true)}>حذف بازه</button>)}
      </form> : <div className={s.stack}>
        <section className={s.summary}>
          <strong>{name} • {source?.rejection?.partial ? 'بخشی رد شده' : source?.rejection ? 'رد شده' : 'عدم حضور ثبت شده'}</strong>
          <span>{absencePeriod(span)}</span>
        </section>
        {seriesButton}
        <section className={s.absenceFields}><h3>دلیل عدم حضور</h3><p>{reason}</p></section>
        {source?.rejection && <section className={s.absenceFields}>
          <h3>دلیل رد از طرف {source.rejection.byName}</h3>
          <p>{source.rejection.reason}</p>
          {source.rejection.partial && <AbsenceDecisionTimes partial={source.rejection.partial} />}
        </section>}
      </div>}
    </ShiftSheet>
    {repeating && repeat && <AbsenceRepeat span={span} reason={reason} today={today} close={() => setRepeating(false)} callbacks={repeat} />}
    <ShiftSheet compact open={!!picker} tone="night" title={picker === 'start' ? 'انتخاب روز آغاز' : 'انتخاب روز پایان'}
      onClose={() => setPicker(null)}>
      {picker && <WeekDatePicker day={picker === 'start' ? first : last} today={today} onPick={pick} />}
    </ShiftSheet>
  </>
}
