'use client'

import { useState, type MouseEvent } from 'react'
import { addMonths, fromJalali, jalaliMonthLength, JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDayLine } from '@/lib/tehran'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import styles from './monthCalendar.module.css'

const WEEKDAYS = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']

/** The key that opens a calendar sheet: Safari does not focus a tapped button, so focus it first
    (the sheet then gives focus back to it when it closes). */
export function openDatePicker(open: () => void) {
  return (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.focus({ preventScroll: true })
    open()
  }
}

/**
 * The one month calendar of the staff space (a sheet's body): the Jalali month with its two
 * arrows, a grid of days (today ringed, the chosen one lit) and a key back to today.
 * Days are Gregorian Tehran days (YYYY-MM-DD); `earliest`/`latest` close the days outside.
 */
export function MonthCalendar({
  day,
  today,
  earliest,
  latest,
  todayLabel = 'رفتن به امروز',
  onPick,
  className,
}: {
  day: string
  today: string
  earliest?: string
  latest?: string
  todayLabel?: string
  onPick: (day: string) => void
  className?: string
}) {
  const [month, setMonth] = useState(() => toJalali(day))
  const { jy, jm } = month
  const first = fromJalali({ jy, jm, jd: 1 })
  const offset = (new Date(first + 'T12:00Z').getUTCDay() + 1) % 7
  const previous = addMonths(jy, jm, -1)
  const next = addMonths(jy, jm, 1)
  const noPrevious = Boolean(earliest && fromJalali({ ...previous, jd: jalaliMonthLength(previous.jy, previous.jm) }) < earliest)
  const noNext = Boolean(latest && fromJalali({ ...next, jd: 1 }) > latest)
  const closed = (date: string) => Boolean((earliest && date < earliest) || (latest && date > latest))
  function move(delta: number) {
    setMonth((m) => ({ ...addMonths(m.jy, m.jm, delta), jd: 1 }))
  }
  return (
    <div className={[styles.calendar, className].filter(Boolean).join(' ')}>
      <div className={styles.head}>
        <Button surface="staff" tile round aria-label="ماه قبل" disabled={noPrevious} onClick={() => move(-1)}>
          <Icon name="chevronRight" size={18} stroke={2.2} />
        </Button>
        <strong aria-live="polite">
          {JALALI_MONTHS[jm - 1]} {toFaDigits(jy)}
        </strong>
        <Button surface="staff" tile round aria-label="ماه بعد" disabled={noNext} onClick={() => move(1)}>
          <Icon name="chevronLeft" size={18} stroke={2.2} />
        </Button>
      </div>
      <div className={styles.grid}>
        {WEEKDAYS.map((label) => (
          <span key={label} aria-hidden="true">
            {label}
          </span>
        ))}
        {Array.from({ length: jalaliMonthLength(jy, jm) }, (_, i) => {
          const date = fromJalali({ jy, jm, jd: i + 1 })
          return (
            <button
              type="button"
              key={date}
              className={styles.day}
              data-date={date}
              style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              aria-label={tehranDayLine(new Date(date + 'T12:00Z'))}
              aria-current={date === today ? 'date' : undefined}
              aria-pressed={date === day}
              disabled={closed(date)}
              onClick={() => onPick(date)}
            >
              {toFaDigits(i + 1)}
            </button>
          )
        })}
      </div>
      {!closed(today) && (
        <Button surface="staff" tile variant="quiet" className={styles.today} onClick={() => onPick(today)}>
          {todayLabel}
        </Button>
      )}
    </div>
  )
}
