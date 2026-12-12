import Link from 'next/link'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { formatWeekday, toFaDigits } from '@/lib/persian'
import { shiftWorkspaceHref } from './calendarContext'
import { MyPersonPicker } from './MyPersonPicker'
import type { DayPiece, MyScheduleVM } from './mySchedule'
import { duration } from './timelineLogic'
import s from './mySchedule.module.css'

const WEEKDAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'] as const
const SHORT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] as const

const time = (stamp: string) => toFaDigits(stamp.slice(11, 16))
/** what a piece says: its own hours, an overnight shift's real end, or a whole day away */
const say = (p: DayPiece) => p.allDay ? 'تمام روز'
  : p.fromYesterday ? 'تا ' + time(p.whole.end)
  : time(p.start) + ' تا ' + time(p.whole.end)
const minuteOf = (stamp: string) => Number(stamp.slice(11, 13)) * 60 + Number(stamp.slice(14, 16))
const hours = (minutes: number) => {
  const h = Math.floor(minutes / 60), m = minutes % 60
  return toFaDigits(h) + (m ? ':' + toFaDigits(String(m).padStart(2, '0')) : '')
}
const chips = (pieces: DayPiece[]) => pieces.filter((p) => !p.fromYesterday || p.allDay)
/** «۹» for 09:00, «۰:۳۰» for half past midnight: short enough for a month cell */
const hourOf = (stamp: string) => {
  const h = Number(stamp.slice(11, 13)), m = stamp.slice(14, 16)
  return toFaDigits(m === '00' ? String(h) : h + ':' + m)
}
const jDay = (day: string) => toFaDigits(toJalali(day).jd)
const dayName = (day: string) => formatWeekday(day + 'T12:00:00Z')

/**
 * «هفته و ماه من»: a pocket roster. The week is seven lines of one page, each with the day's hours drawn
 * on a thin tide line from midnight to midnight; the month is the Jalali month on one card. Every day
 * opens the shift calendar on that day.
 */
