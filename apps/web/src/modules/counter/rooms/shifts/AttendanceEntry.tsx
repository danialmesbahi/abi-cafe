import type { Entry } from '@/modules/shifts/attendance/contract'
import { at, status, verdict } from './attendanceView'
import s from './attendance.module.css'

export function AttendanceEntry({ row, name, review }: { row: Entry; name?: string; review?: (row: Entry) => void }) {
  return (
    <article className={s.record}>
      <div className={s.line}>
        <b>{name ?? 'نوبت حضور'}</b>
        <span className={s.badge} data-state={row.status}>
          {status[row.status]}
        </span>
      </div>
      <p>
        ورود {at(row.start)} • {verdict[row.arrival]}
      </p>
      <p>{row.end ? 'خروج ' + at(row.end) + (row.departure ? ' • ' + verdict[row.departure] : '') : 'خروج ثبت نشده'}</p>
      {row.status === 'open' && row.arrival !== 'inside' && <p>این ورود به بررسی مدیر نیاز دارد.</p>}
      {row.history.length > 0 && (
        <details>
          <summary>سابقه تصمیم</summary>
          {row.history.map((d, i) => (
            <div key={i}>
              <b>
                {d.byName} • {at(d.at)}
              </b>
              <p>{d.reason}</p>
              {(
                [
                  ['پیش از تصمیم', d.before],
                  ['پس از تصمیم', d.after],
                ] as const
              ).map(([label, times]) => (
                <p key={label}>
                  {label} • {status[times.status]} • {at(times.start)} تا {times.end ? at(times.end) : 'خروج نامعلوم'}
                </p>
              ))}
            </div>
          ))}
        </details>
      )}
      {review && (
        <button type="button" onClick={() => review(row)}>
          بررسی نوبت
        </button>
      )}
    </article>
  )
}
