import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import { instant, moveDay } from '@/modules/shifts/time'
import type { Entry, ReceiptPointer } from '@/modules/shifts/attendance/contract'
import type { AttendanceGap } from '@/modules/shifts/attendance/punctuality'
import { attendanceRecordState } from '@/modules/shifts/attendance/recordState'
import { Empty } from '@/ui/Empty'
import { Dropdown } from '@/ui/Dropdown'
import { Card } from '@/ui/Card'
import { AttendanceEntry } from './AttendanceEntry'
import { dayLabel, elapsed, type Person } from './attendanceView'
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
  { k: 'ambiguous', label: 'نیازمند تطبیق ساعت شیفت' },
  { k: 'withoutReceipt', label: 'بدون رسید هم‌زمان' },
  { k: 'unconfirmed', label: 'بدون حضور تأییدشده' },
] as const

const gapLabels: Record<AttendanceGap['reason'], string> = {
  'no-receipt': 'رسید هم‌زمان پیدا نشد',
  'pending': 'رسید هم‌زمان منتظر بررسی مدیر است.',
  'active': 'ورود در این بازه ثبت شده و نوبت هنوز باز است.',
  'missing-exit': 'ورود در این بازه ثبت شده و خروج ثبت نشده است.',
  'needs-match': 'تطبیق با ورود قبلی لازم است.',
  'void': 'رسید هم‌زمان باطل شده است.',
}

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
    case 'ambiguous': return day.shifts.some(part => part.arrivalAmbiguous || part.departureAmbiguous)
    case 'withoutReceipt': return day.shifts.some(part => part.gap?.reason === 'no-receipt')
    case 'unconfirmed': return day.shifts.some(part => part.ended && !part.attended)
  }
}

function deviation(value: number | null, onTime: string, early: string, late: string) {
  if (value === null) return null
  if (value === 0) return onTime
  return elapsed(Math.abs(value)) + ' ' + (value < 0 ? early : late)
}

