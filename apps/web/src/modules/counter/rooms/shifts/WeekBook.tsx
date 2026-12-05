import { Fragment, type ReactNode } from 'react'
import type { ShiftBoard, Span } from '@/modules/shifts/contract'
import { minutesIn, overlaps } from '@/modules/shifts/time'
import { clock, dateLabel, dayWindow, duration, offset } from './timelineLogic'
import counter from '../../components/counter.module.css'
import styles from './shifts.module.css'

export const shortDate = (date: string) => new Intl.DateTimeFormat('fa-IR', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T12:00Z'))
const weekday = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: 'UTC' })
type Person = ShiftBoard['people'][number]
type Props = {
  board: ShiftBoard; today: string; selected: string | null; person: Person; picker: ReactNode
  select: (day: string, id: number) => void; choose: (id: number) => void; requests: () => void; children: ReactNode
}

function DayHours({ spans, day }: { spans: Span[]; day: string }) {
  if (!spans.length) return <span className={styles.free}>روز آزاد</span>
  const window = dayWindow(day)
  let free = 0
  return <>
    {spans.map((s, i) => {
      const gap = i && spans[i - 1].end < s.start
      if (gap) free += minutesIn({start:spans[i - 1].end, end:s.start}, window)
      return <span className={styles.hours} key={s.start}>
        {gap ? <small>برگشت </small> : null}{s.start < window.start && <small>ادامه از دیشب </small>}
        <bdi>{s.start < window.start ? '۰۰:۰۰' : clock(s.start)}</bdi> تا <bdi>{s.end >= window.end ? '۲۴:۰۰' : clock(s.end)}</bdi>
      </span>
    })}
    {free > 0 && <small className={styles.breakSum}>فاصله {duration(free)} • جمع {duration(spans.reduce((n, s) => n + minutesIn(s, window), 0))}</small>}
    <span className={styles.miniDay} aria-hidden="true">{spans.map(s => {
      const start = Math.max(0, offset(day, s.start)), end = Math.min(1440, offset(day, s.end))
      return <i key={s.start} style={{insetInlineStart:(start / 14.4) + '%', inlineSize:((end - start) / 14.4) + '%'}} />
    })}</span>
  </>
}

export function WeekBook({ board, today, selected, person, picker, select, choose, requests, children }: Props) {
  const schedules = new Map<number, Span[]>()
  for (const s of board.shifts) schedules.set(s.personId, [...(schedules.get(s.personId) ?? []), ...s.segments])
  for (const spans of schedules.values()) spans.sort((a,b) => a.start.localeCompare(b.start))
  const waiting = board.absences.filter(a => !a.rejection).length
  return <section className={styles.weekBook} aria-label="دفتر هفته">
    <header className={styles.weekHead}>
      <h2>{board.canManage ? 'برنامه تیم' : 'برنامه من • ' + person.name}</h2>
      <button className={counter.cBtn} onClick={requests}>درخواست‌ها{waiting ? ' (' + waiting.toLocaleString('fa-IR') + ')' : ''}</button>
    </header>
    {picker}
    <div className={styles.weekColumns}><span>روز</span><div className={styles.staffColumns}>
      {board.people.map(p => {
        const total = duration(board.minutes.filter(m => m.personId === p.id).reduce((n,m) => n + m.minutes, 0))
        return <div key={p.id} data-week-person={p.id} data-current={p.id === person.id}>
          {board.canManage ? <button className={counter.cBtn} aria-pressed={p.id === person.id} onClick={() => choose(p.id)}>{p.name}</button> : <b>{p.name}</b>}
          <small>جمع هفته {total}</small>
        </div>
      })}
    </div><span /></div>
    {board.days.map(day => {
      const window = dayWindow(day)
      return <Fragment key={day}>
        <button type="button" className={styles.weekRow} data-week-day={day} aria-expanded={selected === day}
          data-today={today === day || undefined} onClick={e => {
            const cell = (e.target as Element).closest<HTMLElement>('[data-week-person]')
            select(day, cell ? Number(cell.dataset.weekPerson) : person.id)
          }}>
          <span className={styles.dayName}><b>{weekday.format(new Date(day + 'T12:00Z'))}</b><small>{shortDate(day)}{today === day ? ' • امروز' : ''}</small></span>
          <span className={styles.staffColumns}>{board.people.map(p => <span className={styles.cell} key={p.id}
            data-week-person={p.id} data-current={p.id === person.id}>
            <span className="sr-only">{p.name}، </span>
            <DayHours day={day} spans={(schedules.get(p.id) ?? []).filter(s => overlaps(s, window))} />
          </span>)}</span>
          <span className={styles.chevron} aria-hidden="true">{selected === day ? '−' : '⌄'}</span>
        </button>
        {selected === day && <section className={styles.dayDetail} aria-label={'جزئیات ' + dateLabel(day)}>{children}</section>}
      </Fragment>
    })}
  </section>
}
