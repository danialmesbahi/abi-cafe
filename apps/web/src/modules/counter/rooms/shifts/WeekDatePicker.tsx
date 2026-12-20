import { useState, type MouseEvent } from 'react'
import { addMonths, fromJalali, jalaliMonthLength, JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { Icon } from '@/ui/Icon'
import { dateLabel } from './timelineLogic'
import s from './planner.module.css'

export function openDatePicker(open: () => void) {
  return (event: MouseEvent<HTMLButtonElement>) => {
    // Safari does not automatically focus buttons tapped to open a dialog.
    event.currentTarget.focus({ preventScroll: true })
    open()
  }
}

export function WeekDatePicker({
  day,
  today,
  todayLabel = 'رفتن به امروز',
  onPick,
}: {
  day: string
  today: string
  todayLabel?: string
  onPick: (day: string) => void
}) {
  const [month, setMonth] = useState(() => toJalali(day))
  const first = fromJalali({ ...month, jd: 1 })
  const offset = (new Date(first + 'T12:00Z').getUTCDay() + 1) % 7
  function move(delta: number) {
    setMonth((m) => ({ ...addMonths(m.jy, m.jm, delta), jd: 1 }))
  }
  return (
    <div className={s.picker}>
      <div className={s.monthNav}>
        <button type="button" aria-label="ماه قبل" onClick={() => move(-1)}>
          <Icon name="chevronRight" size={18} stroke={2.2} />
        </button>
        <strong aria-live="polite">
          {JALALI_MONTHS[month.jm - 1]} {toFaDigits(month.jy)}
        </strong>
        <button type="button" aria-label="ماه بعد" onClick={() => move(1)}>
          <Icon name="chevronLeft" size={18} stroke={2.2} />
        </button>
      </div>
      <div className={s.monthGrid}>
        {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((label) => (
          <span key={label} aria-hidden="true">
            {label}
          </span>
        ))}
        {Array.from({ length: jalaliMonthLength(month.jy, month.jm) }, (_, i) => {
          const date = fromJalali({ ...month, jd: i + 1 })
          return (
            <button
              type="button"
              key={date}
              data-date={date}
              style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              aria-label={dateLabel(date)}
              aria-current={date === today ? 'date' : undefined}
              aria-pressed={date === day}
              data-chosen={date === day || undefined}
              onClick={() => onPick(date)}
            >
              {toFaDigits(i + 1)}
            </button>
          )
        })}
      </div>
      <button type="button" className={s.pickToday} onClick={() => onPick(today)}>
        {todayLabel}
      </button>
    </div>
  )
}
