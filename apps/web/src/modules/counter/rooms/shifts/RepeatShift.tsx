'use client'

import { useRef, useState } from 'react'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import type { Span } from '@/modules/shifts/contract'
import { moveDay, periodDays } from '@/modules/shifts/time'
import type { RepeatInput, RepeatPreview } from '@/modules/shifts/recurrence'
import type { CreatedShift } from '@/modules/shifts/write'
import c from '../../components/counter.module.css'
import { previewSeriesAction, saveSeriesAction } from './actions'
import { weekdays } from './attendanceView'
import { ShiftChevron } from './ShiftChevron'
import { ShiftSheet } from './ShiftSheet'
import { dateLabel, spanLabel } from './timelineLogic'
import { WeekDatePicker } from './WeekDatePicker'
import s from './scheduleForms.module.css'

const patterns = [
  { value: 'weekly', label: 'هر هفته', unit: 'week', interval: 1 },
  { value: 'alternateWeek', label: 'یک هفته در میان', unit: 'week', interval: 2 },
  { value: 'daily', label: 'هر روز', unit: 'day', interval: 1 },
  { value: 'alternateDay', label: 'یک روز در میان', unit: 'day', interval: 2 },
] as const

type Props = {
  people: { id: number; name: string }[]
  segments: Span[]
  today: string
  close: () => void
  saved: (rows: CreatedShift[], firstDay: string) => void
}