export function MySchedule({ schedule: v, today }: { schedule: MyScheduleVM; today: string }) {
  const href = (patch: Partial<{ span: string; at: string; person: number }>) => {
    const q = new URLSearchParams({ view: 'mine', span: patch.span ?? v.span, at: patch.at ?? v.at })
    const person = patch.person ?? v.person.id
    if (v.canManage) q.set('person', String(person))
    return shiftWorkspaceHref(q)
  }
  const dayHref = (day: string) => {
    const q = new URLSearchParams({ day })
    if (v.canManage) q.set('person', String(v.person.id))
    return shiftWorkspaceHref(q)
  }
  const first = v.days[0]!, last = v.days[v.days.length - 1]!
  const title = v.span === 'month'
    ? `${JALALI_MONTHS[v.jm - 1]} ${toFaDigits(v.jy)}`
    : `${jDay(first)} ${toJalali(first).jm !== toJalali(last).jm ? JALALI_MONTHS[toJalali(first).jm - 1] + ' ' : ''}تا ${jDay(last)} ${JALALI_MONTHS[toJalali(last).jm - 1]}`
  const holdsToday = today >= first && today <= last
  const own = v.canManage && v.people.length > 1
  const pickerHrefs = Object.fromEntries(v.people.map((p) => [p.id, href({ person: p.id })]))

  return (
    <section className={s.room} aria-labelledby="my-schedule-title">
      <header className={s.bar}>
        <nav className={s.span} aria-label="بازه">
          <Link href={href({ span: 'week' })} aria-current={v.span === 'week' ? 'page' : undefined} scroll={false}>هفته</Link>
          <Link href={href({ span: 'month' })} aria-current={v.span === 'month' ? 'page' : undefined} scroll={false}>ماه</Link>
        </nav>
        <div className={s.walk}>
          <Link className={s.step} href={href({ at: v.prev })} aria-label={v.span === 'week' ? 'هفته قبل' : 'ماه قبل'} scroll={false}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </Link>
          <h2 id="my-schedule-title">{title}</h2>
          <Link className={s.step} href={href({ at: v.next })} aria-label={v.span === 'week' ? 'هفته بعد' : 'ماه بعد'} scroll={false}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
          </Link>
          {!holdsToday && <Link className={s.today} href={href({ at: today })} scroll={false}>امروز</Link>}
        </div>
        {own && <MyPersonPicker people={v.people} current={v.person.id} hrefFor={pickerHrefs} />}
      </header>

      <dl className={s.totals}>
        <div><dt>ساعت کار</dt><dd>{hours(v.totals.minutes)}</dd></div>
        <div><dt>شیفت</dt><dd>{toFaDigits(v.totals.shifts)}</dd></div>
        <div><dt>روز کاری</dt><dd>{toFaDigits(v.totals.days)}</dd></div>
        {v.totals.absences > 0 && <div data-tone="absence"><dt>عدم حضور</dt><dd>{toFaDigits(v.totals.absences)}</dd></div>}
      </dl>

      {v.span === 'week' ? (
        <ol className={s.week}>
          {v.days.map((day, i) => {
            const pieces = v.byDay[day] ?? []
            const shiftMinutes = pieces.filter((p) => p.kind === 'shift').reduce((n, p) => n + p.minutes, 0)
            return (
              <li key={day} className={s.dayRow} data-today={day === today || undefined} data-rest={!pieces.length || undefined}>
                <Link href={dayHref(day)} className={s.dayLink} aria-label={`${WEEKDAYS[i]} ${jDay(day)} ${JALALI_MONTHS[toJalali(day).jm - 1]}: ${pieces.length ? pieces.map((p) => (p.kind === 'shift' ? 'شیفت ' : 'عدم حضور ') + say(p)).join('، ') : 'بدون شیفت'}`}>
                  <span className={s.dayName}>
                    <b>{WEEKDAYS[i]}</b>
                    <small>{jDay(day)} {JALALI_MONTHS[toJalali(day).jm - 1]}{day === today ? ' • امروز' : ''}</small>
                  </span>
                  <span className={s.dayBody}>
                    <span className={s.tide} aria-hidden="true">
                      {[6, 12, 18].map((h) => <i key={h} className={s.tick} style={{ insetInlineStart: `${(h / 24) * 100}%` }} />)}
                      {pieces.map((p) => (
                        <i key={p.key} className={s.block} data-kind={p.kind} style={{
                          insetInlineStart: `${(minuteOf(p.start) / 1440) * 100}%`,
                          inlineSize: `${Math.max(1.5, (p.minutes / 1440) * 100)}%`,
                        }} />
                      ))}
                    </span>
                    <span className={s.pieces}>
                      {pieces.length ? pieces.map((p) => (
                        <span key={p.key} className={s.piece} data-kind={p.kind}>
                          {p.kind === 'absence' && <em>عدم حضور</em>}
                          {p.fromYesterday && !p.allDay && <small>ادامه شیفت دیروز</small>}
                          <bdi>{say(p)}</bdi>
                          {p.intoTomorrow && !p.allDay && <small>پایان فردا</small>}
                        </span>
                      )) : <span className={s.rest}>بدون شیفت</span>}
                    </span>
                  </span>
                  {shiftMinutes > 0 && <span className={s.dayTotal}>{duration(shiftMinutes)}</span>}
                </Link>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className={s.month}>
          <div className={s.monthHead} aria-hidden="true">{SHORT.map((d) => <span key={d}>{d}</span>)}</div>
          <ol className={s.monthGrid}>
            {Array.from({ length: v.lead }, (_, i) => <li key={'lead' + i} className={s.pad} aria-hidden="true" />)}
            {v.days.map((day) => {
              const pieces = v.byDay[day] ?? []
              const label = `${dayName(day)} ${jDay(day)}: ${pieces.length ? pieces.map((p) => (p.kind === 'shift' ? 'شیفت ' : 'عدم حضور ') + say(p)).join('، ') : 'بدون شیفت'}`
              return (
                <li key={day} className={s.cell} data-today={day === today || undefined} data-work={pieces.some((p) => p.kind === 'shift') || undefined}
                  data-away={pieces.some((p) => p.kind === 'absence') || undefined}>
                  <Link href={dayHref(day)} aria-label={label}>
                    <span className={s.num}>{jDay(day)}</span>
                    {/* a night shift's tail after midnight stays with the day it started on */}
                    {chips(pieces).slice(0, 2).map((p) => (
                      <span key={p.key} className={s.chip} data-kind={p.kind}>
                        <span dir="rtl">{p.allDay ? 'تمام روز' : hourOf(p.whole.start) + '–' + hourOf(p.whole.end)}</span>
                      </span>
                    ))}
                    {chips(pieces).length > 2 && <span className={s.more}>+{toFaDigits(chips(pieces).length - 2)}</span>}
                  </Link>
                </li>
              )
            })}
          </ol>
          <p className={s.legend}>
            <span data-kind="shift">شیفت</span>
            <span data-kind="absence">عدم حضور</span>
            <span>روی هر روز بزن تا در تقویم باز شود.</span>
          </p>
        </div>
      )}
    </section>
  )
}
