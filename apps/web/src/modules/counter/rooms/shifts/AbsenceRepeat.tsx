'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import type { Revision, Span } from '@/modules/shifts/contract'
import type { AbsenceRepeatInput, AbsenceRepeatResult, AbsenceRepeatRow } from '@/modules/shifts/absenceSeriesContract'
import { absenceOccurrences, REPEAT_LIMIT } from '@/modules/shifts/recurrence'
import { moveDay, periodDays } from '@/modules/shifts/time'
import { Icon } from '@/ui/Icon'
import { Checkbox, Input } from '@/ui/Field'
import c from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { weekdays } from './attendanceView'
import { ShiftSheet } from './ShiftSheet'
import { absencePeriod, dateLabel } from './timelineLogic'
import { openDatePicker, WeekDatePicker } from './WeekDatePicker'
import f from './scheduleForms.module.css'
import s from './absenceSeries.module.css'

export type AbsenceRepeatCallbacks = {
  preview: (input: AbsenceRepeatInput) => Promise<{ ok: true; rows: AbsenceRepeatRow[] } | { ok: false; error: string }>
  save: (input: AbsenceRepeatInput, selection: AbsenceRepeatRow[]) => Promise<{ ok: true; result: AbsenceRepeatResult } | { ok: false; error: string }>
  onSaved: (refs: Revision[], firstDay: string) => void
}

const patterns = [
  { k: 'weekly', label: 'هر هفته', unit: 'week', interval: 1 },
  { k: 'everyOtherWeek', label: 'یک هفته در میان', unit: 'week', interval: 2 },
  { k: 'daily', label: 'هر روز', unit: 'day', interval: 1 },
  { k: 'everyOtherDay', label: 'یک روز در میان', unit: 'day', interval: 2 },
] as const
const patternOptions = [...patterns, { k: 'custom', label: 'فاصله دلخواه' }]
const units = [{ k: 'day', label: 'روز' }, { k: 'week', label: 'هفته' }]

function rowStatus(row: AbsenceRepeatRow, selected: boolean) {
  if (row.issue === 'absence') return 'تداخل با عدم حضور • ثبت نمی‌شود'
  if (row.issue === 'started') return 'زمان گذشته است • ثبت نمی‌شود'
  if (row.hasShift) return selected ? 'هم‌زمان با شیفت • برای بررسی مدیر' : 'هم‌زمان با شیفت • کنار گذاشته شده'
  return selected ? null : 'کنار گذاشته شده'
}

