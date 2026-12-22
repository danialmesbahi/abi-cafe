import Link from 'next/link'
import { PersonButton } from '../../people/PersonSheet'
import pp from '../../people/people.module.css'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { formatWeekday, toFaDigits } from '@/lib/persian'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Card } from '@/ui/Card'
import { shiftWorkspaceHref } from './calendarContext'
import { MyPersonPicker } from './MyPersonPicker'
import type { DayPiece, MyScheduleVM } from './myScheduleData'
import { duration } from './timelineLogic'
import m from './attendanceMonth.module.css'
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
 * «هفته و ماه من»: laid out like «کارکرد ماه», with nothing of its own but the days. The same workbook
 * card (a stepper strip, a display title, the tally panel), then the week as seven rows of the team
 * report, each with the day's hours on a tide line under one shared midnight-to-midnight ruler, or the
 * Jalali month as a seven-column grid. Every day opens the shift calendar on that day.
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

  const range = `از ${jDay(first)} ${JALALI_MONTHS[toJalali(first).jm - 1]} تا ${jDay(last)} ${JALALI_MONTHS[toJalali(last).jm - 1]}`
  const mine = v.person.id === v.meId
  const stats = [
    { label: 'ساعت کار', value: hours(v.totals.minutes) },
    { label: 'شیفت', value: toFaDigits(v.totals.shifts) },
    { label: 'روز کاری', value: toFaDigits(v.totals.days) },
    ...(v.totals.absences > 0 ? [{ label: 'عدم حضور', value: toFaDigits(v.totals.absences), tone: 'absence' }] : []),
  ]

  return (
    <div className={s.room}>
      <nav className={m.sections} aria-label="بازه برنامه">
        <Link href={href({ span: 'week' })} aria-current={v.span === 'week' ? 'page' : undefined} scroll={false}>هفته</Link>
        <Link href={href({ span: 'month' })} aria-current={v.span === 'month' ? 'page' : undefined} scroll={false}>ماه</Link>
      </nav>

      <Card as="section" className={m.workbook} aria-labelledby="my-schedule-title">
        <div className={m.filters} role="group" aria-label={v.span === 'week' ? 'هفته برنامه' : 'ماه برنامه'}>
          <div className={m.monthStep}>
            <Button surface="staff" tile href={href({ at: v.prev })} scroll={false}
              aria-label={v.span === 'week' ? 'هفته قبل' : 'ماه قبل'} title={v.span === 'week' ? 'هفته قبل' : 'ماه قبل'}>
              <Icon name="chevronRight" size={18} stroke={2.2} />
            </Button>
            <strong>{title}</strong>
            <Button surface="staff" tile href={href({ at: v.next })} scroll={false}
              aria-label={v.span === 'week' ? 'هفته بعد' : 'ماه بعد'} title={v.span === 'week' ? 'هفته بعد' : 'ماه بعد'}>
              <Icon name="chevronLeft" size={18} stroke={2.2} />
            </Button>
            {!holdsToday && <Button surface="staff" tile className={s.today} href={href({ at: today })} scroll={false}>امروز</Button>}
          </div>
          {own && <MyPersonPicker people={v.people} current={v.person.id} hrefFor={pickerHrefs} />}
        </div>

        <div className={m.summary}>
          <div className={m.panelHead}>
            <div>
              <h2 id="my-schedule-title">
                {mine ? 'برنامه من' : <>برنامه <PersonButton person={{ id: v.person.id, name: v.person.name }} className={pp.name44}>{v.person.name}</PersonButton></>}
              </h2>
              <p className={m.muted}>{range} • به وقت تهران</p>
            </div>
          </div>
          <dl className={m.totals + ' ' + s.totals} data-count={stats.length}>
            {stats.map((t) => <div key={t.label} data-tone={t.tone}><dt>{t.label}</dt><dd>{t.value}</dd></div>)}
          </dl>

          {v.span === 'week' ? (
            <div className={s.week}>
              {/* the hours the tide lines share: midnight at the start, as in the shift calendar */}
              <div className={s.scale} aria-hidden="true">
                <span />
                <span className={s.ruler}>
                  {[0, 6, 12, 18, 24].map((h) => <i key={h} style={{ insetInlineStart: `${(h / 24) * 100}%` }}>{toFaDigits(h)}</i>)}
                </span>
              </div>
              <ol className={s.days}>
                {v.days.map((day, i) => {
                  const pieces = v.byDay[day] ?? []
                  const shiftMinutes = pieces.filter((p) => p.kind === 'shift').reduce((n, p) => n + p.minutes, 0)
                  return (
                    <li key={day} data-today={day === today || undefined} data-rest={!pieces.length || undefined}>
                      <Link href={dayHref(day)} className={s.dayLink} aria-label={`${WEEKDAYS[i]} ${jDay(day)} ${JALALI_MONTHS[toJalali(day).jm - 1]}: ${pieces.length ? pieces.map((p) => (p.kind === 'shift' ? 'شیفت ' : 'عدم حضور ') + say(p)).join('، ') : 'بدون شیفت'}`}>
                        <span className={s.dayName}>
                          <b>{WEEKDAYS[i]}</b>
                          <small>{jDay(day)} {JALALI_MONTHS[toJalali(day).jm - 1]}</small>
                          {day === today && <em>امروز</em>}
                        </span>
                        <span className={s.dayBody}>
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
                          <span className={s.tide} aria-hidden="true">
                            {[6, 12, 18].map((h) => <i key={h} className={s.tick} style={{ insetInlineStart: `${(h / 24) * 100}%` }} />)}
                            {pieces.map((p) => (
                              <i key={p.key} className={s.block} data-kind={p.kind} style={{
                                insetInlineStart: `${(minuteOf(p.start) / 1440) * 100}%`,
                                inlineSize: `${Math.max(1.5, (p.minutes / 1440) * 100)}%`,
                              }} />
                            ))}
                          </span>
                        </span>
                        {shiftMinutes > 0 && <span className={s.dayTotal}>{duration(shiftMinutes)}</span>}
                        <span className={s.go}><Icon name="chevronLeft" size={18} stroke={2.2} /></span>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </div>
          ) : (
            <div className={s.month}>
              <div className={s.monthHead} aria-hidden="true">{SHORT.map((d) => <span key={d}>{d}</span>)}</div>
              <ol className={s.monthGrid}>
                {Array.from({ length: v.lead }, (_, i) => <li key={'lead' + i} aria-hidden="true" />)}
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
                            <span dir="rtl" className={s.chipTime}>{p.allDay ? 'تمام روز' : <><span>{hourOf(p.whole.start)}</span><span className={s.dash}>–</span><span>{hourOf(p.whole.end)}</span></>}</span>
                          </span>
                        ))}
                        {chips(pieces).length > 2 && <span className={s.more}>+{toFaDigits(chips(pieces).length - 2)}</span>}
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}
        </div>

        <p className={s.legend}>
          <span data-kind="shift">شیفت</span>
          <span data-kind="absence">عدم حضور</span>
          <span>روی هر روز بزن تا در تقویم شیفت‌ها باز شود.</span>
        </p>
      </Card>
    </div>
  )
}
