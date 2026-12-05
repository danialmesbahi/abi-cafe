import { Fragment, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import { toJalali } from '@/lib/jalali'
import type { ShiftBoard } from '@/modules/shifts/contract'
import { overlaps } from '@/modules/shifts/time'
import { clock, dateLabel, dayWindow } from './timelineLogic'
import s from './planner.module.css'

const short = new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', timeZone: 'UTC' })
const weekday = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: 'UTC' })
export const shortDate = (date: string) => short.format(new Date(date + 'T12:00Z'))

type Props = {
  board: ShiftBoard
  today: string
  selected: string | null
  person: ShiftBoard['people'][number]
  filter: number | null
  setFilter: (id: number | null) => void
  toolbar: ReactNode
  actions: ReactNode
  coverage: ReactNode
  select: (day: string, id: number) => void
  requests: () => void
  children: ReactNode
}
export function WeekBook({
  board,
  today,
  selected,
  person,
  filter,
  setFilter,
  toolbar,
  actions,
  coverage,
  select,
  requests,
  children,
}: Props) {
  const visiblePeople = board.people.filter((p) => !filter || filter === p.id)
  const waiting = board.absences.filter((a) => !a.rejection).length
  return (
    <section className={s.ledger} aria-label="دفتر هفته">
      <header className={s.mast}>
        <div className={s.mastTitle}>
          <span className={s.calendarMark} aria-hidden="true">
            {toFaDigits(toJalali(board.days[0]).jd)}
          </span>
          <div>
            <h2>{board.canManage ? 'برنامه تیم' : 'برنامه من • ' + person.name}</h2>
            {toolbar}
          </div>
        </div>
        <div className={s.actions}>{actions}</div>
      </header>
      <div className={s.filters}>
        {board.canManage && (
          <label>
            نمایش برنامه{' '}
            <select
              value={filter ?? ''}
              onChange={(e) => setFilter(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">همه همکاران</option>
              {board.people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className={s.filterActions}>
          {coverage}
          <button type="button" onClick={requests}>
            درخواست‌ها <b>{toFaDigits(waiting)}</b>
          </button>
        </div>
      </div>
      {board.days.map((day) => {
        const window = dayWindow(day)
        const entries = visiblePeople.flatMap((p) => {
          const spans = board.shifts
            .filter((sh) => sh.personId === p.id)
            .flatMap((sh) => sh.segments)
            .filter((span) => overlaps(span, window))
            .sort((a, b) => a.start.localeCompare(b.start))
          const absences = board.absences.filter((a) => a.personId === p.id && !a.rejection && overlaps(a, window))
          return spans.length || absences.length ? [{ p, spans, absences }] : []
        })
        const id = filter ?? entries[0]?.p.id ?? person.id
        const times = (start: string, end: string) =>
          (start < window.start ? '۰۰:۰۰' : clock(start)) + ' تا ' + (end >= window.end ? '۲۴:۰۰' : clock(end))
        return (
          <Fragment key={day}>
            <div
              className={s.agendaRow}
              data-week-day={day}
              data-today={today === day || undefined}
              data-expanded={selected === day}
            >
              <button
                className={s.dayStamp}
                onClick={() => select(day, id)}
                aria-expanded={selected === day}
                aria-label={'برنامه ' + dateLabel(day)}
              >
                <b>{toFaDigits(toJalali(day).jd)}</b>
                <span>{weekday.format(new Date(day + 'T12:00Z'))}</span>
              </button>
              <div className={s.events}>
                {today === day && <span className={s.today}>امروز</span>}
                {entries.map(({ p, spans, absences }) => (
                  <button
                    type="button"
                    className={s.event}
                    key={p.id}
                    data-week-person={p.id}
                    data-current={p.id === person.id}
                    onClick={() => select(day, p.id)}
                    aria-expanded={selected === day && person.id === p.id}
                  >
                    {board.canManage && <strong>{p.name}</strong>}
                    {spans.map((span) => (
                      <span key={span.start} className={s.shiftTime}>
                        {times(span.start, span.end)}
                      </span>
                    ))}
                    {absences.map((a) => (
                      <span className={s.unavailable} key={a.id}>
                        عدم حضور • {times(a.start, a.end)}
                      </span>
                    ))}
                  </button>
                ))}
                {!entries.length && (
                  <button
                    className={s.emptyDay}
                    data-week-person={id}
                    data-current={id === person.id}
                    onClick={() => select(day, id)}
                  >
                    شیفتی ثبت نشده
                  </button>
                )}
              </div>
              <button
                className={s.disclose}
                aria-label={(selected === day ? 'بستن' : 'جزئیات') + ' ' + dateLabel(day)}
                aria-expanded={selected === day}
                onClick={() => select(day, selected === day ? person.id : id)}
              >
                {selected === day ? '−' : '‹'}
              </button>
            </div>
            {selected === day && (
              <section className={s.detail} aria-label={'جزئیات ' + dateLabel(day)}>
                {children}
              </section>
            )}
          </Fragment>
        )
      })}
    </section>
  )
}