export function AbsenceRepeat({ span, reason, today, close, callbacks }: {
  span: Span; reason: string; today: string; close: () => void; callbacks: AbsenceRepeatCallbacks
}) {
  const first = span.start.slice(0, 10)
  const [pattern, setPattern] = useState('weekly')
  const [customUnit, setCustomUnit] = useState<'day' | 'week'>('week')
  const [customInterval, setCustomInterval] = useState('3')
  const [days, setDays] = useState([periodDays(first, 'week').indexOf(first)])
  const [until, setUntil] = useState(() => moveDay(first, 28))
  const [picker, setPicker] = useState(false)
  const [rows, setRows] = useState<AbsenceRepeatRow[] | null>(null)
  const [picks, setPicks] = useState<Record<string, boolean>>({})
  const [onlyFlagged, setOnlyFlagged] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const untilLabel = useId()
  const lock = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const focusSettings = useRef(false)
  const preset = patterns.find(option => option.k === pattern)
  const unit = preset?.unit ?? customUnit
  const interval = preset?.interval ?? Number(customInterval)
  const input: AbsenceRepeatInput = { span, reason: reason.trim(), recurrence: { unit, interval, weekdays: days, until } }
  const { start, end } = span
  const ruleCheck = useMemo(() => {
    if (interval < 1 || interval > 30) return { error: 'فاصله تکرار را بین ۱ تا ۳۰ وارد کن.' }
    if (until < first) return { error: 'آخرین روز تکرار باید روز آغاز یا بعد از آن باشد.' }
    try {
      return { count: absenceOccurrences({ start, end }, { unit, interval, weekdays: days, until }).length }
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'الگو و بازه تکرار را بررسی کن.' }
    }
  }, [days, end, first, interval, start, unit, until])
  const eligible = rows?.filter(row => !row.issue) ?? []
  const chosen = eligible.filter(row => picks[row.day] !== false)
  const shiftCount = chosen.filter(row => row.hasShift).length
  const flagged = rows?.filter(row => row.issue || row.hasShift) ?? []
  const canSubmit = !busy && (rows ? chosen.length > 0 : !ruleCheck.error)
  const submitLabel = !rows ? 'پیش‌نمایش تکرار' : chosen.length
    ? 'ثبت ' + toFaDigits(chosen.length) + ' نوبت عدم حضور'
    : eligible.length ? 'نوبتی انتخاب نشده' : 'نوبتی برای ثبت نیست'

  useEffect(() => {
    if (rows || focusSettings.current) heading.current?.focus()
    focusSettings.current = false
  }, [rows])

  async function submit() {
    if (!canSubmit || lock.current) return
    lock.current = true
    setBusy(true)
    setError('')
    try {
      if (!rows) {
        const result = await callbacks.preview(input)
        if (!result.ok) return setError(result.error)
        setOnlyFlagged(false)
        setRows(result.rows)
      } else {
        const response = await callbacks.save(input, chosen)
        if (!response.ok) return setError(response.error)
        const result = response.result
        if (result.kind === 'saved') {
          callbacks.onSaved(result.refs, result.firstDay)
          return
        }
        const reviewed = new Set(chosen.map(row => row.day))
        setPicks(previous => ({ ...previous, ...Object.fromEntries(result.rows.map(row => [
          row.day, !row.issue && reviewed.has(row.day),
        ])) }))
        setOnlyFlagged(false)
        setRows(result.rows)
        setError('برنامه تغییر کرده است. ساعت‌ها و انتخاب‌ها را دوباره بررسی کن.')
      }
    } catch {
      setError('پاسخ نرسید. پیش از تلاش دوباره، برنامه را بررسی کن.')
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return <>
    <ShiftSheet open tone="night" title="تکرار عدم حضور" onClose={() => { if (!lock.current) close() }}
      footer={<div className={f.stepActions}>
        {error && <p role="alert" className={f.error}>{error}</p>}
        <div className={f.footer}>
          <button type="button" className={c.cBtn} data-solid data-tone="cream" disabled={!canSubmit} onClick={() => void submit()}>
            {busy ? rows ? 'در حال ثبت…' : 'در حال بررسی…' : submitLabel}
          </button>
          <button type="button" className={c.cBtn} disabled={busy} onClick={() => {
            if (!rows) close()
            else { focusSettings.current = true; setRows(null); setError('') }
          }}>{rows ? 'تغییر الگو' : 'بازگشت به فرم عدم حضور'}</button>
        </div>
      </div>}>
      <div className={f.stack} aria-busy={busy}>
        <section className={f.summary} aria-label="بازه مبنا"><strong>{absencePeriod(span)}</strong><span>{reason.trim()}</span></section>
        {!rows ? <fieldset className={f.step} disabled={busy}>
          <div className={f.field}>
            <h3 ref={heading} tabIndex={-1}>الگوی تکرار</h3>
            <Dropdown label="الگوی تکرار" options={patternOptions} value={pattern}
              onChange={value => { setPattern(value); setError('') }} />
          </div>
          {!preset && <div className={f.columns}>
            <label className={f.field}>فاصله تکرار
              <Input bare inputMode="numeric" value={toFaDigits(customInterval)} onChange={event => {
                setCustomInterval(toLatinDigits(event.target.value).replace(/\D/g, '').slice(0, 2)); setError('')
              }} />
            </label>
            <div className={f.field}>واحد تکرار
              <Dropdown label="واحد تکرار" value={customUnit} options={units} onChange={value => {
                setCustomUnit(value === 'day' ? 'day' : 'week'); setError('')
              }} />
            </div>
          </div>}
          {unit === 'week' && <fieldset className={f.choiceSet}>
            <legend>روزهای تکرار در هفته</legend>
            <div className={f.choices}>{weekdays.map((label, index) => <label key={label}>
              <Checkbox checked={days.includes(index)} onChange={event => {
                setDays(list => event.target.checked ? [...list, index] : list.filter(day => day !== index)); setError('')
              }} />{label}
            </label>)}</div>
          </fieldset>}
          <div className={f.field}>آخرین روز تکرار
            <button type="button" className={c.cBtn} aria-label="انتخاب آخرین روز تکرار" aria-haspopup="dialog"
              aria-describedby={untilLabel} data-selected-date={until} aria-expanded={picker} onClick={openDatePicker(() => setPicker(true))}>
              <time id={untilLabel} dateTime={until}>{dateLabel(until)}</time> <Icon name="chevronDown" size={18} stroke={2.2} />
            </button>
          </div>
          <p className={f.muted}>{ruleCheck.error ?? toFaDigits(ruleCheck.count ?? 0) + ' نوبت در این الگو • سقف ' + toFaDigits(REPEAT_LIMIT) + ' نوبت'}</p>
        </fieldset> : <section className={f.stack} aria-label="پیش‌نمایش نوبت‌ها">
          <div className={f.previewHead}>
            <h3 ref={heading} tabIndex={-1}>پیش‌نمایش نوبت‌ها</h3>
            <p role="status">{eligible.length ? toFaDigits(chosen.length) + ' از ' + toFaDigits(eligible.length) + ' نوبت قابل ثبت انتخاب شده.'
              : 'نوبت قابل ثبت پیدا نشد. الگو یا بازه را تغییر بده.'}</p>
            {shiftCount > 0 && <p>{toFaDigits(shiftCount)} نوبت با شیفت هم‌زمان است و برای بررسی به مدیر نشان داده می‌شود.</p>}
          </div>
          {flagged.length > 0 && flagged.length < rows.length && <div className={f.segmented} role="group" aria-label="نمایش نوبت‌ها">
            <button type="button" aria-pressed={!onlyFlagged} onClick={() => setOnlyFlagged(false)}>همه نوبت‌ها</button>
            <button type="button" aria-pressed={onlyFlagged} onClick={() => setOnlyFlagged(true)}>تداخل‌ها ({toFaDigits(flagged.length)})</button>
          </div>}
          <ul className={s.rows} role="list">{(onlyFlagged ? flagged : rows).map(row => {
            const checked = !row.issue && picks[row.day] !== false
            const status = rowStatus(row, checked)
            return <li key={row.day} className={s.row + ' ' + s.pickRow} data-warning={!!row.issue || row.hasShift}>
              <label>
                <Checkbox checked={checked} disabled={busy || !!row.issue}
                  aria-describedby={status ? untilLabel + '-' + row.day : undefined}
                  onChange={event => {
                    const next = event.target.checked
                    setPicks(previous => ({ ...previous, [row.day]: next }))
                  }} />
                <strong>{absencePeriod(row.span)}</strong>
              </label>
              {status && <span id={untilLabel + '-' + row.day}>{status}</span>}
            </li>
          })}</ul>
        </section>}
      </div>
    </ShiftSheet>
    <ShiftSheet compact open={picker} tone="night" title="انتخاب آخرین روز تکرار" onClose={() => setPicker(false)}>
      {picker && <WeekDatePicker day={until} today={today} onPick={day => { setUntil(day); setPicker(false); setError('') }} />}
    </ShiftSheet>
  </>
}
