import type { Ref } from 'react'
import type { Entry } from '@/modules/shifts/attendance/contract'
import { attendanceRecordState } from '@/modules/shifts/attendance/recordState'
import c from '../../components/counter.module.css'
import { at, elapsed, status, verdict } from './attendanceView'
import s from './attendance.module.css'

export function AttendanceEntry({ row, asOf, name, review, dayPortion, target }: {
  row: Entry
  asOf: number
  name?: string
  review?: (row: Entry) => void
  dayPortion?: number
  target?: Ref<HTMLElement>
}) {
  const state = attendanceRecordState(row, asOf)
  // Review history preserves the original punch. The stored verdict belongs to
  // that instant even when the approved hours have since been corrected.
  const original = row.history[0]?.before ?? row
  const arrivalChanged = Date.parse(row.start) !== Date.parse(original.start)
  const departureChanged = !!row.end && (!original.end || Date.parse(row.end) !== Date.parse(original.end))
  const departureSource = departureChanged
    ? original.end ? 'ساعت اصلاح‌شده توسط مدیر' : 'خروج ثبت‌شده توسط مدیر'
    : row.departure ? verdict[row.departure] : 'وضعیت مکان نامشخص'
  return <article className={s.record} data-receipt-id={row.id} data-receipt-target={target ? '' : undefined}
    ref={target} tabIndex={target ? -1 : undefined} aria-label={target ? 'رسید حضور • ' + at(row.start) : undefined}>
    <div className={s.line}>
      {name && <strong>{name}</strong>}
      <span className={s.badge} data-state={state === 'active' ? state : row.status}>
        {state === 'missing-exit' ? 'خروج ثبت نشده • نیازمند بررسی' : status[row.status]}
      </span>
    </div>
    <dl className={s.recordTimes} aria-label="ساعت‌های نوبت">
      <div><dt>ورود</dt><dd>{at(row.start)}
        <small>{arrivalChanged ? 'ساعت اصلاح‌شده توسط مدیر' : verdict[row.arrival]}</small></dd></div>
      <div><dt>خروج</dt><dd>{row.end ? at(row.end) : state === 'active' ? 'نوبت باز است' : 'ثبت نشده'}
        {row.end && <small>{departureSource}</small>}</dd></div>
    </dl>
    {dayPortion !== undefined && <p className={s.recordPortion}>سهم این روز از نوبت شبانه <b>{elapsed(dayPortion)}</b></p>}
    {row.status === 'open' && row.arrival !== 'inside' && <p>این ورود به بررسی مدیر نیاز دارد.</p>}
    {row.history.length > 0 && <details className={s.recordHistory}>
      <summary>سابقه بررسی مدیر</summary>
      {(arrivalChanged || departureChanged) && <div role="group" aria-label="ثبت اولیه">
        <strong>ثبت اولیه</strong>
        <dl className={s.recordTimes}>
          <div><dt>ورود</dt><dd>{at(original.start)}<small>{verdict[row.arrival]}</small></dd></div>
          <div><dt>خروج</dt><dd>{original.end ? at(original.end) : 'ثبت نشده'}
            {original.end && <small>{row.departure ? verdict[row.departure] : 'وضعیت مکان نامشخص'}</small>}</dd></div>
        </dl>
      </div>}
      {row.history.map((decision, index) => <div key={index}>
        <b>{decision.byName} • {at(decision.at)}</b>
        <p>{decision.reason}</p>
        {([
          ['پیش از تصمیم', decision.before],
          ['پس از تصمیم', decision.after],
        ] as const).map(([label, times]) => <p key={label}>
          {label} • {status[times.status]} • {at(times.start)} تا {times.end ? at(times.end) : 'خروج نامعلوم'}
        </p>)}
      </div>)}
    </details>}
    {review && <button type="button" className={c.cBtn} onClick={() => review(row)}>{state === 'resolved' ? 'اصلاح تصمیم' : 'بررسی نوبت'}</button>}
  </article>
}
