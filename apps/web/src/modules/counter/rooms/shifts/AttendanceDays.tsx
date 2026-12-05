import { toFaDigits } from '@/lib/persian'
import { instant, moveDay } from '@/modules/shifts/time'
import type { Entry } from '@/modules/shifts/attendance/contract'
import { Dropdown } from '../menu/Dropdown'
import { AttendanceEntry } from './AttendanceEntry'
import { balance, dayLabel, elapsed, type Person } from './attendanceView'
import { dateLabel, duration, spanLabel } from './timelineLogic'
import s from './attendanceMonth.module.css'

const dayFilters = [
  { k: 'activity', label: 'دارای برنامه یا ثبت' },
  { k: 'all', label: 'همه روزهای بازه' },
  { k: 'recorded', label: 'دارای ثبت حضور' },
  { k: 'late', label: 'با تأخیر ورود' },
  { k: 'early', label: 'با خروج زودتر' },
  { k: 'earlyIn', label: 'با ورود زودتر' },
  { k: 'lateOut', label: 'با ماندن بعد از شیفت' },
  { k: 'unconfirmed', label: 'بدون حضور تأییدشده' },
] as const

export type DayFilter = typeof dayFilters[number]['k']

type Day = Person['daily'][number]

function matches(filter: DayFilter, day: Day, rows: Entry[]) {
  switch (filter) {
    case 'all': return true
    case 'activity': return rows.length > 0 || day.shifts.length > 0 || (day.targetMinutes ?? 0) > 0
    case 'recorded': return rows.some(row => row.status !== 'void')
    case 'late': return day.shifts.some(part => (part.arrivalMs ?? 0) > 0)
    case 'early': return day.shifts.some(part => (part.departureMs ?? 0) < 0)
    case 'earlyIn': return day.shifts.some(part => (part.arrivalMs ?? 0) < 0)
    case 'lateOut': return day.shifts.some(part => (part.departureMs ?? 0) > 0)
    case 'unconfirmed': return day.shifts.some(part => part.ended && !part.attended)
  }
}

function deviation(value: number | null, onTime: string, early: string, late: string) {
  if (value === null) return null
  if (value === 0) return onTime
  return elapsed(Math.abs(value)) + ' ' + (value < 0 ? early : late)
}

export function AttendanceDays({ person, filter, setFilter, review }: {
  person: Person
  filter: DayFilter
  setFilter: (filter: DayFilter) => void
  review?: (row: Entry) => void
}) {
  const visibleDays = [...person.daily].reverse().flatMap(day => {
    const start = instant(day.day + 'T00:00')
    const end = instant(moveDay(day.day, 1) + 'T00:00')
    const rows = person.entries.filter(entry =>
      Date.parse(entry.start) < end && (entry.end ? Date.parse(entry.end) > start : Date.parse(entry.start) >= start))
    return matches(filter, day, rows) ? [{ day, rows }] : []
  })
  return <section className={s.breakdown} aria-labelledby="work-days">
    <header className={s.panelHead}>
      <div>
        <h2 id="work-days" tabIndex={-1}>ریز کارکرد روزانه</h2>
        <p className={s.muted} aria-live="polite">{toFaDigits(visibleDays.length)} از {toFaDigits(person.daily.length)} روز</p>
      </div>
      <Dropdown label="نمایش روزها" look="key" prefix="نمایش روزها" value={filter}
        options={dayFilters.map(option => ({ ...option }))} onChange={value => setFilter(value as DayFilter)} />
    </header>
    {!visibleDays.length && <p className={s.empty}>
      {filter === 'activity' ? 'در این بازه شیفت، موظفی روزانه یا ثبت حضور وجود ندارد.' : 'روزی با این وضعیت در بازه انتخابی نیست.'}
    </p>}
    {visibleDays.map(({ day, rows }) => {
      const pending = rows.some(row => row.status === 'pending' && row.end)
      const missingExit = rows.some(row => row.status !== 'void' && !row.end)
      const withoutRecord = day.shifts.some(part => part.ended && !part.attended)
      const difference = day.targetMinutes === null ? null : day.workedMs - day.targetMinutes * 60_000
      return <details className={s.dayRow} key={day.day}>
        <summary className={s.dayHead}>
          <span className={s.dayIdentity}>
            <strong>{dateLabel(day.day)}</strong>
            {(pending || missingExit || withoutRecord) && <small>
              {[pending && 'در انتظار بررسی', missingExit && 'خروج ثبت نشده', withoutRecord && 'شیفت بدون حضور تأییدشده'].filter(Boolean).join('، ')}
            </small>}
          </span>
          <span className={s.dayTime}><small>کارکرد تأییدشده</small><b>{elapsed(day.workedMs)}</b></span>
          <span className={s.dayTime}><small>موظفی روز</small><b>{day.targetMinutes === null ? 'تعیین نشده' : duration(day.targetMinutes)}</b></span>
        </summary>
        <div className={s.dayBody}>
          {difference !== null && <p>اختلاف با موظفی • {balance(difference)}</p>}
          {day.shifts.length > 0 && <div className={s.dayShifts}>
            <h3>شیفت‌های برنامه‌ریزی‌شده</h3>
            {day.shifts.map(part => {
              const arrival = deviation(part.arrivalMs, 'ورود سر ساعت', 'ورود زودتر', 'تأخیر ورود')
              const departure = deviation(part.departureMs, 'خروج سر ساعت', 'خروج زودتر', 'ماندن بعد از شیفت')
              return <div key={part.start}>
                <b>{spanLabel(part)}</b>
                {(arrival || departure) && <span>{[arrival, departure].filter(Boolean).join(' • ')}</span>}
                {part.ended && !part.attended && <small>بدون حضور تأییدشده</small>}
              </div>
            })}
          </div>}
          {rows.length > 0 ? rows.map(row => <AttendanceEntry key={row.id} row={row} review={review} />)
            : <p className={s.muted}>برای {dayLabel(day.day)} رسید حضور ثبت نشده است.</p>}
        </div>
      </details>
    })}
  </section>
}
