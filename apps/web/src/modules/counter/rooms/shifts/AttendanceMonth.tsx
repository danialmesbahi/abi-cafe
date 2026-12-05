'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { addMonths, JALALI_MONTHS } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { instant, moveDay } from '@/modules/shifts/time'
import type { Entry } from '@/modules/shifts/attendance/contract'
import { AttendanceEntry } from './AttendanceEntry'
import { AttendanceForms, type Editor } from './AttendanceForms'
import {
  balance,
  dayLabel,
  elapsed,
  monthBalance,
  type BalanceSummary,
  type Clock,
  type Person,
  type Plans,
  type Queue,
} from './attendanceView'
import { duration } from './timelineLogic'
import s from './attendance.module.css'

type Props = {
  today: string
  clock: Clock
  person: Person
  people: (Pick<Person, 'id' | 'name'> & BalanceSummary)[]
  plans: Plans
  month: { jy: number; jm: number; start: string; end: string; through: string }
  queue: Queue
  setupLocation: boolean
  queuePage: number
}

export function AttendanceMonth({ today, clock, person, people, plans, month, queue, queuePage, setupLocation }: Props) {
  const router = useRouter()
  const [editor, setEditor] = useState<Editor | null>(() => setupLocation ? {kind:'fence',site:clock.site} : null)
  const [dayFilter,setDayFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const [refreshing, startRefresh] = useTransition()
  const manage = clock.canManage && !clock.readOnly && !refreshing
  const headline = monthBalance(person, month, today)
  const monthName = JALALI_MONTHS[month.jm - 1] + ' ' + toFaDigits(month.jy)
  const visibleDays = person.daily.slice().reverse().map(day => {
    const start = instant(day.day + 'T00:00')
    const end = instant(moveDay(day.day, 1) + 'T00:00')
    const rows = person.entries.filter(e => Date.parse(e.start) < end && (e.end ? Date.parse(e.end) > start : Date.parse(e.start) >= start))
    return {day,rows}
  }).filter(({day,rows}) => {
    if (dayFilter === 'recorded') return rows.some(row => row.status !== 'void')
    if (dayFilter === 'late') return day.shifts.some(part => (part.arrivalMs ?? 0) > 0)
    if (dayFilter === 'early') return day.shifts.some(part => (part.departureMs ?? 0) < 0)
    return true
  })
  function href(delta = 0, member = person.id, through = month.through, page = queuePage) {
    const { jy, jm } = addMonths(month.jy, month.jm, delta)
    const query = new URLSearchParams({
      view: 'month',
      month: jy + '-' + jm,
      person: String(member),
      queue: String(page),
    })
    if (!delta) query.set('through', through)
    return '/counter/shifts?' + query
  }
  function review(row: Entry) {
    const name = people.find((p) => p.id === row.personId)?.name ?? person.name
    setEditor({ kind: 'review', row, name })
  }
  return (
    <div className={s.desk}>
      <div className={s.bar}>
        <h2>{clock.canManage ? 'کارکرد همکاران' : 'کارکرد من'}</h2>
        <div className={s.controls}>
          <Link href={href(-1)} aria-label="ماه قبل">
            ›
          </Link>
          <b>{monthName}</b>
          {month.end < today && (
            <Link href={href(1)} aria-label="ماه بعد">
              ‹
            </Link>
          )}
        </div>
      </div>
      <div className={s.filters}>
        {clock.canManage && (
          <label>
            همکار
            <select
              aria-label="همکار"
              value={person.id}
              onChange={(e) => router.push(href(0, Number(e.target.value)), { scroll: false })}
            >
              {people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          تا تاریخ
          <select
            aria-label="تا تاریخ"
            value={month.through}
            onChange={(e) => router.push(href(0, person.id, e.target.value), { scroll: false })}
          >
            {Array.from({ length: 31 }, (_, i) => moveDay(month.start, i))
              .filter((day) => day <= month.end && day <= today)
              .map((day) => (
                <option key={day} value={day}>
                  {dayLabel(day)}
                </option>
              ))}
          </select>
        </label>
      </div>
      <div className={s.grid}>
        <section className={s.ticket}>
          <header>
            <i className={s.mark} aria-hidden="true">
              {person.name.slice(0, 1)}
            </i>
            <b>برگ کارکرد {person.name}</b>
            <span>{monthName}</span>
          </header>
          <div className={s.body}>
            <h2><span className={s.balancePeriod}>کارکرد تأییدشده تا {dayLabel(month.through)}</span>{elapsed(person.workedMs)}</h2>
            <p>موظفی دوره • {person.balanceMs === null ? 'تعیین نشده' : duration(person.targetMinutes)}</p>
            <p>{headline.period} • {headline.amount}</p>
          </div>
          <footer>{person.missingPlanDays > 0
              ? toFaDigits(person.missingPlanDays) + ' روز این دوره هنوز موظفی ندارد.'
              : 'موظفی همه روزهای دوره مشخص است.'}</footer>
        </section>
        <section className={s.panel}>
          <h2>کارکرد این ماه</h2>
          <dl className={s.metrics}>
            {([
              ['اضافه‌کاری', elapsed(person.overtimeMs)], ['کسری کار', elapsed(person.shortageMs)],
              ['تأخیر ورود', elapsed(person.deviations.lateIn)], ['ورود زودتر', elapsed(person.deviations.earlyIn)],
              ['خروج زودتر', elapsed(person.deviations.earlyOut)], ['ماندن بعد از شیفت', elapsed(person.deviations.lateOut)]
            ] as const).map(([name,value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
          </dl>
          <details className={s.exceptions}><summary>وضعیت ثبت‌ها</summary>
            <p>بازه پایان‌یافته بدون حضور تأییدشده • {toFaDigits(person.deviations.withoutRecord)}</p>
            <p>نوبت در انتظار بررسی • {toFaDigits(person.pendingCount)}</p>
            <p>ورود بی‌خروج • {toFaDigits(person.incompleteCount)}</p>
          </details>
          {manage && (
            <div className={s.controls}>
              <button onClick={() => setEditor({ kind: 'plan', id: person.id, name: person.name, plans })}>
                تنظیم موظفی
              </button>
              <button onClick={() => setEditor({ kind: 'fence', site: clock.site })}>محدوده محل کافه</button>
            </div>
          )}
          {clock.readOnly && <p>دفتر فقط خواندنی است.</p>}
        </section>
      </div>
      <p className={s.message} role="status">
        {notice}
      </p>
      {clock.canManage && (
        <details className={s.panel}>
          <summary>مانده همه همکاران تا {dayLabel(month.through)}</summary>
          {people.map((p) => {
            const row = monthBalance(p, month, today)
            return (
              <Link className={s.teamRow} href={href(0, p.id)} key={p.id} scroll={false}>
                <b>{p.name}</b>
                <span>
                  {row.period} • {row.amount}
                </span>
              </Link>
            )
          })}
        </details>
      )}
      <section className={s.panel}>
        <h2>{clock.canManage ? 'صف بررسی تیم' : 'پیگیری نوبت‌های من'}</h2>
        <small>نوبت‌های باز و در انتظار بررسی از همه ماه‌ها</small>
        {!queue.entries.length && <p>نوبتی در صف نیست.</p>}
        {queue.entries.map((row) => (
          <AttendanceEntry
            key={row.id}
            row={row}
            name={people.find((p) => p.id === row.personId)?.name}
            review={manage ? review : undefined}
          />
        ))}
        <div className={s.controls}>
          {queuePage > 1 && <Link href={href(0, person.id, month.through, queuePage - 1)}>صفحه قبل صف</Link>}
          {queue.nextPage && <Link href={href(0, person.id, month.through, queue.nextPage)}>ادامه صف</Link>}
        </div>
      </section>
      <section className={s.panel}>
        <h2>ریز کارکرد روزانه</h2>
        <div className={s.filters}><label>نمایش روزها<select value={dayFilter} onChange={e=>setDayFilter(e.target.value)}>
          <option value="all">همه روزها</option><option value="recorded">دارای ثبت حضور</option>
          <option value="late">با تأخیر ورود</option><option value="early">با خروج زودتر</option>
        </select></label></div>
        {!visibleDays.length && <p>روزی با این وضعیت در بازه انتخابی نیست.</p>}
        {visibleDays.map(({day:d,rows}) => {
            return (
              <details className={s.day} key={person.id + '-' + d.day}>
                <summary>
                  <b>{dayLabel(d.day)}</b>
                  <span>{balance(d.targetMinutes === null ? null : d.workedMs - d.targetMinutes * 60000)}</span>
                  {rows.some((row) => row.status !== 'void' && !row.end) && <small> • خروج ناقص</small>}
                  {rows.some((row) => row.status === 'pending' && row.end) && <small> • در انتظار بررسی</small>}
                </summary>
                <p>
                  کارکرد تأییدشده • {elapsed(d.workedMs)} • موظفی •{' '}
                  {d.targetMinutes === null ? 'تعیین نشده' : duration(d.targetMinutes)}
                </p>
                {d.shifts.map(part => <p key={part.start}>
                  شیفت {toFaDigits(part.start.slice(11))} تا {toFaDigits(part.end.slice(11))}
                  {part.end.slice(0, 10) !== d.day && ' روز بعد'}
                  {part.arrivalMs !== null && ' • ' + (part.arrivalMs === 0 ? 'ورود سر ساعت' : elapsed(Math.abs(part.arrivalMs)) + (part.arrivalMs > 0 ? ' تأخیر ورود' : ' ورود زودتر'))}
                  {part.departureMs !== null && ' • ' + (part.departureMs === 0 ? 'خروج سر ساعت' : elapsed(Math.abs(part.departureMs)) + (part.departureMs < 0 ? ' خروج زودتر' : ' ماندن بعد از شیفت'))}
                  {part.ended && !part.attended && ' • بدون حضور تأییدشده'}
                </p>)}
                {rows.map((row) => (
                  <AttendanceEntry key={row.id} row={row} review={manage ? review : undefined} />
                ))}
                {!rows.length && <small>نوبتی ثبت نشده است.</small>}
              </details>
            )
          })}
      </section>
      {editor && (
        <AttendanceForms
          editor={editor}
          today={today}
          close={() => setEditor(null)}
          saved={(msg) => {
            setNotice(msg)
            setEditor(null)
            startRefresh(() => router.refresh())
          }}
        />
      )}
    </div>
  )
}
