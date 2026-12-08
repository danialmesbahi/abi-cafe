'use client'

import { useState } from 'react'
import { addMonths, fromJalali, JALALI_MONTHS, jalaliMonthLength, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDayLine } from '@/lib/tehran'
import styles from './tasks.module.css'

export function TaskDatePicker({ day, today, earliest, latest, onPick }: {
  day: string
  today: string
  earliest?: string
  latest?: string
  onPick: (day: string) => void
}) {
  const [month, setMonth] = useState(() => toJalali(day))
  const { jy, jm } = month
  const first = fromJalali({ jy, jm, jd: 1 })
  const next = addMonths(jy, jm, 1)
  const nextDay = fromJalali({ ...next, jd: 1 })
  const previous = addMonths(jy, jm, -1)
  const previousEnd = fromJalali({ ...previous, jd: jalaliMonthLength(previous.jy, previous.jm) })
  const offset = (new Date(first + 'T12:00Z').getUTCDay() + 1) % 7
  function navigate(change: number) {
    setMonth({ ...addMonths(jy, jm, change), jd: 1 })
  }
  return (
    <div className={styles.dateCalendar}>
      <div className={styles.dateCalendarHead}>
        <button type="button" className={styles.dateBtn} aria-label="ماه قبل" disabled={Boolean(earliest && previousEnd < earliest)} onClick={() => navigate(-1)}>‹</button>
        <strong aria-live="polite">{JALALI_MONTHS[jm - 1]} {toFaDigits(jy)}</strong>
        <button type="button" className={styles.dateBtn} aria-label="ماه بعد" disabled={Boolean(latest && nextDay > latest)} onClick={() => navigate(1)}>›</button>
      </div>
      <div className={styles.dateCalendarGrid}>
        {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((label) => <span key={label} aria-hidden="true">{label}</span>)}
        {Array.from({ length: jalaliMonthLength(jy, jm) }, (_, index) => {
          const jd = index + 1
          const date = fromJalali({ jy, jm, jd })
          return (
            <button type="button" key={date} className={styles.dateBtn} aria-label={tehranDayLine(new Date(date + 'T12:00Z'))}
              aria-current={date === today ? 'date' : undefined} aria-pressed={date === day} disabled={Boolean((earliest && date < earliest) || (latest && date > latest))}
              style={index === 0 ? { gridColumnStart: offset + 1 } : undefined} onClick={() => onPick(date)}>
              {toFaDigits(jd)}
            </button>
          )
        })}
      </div>
      {day !== today && <button type="button" className={styles.shiftBtn} onClick={() => onPick(today)}>رفتن به امروز</button>}
    </div>
  )
}