export function AttendanceDays({ person, asOf, filter, setFilter, receiptDay, receiptId, receiptFocus, receiptHref, review, insights }: {
  person: Person
  asOf: number
  filter: DayFilter
  setFilter: (filter: DayFilter) => void
  receiptDay?: string
  receiptId?: number
  receiptFocus: number
  receiptHref: (row: ReceiptPointer) => string
  review?: (row: Entry) => void
  insights: ReactNode
}) {
  const receiptSummary = useRef<HTMLElement>(null)
  const receiptTarget = useRef<HTMLElement>(null)
  const handledReceipt = useRef<{ key: string; day: string; exact: boolean } | null>(null)
  const receiptDayKey = receiptDay ? [person.id, receiptDay].join('/') : ''
  const receiptKey = receiptDayKey ? [receiptDayKey, receiptId, receiptFocus].join('/') : ''
  const visibleDays = [...person.daily].reverse().flatMap(day => {
    const start = instant(day.day + 'T00:00')
    const end = instant(moveDay(day.day, 1) + 'T00:00')
    const rows = person.entries.filter(entry =>
      Date.parse(entry.start) < end && (entry.end ? Date.parse(entry.end) > start : Date.parse(entry.start) >= start))
    return matches(filter, day, rows) ? [{ day, rows, start, end }] : []
  })
  const targetDayVisible = visibleDays.some(({ day }) => day.day === receiptDay)
  useEffect(() => {
    if (!receiptKey) { handledReceipt.current = null; return }
    const summary = receiptSummary.current
    const handled = handledReceipt.current
    if (!targetDayVisible || !summary || handled?.key === receiptKey) return
    // A save can move the receipt out of this report. The new success link owns focus.
    if (!receiptId && handled?.day === receiptDayKey && handled.exact) return
    const day = summary.closest<HTMLDetailsElement>('details')
    if (day) day.open = true
    const exact = receiptTarget.current
    const target = exact ?? summary
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'instant' })
    handledReceipt.current = { key: receiptKey, day: receiptDayKey, exact: !!exact }
  }, [receiptDayKey, receiptId, receiptKey, targetDayVisible])
  return <Card as="section" className={s.breakdown} aria-labelledby="work-days">
    <header className={s.panelHead}>
      <div>
        <h2 id="work-days" tabIndex={-1}>کارکرد روزها</h2>
        <p className={s.muted} aria-live="polite">{toFaDigits(visibleDays.length)} روز در این فهرست</p>
      </div>
      <Dropdown label="نمایش روزها" look="key" prefix="نمایش روزها" value={filter}
        options={dayFilters.map(option => ({ ...option }))} onChange={value => setFilter(value as DayFilter)} />
    </header>
    {insights}
    {filter === 'withoutReceipt' && visibleDays.length > 0 && <p className={s.muted}>
      این فهرست روزهایی را نشان می‌دهد که برای دست‌کم یک بازه پایان‌یافته، رسید هم‌زمان پیدا نشده است.
    </p>}
    {!visibleDays.length && <Empty surface="staff" line className={s.empty}>
      {filter === 'activity' ? 'در این بازه هنوز شیفت، ساعت کاری یا ثبت حضوری برای نمایش نیست.' : 'روزی با این وضعیت در بازه انتخابی نیست.'}
    </Empty>}
    {visibleDays.map(({ day, rows, start, end }) => {
      const states = rows.map(row => attendanceRecordState(row, asOf))
      const pending = states.includes('pending')
      const missingExit = states.includes('missing-exit')
      const active = states.includes('active')
      const withoutRecord = day.shifts.some(part => part.ended && !part.attended)
      const withoutReceipt = matches('withoutReceipt', day, rows)
      const needsMatching = matches('ambiguous', day, rows)
      const difference = day.targetMinutes === null ? null : day.workedMs - day.targetMinutes * 60_000
      const comparison = difference === null ? null : difference === 0 ? 'برابر با ساعت کاری روز'
        : elapsed(Math.abs(difference)) + (difference < 0 ? ' کمتر از ساعت کاری روز' : ' بیشتر از ساعت کاری روز')
      const dayStatus = [active && 'در حال کار', pending && 'منتظر بررسی مدیر', missingExit && 'خروج ثبت نشده',
        needsMatching && 'نیازمند تطبیق ساعت شیفت',
        withoutReceipt ? gapLabels['no-receipt']
          : !active && !pending && !missingExit && withoutRecord && 'حضور برای شیفت تأیید نشده'].filter(Boolean).join('، ')
      const selected = day.day === receiptDay
      return <details className={s.dayRow} key={day.day} open={selected || undefined}>
        <summary className={s.dayHead} ref={selected ? receiptSummary : undefined}>
          <span className={s.dayIdentity}>
            <strong>{dateLabel(day.day)}</strong>
            {dayStatus && <small>{dayStatus}</small>}
          </span>
          <span className={s.dayTime}><b>{elapsed(day.workedMs)}</b><small>کار تأییدشده</small></span>
        </summary>
        <div className={s.dayBody}>
          <div className={s.dayExpected}>
            <span>ساعت کاری مورد انتظار <b>{day.targetMinutes === null ? 'تعیین نشده' : duration(day.targetMinutes)}</b></span>
            {comparison && <span>{day.provisional ? 'اختلاف موقت • ' + comparison : comparison}</span>}
          </div>
          {day.shifts.length > 0 && <div className={s.dayShifts}>
            <h3>شیفت‌های برنامه‌ریزی‌شده</h3>
            {day.shifts.map(part => {
              const gap = part.gap
              const arrival = deviation(part.arrivalMs, 'ورود سر ساعت', 'ورود زودتر', 'تأخیر ورود')
              const departure = deviation(part.departureMs, 'خروج سر ساعت', 'خروج زودتر', 'ماندن بعد از شیفت')
              const ambiguous = part.arrivalAmbiguous && part.departureAmbiguous ? 'ورود و خروج'
                : part.arrivalAmbiguous ? 'ورود' : part.departureAmbiguous ? 'خروج' : null
              return <div key={part.start}>
                <b>{spanLabel(part)}</b>
                {(arrival || departure) && <span>{[arrival, departure].filter(Boolean).join(' • ')}</span>}
                {part.coveredMs > 0 && part.coveredMs < part.plannedMs && <span>
                  حضور تأییدشده در این بازه • {elapsed(part.coveredMs)} از {elapsed(part.plannedMs)}
                </span>}
                {ambiguous && <small>تطبیق ساعت {ambiguous} با این شیفت نیاز به بررسی دارد.</small>}
                {gap && <div className={s.gapDetails}>
                  <small>{gapLabels[gap.reason]}</small>
                  {'receipt' in gap && <Link className={s.gapReceipt} href={receiptHref(gap.receipt)} scroll={false}
                    aria-description={spanLabel(part)} onNavigate={event => {
                      const target = receiptTarget.current
                      if (gap.receipt.id === receiptId && target) {
                        event.preventDefault()
                        target.focus({ preventScroll: true })
                        target.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'instant' })
                      }
                    }}>دیدن رسید</Link>}
                </div>}
              </div>
            })}
          </div>}
          {rows.length > 0 ? rows.map(row => {
            const arrival = Date.parse(row.start)
            const departure = row.end ? Date.parse(row.end) : arrival
            const dayPortion = row.status === 'approved' && (arrival < start || departure > end)
              ? Math.min(departure, end) - Math.max(arrival, start)
              : undefined
            return <AttendanceEntry key={row.id} row={row} asOf={asOf} review={review} dayPortion={dayPortion}
              target={selected && row.id === receiptId ? receiptTarget : undefined} />
          })
            : <p className={s.muted}>برای {dayLabel(day.day)} رسید حضور ثبت نشده است.</p>}
        </div>
      </details>
    })}
  </Card>
}
