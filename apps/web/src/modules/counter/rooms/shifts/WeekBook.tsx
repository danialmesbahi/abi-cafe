import Link from 'next/link'
import type { ReactNode } from 'react'
import type { ShiftBoard, Span } from '@/modules/shifts/contract'
import { overlaps } from '@/modules/shifts/time'
import { toFaDigits } from '@/lib/persian'
import counter from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { absenceDraft, clock, dateLabel, dayWindow, shiftDraft, type Draft } from './timelineLogic'
import s from './planner.module.css'

const short = new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', timeZone: 'UTC' })
const weekday = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: 'UTC' })
const dayNumber = new Intl.DateTimeFormat('fa-IR', { day: 'numeric', timeZone: 'UTC' })
export const shortDate = (date: string) => short.format(new Date(date + 'T12:00Z'))

type Props = {
  board: ShiftBoard
  today: string
  day: string
  selectDay: (day: string) => void
  allDays: boolean
  setAllDays: (all: boolean) => void
  filter: number | null
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  coverage: ReactNode
  create: ((kind: 'shift' | 'absence', day: string) => void) | null
  open: (draft: Draft, index: number) => void
  requests: () => void
}

function times(span: Span, day: string) {
  const window = dayWindow(day)
  return (span.start < window.start ? '۰۰:۰۰' : clock(span.start)) + ' تا ' +
    (span.end >= window.end ? '۲۴:۰۰' : clock(span.end))
}

export function WeekBook({ board, today, day, selectDay, allDays, setAllDays, filter, setFilter, toolbar, coverage, create, open, requests }: Props) {
  const people = new Map(board.people.map(person => [person.id, person]))
  const visible = (id: number) => filter === null || filter === id
  const agenda = board.days.map(date => {
    const window = dayWindow(date)
    const shifts = board.shifts.filter(shift => visible(shift.personId)).flatMap(shift =>
      shift.segments.flatMap((part, index) => overlaps(part, window) ? [{ shift, part, index }] : [])
    ).sort((a, b) => a.part.start.localeCompare(b.part.start))
    const absences = board.absences.filter(a => visible(a.personId) && !a.rejection && overlaps(a, window))
    return { date, shifts, absences }
  })
  return <section className={s.week} aria-label="دفتر هفته">
    <div className={s.calendar}>
      <header className={s.top}>
        <h2>{board.canManage ? 'تقویم تیم' : 'تقویم من'}</h2>
        {toolbar}
      </header>
      <div className={s.strip} role="group" aria-label="انتخاب روز هفته">
        {agenda.map(({ date, shifts, absences }) => {
          const noon = new Date(date + 'T12:00Z')
          return <button type="button" key={date} data-week-day={date} aria-pressed={!allDays && day === date}
            aria-current={date === today ? 'date' : undefined} aria-label={[dateLabel(date), date === today && 'امروز', shifts.length > 0 && 'دارای شیفت', absences.length > 0 && 'دارای عدم حضور'].filter(Boolean).join('، ')}
            onClick={() => { selectDay(date); setAllDays(false) }}>
            <span>{weekday.format(noon)}</span><b>{dayNumber.format(noon)}</b>
            <i aria-hidden="true" data-work={shifts.length > 0} data-away={absences.length > 0}/>
          </button>
        })}
      </div>
      <div className={s.viewTools}>
        <button type="button" className={s.textButton} aria-pressed={allDays} onClick={() => setAllDays(!allDays)}>
          {allDays ? 'بازگشت به روز انتخابی' : 'نمایش کل هفته'}
        </button>
        {board.canManage && <Dropdown label="نمایش برنامه" small look="key" prefix="همکار" all="همه همکاران"
          value={filter === null ? '' : String(filter)} options={board.people.map(p => ({ k: String(p.id), label: p.name }))}
          onChange={value => setFilter(value ? Number(value) : null)} />}
      </div>
    </div>
    <div className={s.agenda}>
      {agenda.filter(item => allDays || item.date === day).map(({ date, shifts, absences }) => <section key={date}
        className={s.day} aria-label={'برنامه ' + dateLabel(date)} data-agenda-day={date}>
        <header className={s.dayHead}><div>
          {date === today && <small>امروز</small>}<h3>{dateLabel(date)}</h3>
        </div>
        {create && <button className={counter.cBtn} data-solid data-tone="cream"
          onClick={() => create(board.canManage ? 'shift' : 'absence', date)}>
          {board.canManage ? 'افزودن شیفت' : 'اعلام عدم حضور من'}
        </button>}</header>
        {!shifts.length && <p className={s.empty}>{filter !== null ? 'برای این همکار شیفتی ثبت نشده است.' : 'برای این روز شیفتی ثبت نشده است.'}</p>}
        {shifts.map(({ shift, part, index }) => <button type="button" key={shift.id + '-' + index}
          className={s.entry} onClick={() => { selectDay(date); open(shiftDraft(shift), index) }}>
          <span><b>{people.get(shift.personId)?.name}</b>{people.get(shift.personId)?.title && <small>{people.get(shift.personId)?.title}</small>}</span>
          <strong>{times(part, date)}</strong><span className={s.verb}>{board.canManage && create ? 'ویرایش' : 'جزئیات'}</span>
        </button>)}
        {absences.length > 0 && <div className={s.away}><h4>زمان‌های عدم حضور</h4>
          {absences.map(a => <button type="button" key={a.id} className={s.entry}
            onClick={() => { selectDay(date); open(absenceDraft(a), 0) }}>
            <span><b>{people.get(a.personId)?.name}</b><small>{a.reason}</small></span>
            <strong>{times(a, date)}</strong><span className={s.verb}>جزئیات</span>
          </button>)}
        </div>}
        {shifts.some(({shift, part}) => absences.some(a => a.personId === shift.personId && overlaps(part,a))) &&
          <p className={s.conflict}>شیفت و عدم حضور هم‌زمان ثبت شده‌اند. برای بررسی، شیفت همکار را باز کن.</p>}
      </section>)}
      <div className={s.extras}>
        {coverage}
        <button className={counter.cBtn} onClick={requests}>درخواست‌های {board.canManage ? 'تیم' : 'من'} ({toFaDigits(board.absences.length)})</button>
        {board.canManage && create && <button className={counter.cBtn} onClick={() => create('absence', day)}>اعلام عدم حضور من</button>}
        <Link className={s.textButton} href={'/counter/shifts?period=day&day=' + day + (filter ? '&person=' + filter : '')}>خط زمان {shortDate(day)} ‹</Link>
      </div>
    </div>
  </section>
}
