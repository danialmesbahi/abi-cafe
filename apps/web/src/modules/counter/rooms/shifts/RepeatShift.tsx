'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import type { Span } from '@/modules/shifts/contract'
import { moveDay, periodDays } from '@/modules/shifts/time'
import { REPEAT_HORIZON, type RepeatAssignment, type RepeatInput, type RepeatPreview } from '@/modules/shifts/recurrence'
import type { CreatedShift } from '@/modules/shifts/write'
import { Icon } from '@/ui/Icon'
import c from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { previewSeriesAction, saveSeriesAction } from './actions'
import { weekdays } from './attendanceView'
import { ShiftSheet } from './ShiftSheet'
import { dateLabel, spanLabel } from './timelineLogic'
import { openDatePicker, WeekDatePicker } from './WeekDatePicker'
import s from './scheduleForms.module.css'
import r from './repeatShift.module.css'

const patterns = [
  { value: 'weekly', label: 'هر هفته', unit: 'week', interval: 1 },
  { value: 'alternateWeek', label: 'یک هفته در میان', unit: 'week', interval: 2 },
  { value: 'daily', label: 'هر روز', unit: 'day', interval: 1 },
  { value: 'alternateDay', label: 'یک روز در میان', unit: 'day', interval: 2 },
] as const
const patternOptions = [...patterns.map(({ value, label }) => ({ k: value, label })),
  { k: 'custom', label: 'فاصله دلخواه' }]
const unitOptions = [{ k: 'day', label: 'روز' }, { k: 'week', label: 'هفته' }]

type Props = {
  people: { id: number; name: string }[]
  segments: Span[]
  today: string
  close: () => void
  saved: (rows: CreatedShift[], firstDay: string) => void
}

function assignmentKey({ day, personId }: RepeatAssignment) {
  return day + '/' + personId
}

function availableForDay({ day, issues }: RepeatPreview[number], people: Props['people']): RepeatAssignment[] {
  return people.filter(person => !issues.some(issue => issue.personId === person.id)).map(person => ({ day, personId: person.id }))
}

function AllCheckbox({ name, total, count, onChange }: {
  name: string; total: number; count: number; onChange: (checked: boolean) => void
}) {
  return <label className={r.selectAll}>
    <input type="checkbox" checked={count === total} ref={element => {
      if (element) element.indeterminate = count > 0 && count < total
    }} onChange={event => onChange(event.target.checked)} />{name}
  </label>
}

