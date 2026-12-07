import type { Entry } from '@/modules/shifts/attendance/contract'
import c from '../../components/counter.module.css'
import { at, status, verdict } from './attendanceView'
import s from './attendance.module.css'

export function AttendanceEntry({ row, name, review }: { row: Entry; name?: string; review?: (row: Entry) => void }) {
  return <article className={s.record}>
    <div className={s.line}>
      {name && <strong>{name}</strong>}
      <span className={s.badge} data-state={row.status}>
        {row.status === 'open' ? 'در حال کار • خروج ثبت نشده' : status[row.status]}
      </span>
    </div>
    <dl className={s.recordTimes}>
      <div><dt>ورود</dt><dd>{at(row.start)}<small>{verdict[row.arrival]}</small></dd></div>
      <div><dt>خروج</dt><dd>{row.end ? at(row.end) : 'ثبت نشده'}
        {row.departure && <small>{verdict[row.departure]}</small>}</dd></div>
    </dl>
    {row.status === 'open' && row.arrival !== 'inside' && <p>این ورود به بررسی مدیر نیاز دارد.</p>}
    {row.history.length > 0 && <details className={s.recordHistory}>
      <summary>سابقه بررسی مدیر</summary>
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
    {review && <button type="button" className={c.cBtn} onClick={() => review(row)}>بررسی نوبت</button>}
  </article>
}