export function RepeatShift({ people, segments, today, close, saved }: Props) {
  const first = segments.map(part => part.start.slice(0, 10)).sort()[0]
  const [pattern, setPattern] = useState('weekly')
  const [customUnit, setCustomUnit] = useState<'day' | 'week'>('week')
  const [customInterval, setCustomInterval] = useState('3')
  const [days, setDays] = useState([periodDays(first, 'week').indexOf(first)])
  const [until, setUntil] = useState(moveDay(first, 28))
  const [picker, setPicker] = useState(false)
  const [preview, setPreview] = useState<RepeatPreview | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const [error, setError] = useState('')
  const preset = patterns.find(item => item.value === pattern)
  const unit = preset?.unit ?? customUnit
  const interval = preset?.interval ?? Number(customInterval)
  const input: RepeatInput = { people: people.map(person => person.id), segments, recurrence: { unit, interval, weekdays: days, until } }
  const valid = until >= first && until <= moveDay(first, 366) && interval >= 1 && interval <= 30 && (unit === 'day' || days.length > 0)

  async function checkOrSave() {
    if (lock.current) return
    lock.current = true
    setBusy(true)
    setError('')
    try {
      if (!preview) {
        const result = await previewSeriesAction(input)
        if (!result.ok) return setError(result.error)
        setPreview(result.preview)
        setSelected(result.preview.filter(row => !row.issues.length).map(row => row.day))
      } else {
        const result = await saveSeriesAction(input, selected)
        if (!result.ok) return setError(result.error)
        if (result.result.kind === 'saved') return saved(result.result.saved, result.result.first)
        const revised = new Map(result.result.preview.map(item => [item.day, item]))
        setPreview(preview.map(row => revised.get(row.day) ?? row))
        setSelected(selected.filter(day => !revised.get(day)?.issues.length))
        setError('برنامه همکارها تغییر کرده. روزهای دارای تداخل را دوباره بررسی کن.')
      }
    } catch {
      setError('پاسخ نرسید. برنامه را قبل از تلاش دوباره بررسی کن.')
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return <>
    <ShiftSheet open tone="night" title="تکرار شیفت" onClose={() => { if (!lock.current) close() }}
      footer={<div className={s.footer}>
        <button className={c.cBtn} data-solid data-tone="cream" type="button"
          disabled={busy || (preview ? selected.length === 0 : !valid)} onClick={() => void checkOrSave()}>
          {busy ? 'در حال بررسی…' : preview ? 'ثبت ' + toFaDigits(people.length * selected.length) + ' شیفت' : 'پیش‌نمایش تکرار'}
        </button>
        <button className={c.cBtn} type="button" disabled={busy} onClick={() => {
          if (!preview) close()
          else { setPreview(null); setError('') }
        }}>{preview ? 'تغییر الگو' : 'برگشت به فرم شیفت'}</button>
      </div>}>
      <div className={s.stack}>
        <section className={s.summary} aria-label="شیفت مبدأ">
          <strong>{people.map(person => person.name).join('، ')}</strong>
          <span>شروع از {dateLabel(first)}</span>
          <span>{segments.map(spanLabel).join('، ')}</span>
        </section>
        {!preview ? <>
          <label className={s.field}>الگوی تکرار
            <select value={pattern} onChange={e => { setPattern(e.target.value); setError('') }}>
              {patterns.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
              <option value="custom">فاصله دلخواه</option>
            </select>
          </label>
          {!preset && <div className={s.columns}>
            <label className={s.field}>فاصله تکرار
              <input inputMode="numeric" value={toFaDigits(customInterval)}
                onChange={e => setCustomInterval(toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, 2))} />
            </label>
            <label className={s.field}>واحد
              <select value={customUnit} onChange={e => setCustomUnit(e.target.value === 'day' ? 'day' : 'week')}>
                <option value="day">روز</option><option value="week">هفته</option>
              </select>
            </label>
          </div>}
          {unit === 'week' && <fieldset className={s.choiceSet}>
            <legend>روزهای تکرار در هفته</legend>
            <div className={s.choices}>{weekdays.map((label, index) => <label key={label}>
              <input type="checkbox" checked={days.includes(index)} onChange={e =>
                setDays(selected => e.target.checked ? [...selected, index] : selected.filter(day => day !== index))} />
              <span>{label}</span>
            </label>)}</div>
          </fieldset>}
          <div className={s.field}>تا پایان روز
            <button type="button" className={c.cBtn} aria-label="انتخاب آخرین روز تکرار" aria-haspopup="dialog"
              onClick={() => setPicker(true)}>{dateLabel(until)} <ShiftChevron direction="down" /></button>
          </div>
          {!valid && <p className={s.muted}>فاصله را بین ۱ تا ۳۰ و پایان را حداکثر یک سال بعد از شروع بگذار.</p>}
        </> : <>
          <div className={s.previewHead}>
            <h3>پیش‌نمایش روزها</h3>
            <p>{toFaDigits(selected.length)} روز انتخاب شده • {toFaDigits(preview.filter(row => row.issues.length).length)} روز دارای تداخل</p>
          </div>
          <p className={s.muted}>فقط روزهای تیک‌خورده ثبت می‌شوند. می‌توانی هر روز آزاد را از این ثبت کنار بگذاری.</p>
          <div className={s.stack}>
            {preview.map(({ day, issues }) => <div className={s.previewRow} data-issue={issues.length > 0} key={day}>
              {issues.length ? <>
                <strong>{dateLabel(day)}</strong>
                <span>{issues.map(issue => {
                  const name = people.find(person => person.id === issue.personId)?.name
                  return name + (issue.kind === 'shift' ? ' شیفت دارد' : ' عدم حضور دارد')
                }).join('، ')}</span>
              </> : <label><input type="checkbox" checked={selected.includes(day)} onChange={e =>
                setSelected(list => e.target.checked ? [...list, day] : list.filter(value => value !== day))} /> ثبت {dateLabel(day)}</label>}
            </div>)}
          </div>
        </>}
        {error && <p role="alert" className={s.error}>{error}</p>}
      </div>
    </ShiftSheet>
    <ShiftSheet compact open={picker} tone="night" title="انتخاب آخرین روز تکرار" onClose={() => setPicker(false)}>
      {picker && <WeekDatePicker day={until} today={today} onPick={value => { setUntil(value); setPicker(false) }} />}
    </ShiftSheet>
  </>
}