function TeamDay({ row, people, selected, compact, select }: {
  row: RepeatPreview[number]; people: Props['people']; selected: ReadonlySet<string>; compact: boolean
  select: (assignments: RepeatAssignment[], checked: boolean) => void
}) {
  const dayHeading = useId()
  const { day, issues } = row
  const available = availableForDay(row, people)
  const count = available.filter(assignment => selected.has(assignmentKey(assignment))).length
  const options = <div className={r.options}>
    {available.length > 1 && <AllCheckbox name="همه همکاران آزاد این روز" total={available.length} count={count}
      onChange={checked => select(available, checked)} />}
    <div className={r.memberList}>{people.map(person => {
      if (issues.some(candidate => candidate.personId === person.id)) return null
      const assignment = { day, personId: person.id }
      return <label className={r.member} key={person.id}>
        <input type="checkbox" checked={selected.has(assignmentKey(assignment))}
          onChange={event => select([assignment], event.target.checked)} /> <bdi>{person.name}</bdi>
      </label>
    })}</div>
  </div>

  return <section className={r.day} aria-labelledby={dayHeading} data-repeat-day={day}>
    <div className={r.dayHead}>
      <h4 id={dayHeading}>{dateLabel(day)}</h4>
      <span>{available.length ? toFaDigits(count) + ' از ' + toFaDigits(available.length) + ' انتخاب شده' : 'همکار آزادی نیست'}</span>
    </div>
    {issues.length > 0 && <div className={r.memberList}>{people.map(person => {
      const ownIssues = issues.filter(candidate => candidate.personId === person.id)
      if (!ownIssues.length) return null
      const nameId = dayHeading + '-' + person.id
      return <label className={r.member} data-blocked key={person.id}>
        <input type="checkbox" disabled aria-labelledby={nameId} aria-describedby={nameId + '-issue'} />
        <span><bdi id={nameId}>{person.name}</bdi><small id={nameId + '-issue'}>{ownIssues.map(issue =>
          issue.kind === 'shift' ? 'شیفت دارد' : 'عدم حضور دارد').join('، ')}</small></span>
      </label>
    })}</div>}
    {available.length > 0 && (compact ? <details className={r.details}>
      <summary>انتخاب همکاران</summary>{options}
    </details> : options)}
  </section>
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
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const [onlyConflicts, setOnlyConflicts] = useState(false)
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const lastStep = useRef(false)
  const [error, setError] = useState('')
  const preset = patterns.find(item => item.value === pattern)
  const unit = preset?.unit ?? customUnit
  const interval = preset?.interval ?? Number(customInterval)
  const input: RepeatInput = { people: people.map(person => person.id), segments, recurrence: { unit, interval, weekdays: days, until } }
  const validation = interval < 1 || interval > 30 ? 'فاصله تکرار را بین ۱ تا ۳۰ وارد کن.'
    : unit === 'week' && !days.length ? 'حداقل یک روز هفته را انتخاب کن.'
    : until < first ? 'پایان تکرار باید بعد از تاریخ شیفت یا همان روز باشد.'
    : until > moveDay(first, REPEAT_HORIZON) ? 'پایان تکرار را حداکثر یک سال پس از تاریخ شیفت انتخاب کن.' : ''
  const single = people.length === 1
  const available = preview?.flatMap(row => availableForDay(row, people)) ?? []
  const assignments = available.filter(assignment => selected.has(assignmentKey(assignment)))
  const conflictingRows = preview?.filter(row => row.issues.length) ?? []
  const showingConflicts = onlyConflicts && conflictingRows.length > 0
  const compact = (preview?.length ?? 0) * people.length > 24
  const previewAction = assignments.length ? 'ثبت ' + toFaDigits(assignments.length) + ' شیفت'
    : available.length ? single ? 'انتخاب روزهای ثبت' : 'انتخاب شیفت‌های ثبت' : 'شیفتی برای ثبت وجود ندارد'

  useEffect(() => {
    if (preview || lastStep.current) stepHeading.current?.focus()
    lastStep.current = !!preview
  }, [preview])

  function select(items: RepeatAssignment[], checked: boolean) {
    setSelected(current => {
      const next = new Set(current)
      for (const item of items) {
        const key = assignmentKey(item)
        if (checked) next.add(key)
        else next.delete(key)
      }
      return next
    })
  }

  async function checkOrSave() {
    if (lock.current) return
    lock.current = true
    setBusy(true)
    setError('')
    try {
      if (!preview) {
        const result = await previewSeriesAction(input)
        if (!result.ok) return setError(result.error)
        setOnlyConflicts(false)
        setPreview(result.preview)
        setSelected(new Set(result.preview.flatMap(row => availableForDay(row, people)).map(assignmentKey)))
      } else {
        const result = await saveSeriesAction(input, assignments)
        if (!result.ok) return setError(result.error)
        if (result.result.kind === 'saved') return saved(result.result.saved, result.result.first)
        const fresh = result.result.preview
        const eligible = new Set(fresh.flatMap(row => availableForDay(row, people)).map(assignmentKey))
        setPreview(fresh)
        setSelected(previous => new Set([...previous].filter(key => eligible.has(key))))
        setError('برنامه همکاران تغییر کرده است. انتخاب‌ها و تداخل‌ها را دوباره بررسی کن.')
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
      footer={<div className={s.stepActions}>
        {error && <p role="alert" className={s.error}>{error}</p>}
        <div className={s.footer}>
          <button className={c.cBtn} data-solid data-tone="cream" type="button"
            disabled={busy || (preview ? assignments.length === 0 : !!validation)} onClick={() => void checkOrSave()}>
            {busy ? preview ? 'در حال ثبت…' : 'در حال بررسی…' : preview ? previewAction : 'پیش‌نمایش تکرار'}
          </button>
          <button className={c.cBtn} type="button" disabled={busy} onClick={() => {
            if (!preview) close()
            else { setPreview(null); setError('') }
          }}>{preview ? 'تغییر الگو' : 'برگشت به فرم شیفت'}</button>
        </div>
      </div>}>
      <div className={s.stack}>
        <section className={s.summary} aria-label="شیفت مبدأ">
          <strong>{people.map(person => person.name).join('، ')}</strong>
          <span>الگو از {dateLabel(first)}</span>
          <span>{segments.map(spanLabel).join('، ')}</span>
        </section>
        <fieldset className={s.step} disabled={busy}>
          {!preview ? <>
            <div className={s.field}>
              <h3 ref={stepHeading} tabIndex={-1}>الگوی تکرار</h3>
              <Dropdown label="الگوی تکرار" value={pattern} options={patternOptions}
                onChange={value => { setPattern(value); setError('') }} />
            </div>
            {!preset && <div className={s.columns}>
              <label className={s.field}>فاصله تکرار
                <input inputMode="numeric" value={toFaDigits(customInterval)}
                  onChange={e => setCustomInterval(toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, 2))} />
              </label>
              <div className={s.field}>واحد
                <Dropdown label="واحد تکرار" value={customUnit} options={unitOptions}
                  onChange={value => setCustomUnit(value === 'day' ? 'day' : 'week')} />
              </div>
            </div>}
            {unit === 'week' && <fieldset className={s.choiceSet}>
              <legend>روزهای تکرار در هفته</legend>
              <div className={s.choices}>{weekdays.map((label, index) => <label key={label}>
                <input type="checkbox" checked={days.includes(index)} onChange={e =>
                  setDays(selected => e.target.checked ? [...selected, index] : selected.filter(day => day !== index))} />
                <span>{label}</span>
              </label>)}</div>
            </fieldset>}
            <div className={s.field}>آخرین روز شروع شیفت
              <button type="button" className={c.cBtn} aria-label="انتخاب آخرین روز تکرار" aria-haspopup="dialog" aria-expanded={picker}
                onClick={openDatePicker(() => setPicker(true))}>{dateLabel(until)} <Icon name="chevronDown" size={18} stroke={2.2} /></button>
            </div>
            {validation && <p className={s.muted}>{validation}</p>}
          </> : <>
            <div className={s.previewHead}>
              <h3 ref={stepHeading} tabIndex={-1}>پیش‌نمایش روزها</h3>
              <p role="status">{available.length
                ? toFaDigits(assignments.length) + ' از ' + toFaDigits(available.length) + (single ? ' روز' : ' شیفت') + ' قابل ثبت انتخاب شده است.'
                : 'الگو یا همکارها را تغییر بده تا روزهای دیگری بررسی شوند.'}</p>
            </div>
            {conflictingRows.length > 0 && <>
              {!single && <p className={s.muted}>همکاران آزاد هر روز را می‌توانی جداگانه انتخاب کنی.</p>}
              <div className={s.segmented} role="group" aria-label="نمایش روزهای پیش‌نمایش">
                <button type="button" aria-pressed={!showingConflicts} onClick={() => setOnlyConflicts(false)}>همه روزها</button>
                <button type="button" aria-pressed={showingConflicts} onClick={() => setOnlyConflicts(true)}>
                  تداخل‌ها ({toFaDigits(conflictingRows.length)})
                </button>
              </div>
            </>}
            {!showingConflicts && available.length > 1 && <AllCheckbox name={single ? 'همه روزهای قابل ثبت' : 'همه شیفت‌های قابل ثبت'}
              total={available.length} count={assignments.length} onChange={checked => select(available, checked)} />}
            <div className={s.stack}>
              {(showingConflicts ? conflictingRows : preview).map(row => {
                if (!single) return <TeamDay key={row.day} row={row} people={people} selected={selected} select={select} compact={compact} />
                const { day, issues } = row
                const assignment = { day, personId: people[0].id }
                return <div className={s.previewRow} data-issue={issues.length > 0} data-repeat-day={day} key={day}>
                  {issues.length ? <>
                    <strong>{dateLabel(day)}</strong>
                    <span>{issues.map(issue => people[0].name + (issue.kind === 'shift' ? ' شیفت دارد' : ' عدم حضور دارد')).join('، ')}</span>
                  </> : <label><input type="checkbox" checked={selected.has(assignmentKey(assignment))}
                    onChange={event => select([assignment], event.target.checked)} /> ثبت {dateLabel(day)}</label>}
                </div>
              })}
            </div>
          </>}
        </fieldset>
      </div>
    </ShiftSheet>
    <ShiftSheet compact open={picker} tone="night" title="انتخاب آخرین روز تکرار" onClose={() => setPicker(false)}>
      {picker && <WeekDatePicker day={until} today={today} onPick={value => { setUntil(value); setPicker(false) }} />}
    </ShiftSheet>
  </>
}
