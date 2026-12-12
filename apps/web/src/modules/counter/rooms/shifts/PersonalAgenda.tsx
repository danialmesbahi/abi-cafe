import Link from 'next/link'
import { useEffect, useState } from 'react'
import c from '../../components/counter.module.css'
import { readOwnAgendaAction } from './actions'
import { shiftWorkspaceHref, type RequestCalendarTarget } from './calendarContext'
import { absencePeriod, dateLabel, isAllDaySpan, offset, spanLabel } from './timelineLogic'
import s from './personalAgenda.module.css'

type Result = Awaited<ReturnType<typeof readOwnAgendaAction>>
type Agenda = Extract<Result, { ok: true }>['data']
type Entry = Agenda['entries'][number]

export function PersonalAgenda({ openCalendar }: { openCalendar: (target: RequestCalendarTarget) => void }) {
  const [result, setResult] = useState<Result | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let current = true
    async function load() {
      let response: Result
      try {
        response = await readOwnAgendaAction()
      } catch {
        response = { ok: false, error: 'دریافت برنامه پیش رو ممکن نشد.' }
      }
      if (current) setResult(response)
    }
    void load()
    return () => { current = false }
  }, [attempt])

  if (!result) return <p role="status" className={s.muted}>در حال دریافت برنامه پیش رو…</p>
  if (!result.ok) return <div className={s.agenda}>
    <p role="alert">{result.error}</p>
    <button type="button" className={c.cBtn} onClick={() => {
      setResult(null)
      setAttempt(value => value + 1)
    }}>دریافت دوباره</button>
  </div>

  const { from, through, entries } = result.data
  const today = from.slice(0, 10)
  const days = new Map<string, Entry[]>()
  for (const entry of entries) {
    const showFrom = entry.start < from ? from : entry.start
    const day = showFrom.slice(0, 10)
    const grouped = days.get(day)
    if (grouped) grouped.push(entry)
    else days.set(day, [entry])
  }
  return <div className={s.agenda}>
    <p className={s.muted}>از {dateLabel(today)} تا {dateLabel(through)}</p>
    {!days.size && <p role="status">در این بازه شیفت یا عدم حضوری ثبت نشده است.</p>}
    {[...days].map(([day, items]) => <section className={s.day} key={day}>
      <h3>{dateLabel(day)}</h3>
      <ul className={s.entries}>
        {items.map(entry => {
          const beginsBeforeDay = entry.start.slice(0, 10) < day
          const minute = offset(day, entry.start < from ? from : entry.start)
          const allDay = entry.kind === 'absence' && isAllDaySpan(entry)
          const label = allDay ? absencePeriod(entry) : spanLabel(entry)
          const kind = entry.kind === 'shift' ? 'شیفت' : 'عدم حضور'
          const url = shiftWorkspaceHref(new URLSearchParams({ day, focusMinute: String(minute) }))
          return <li key={entry.key}>
            <Link className={s.entry} href={url} scroll={false} onNavigate={event => {
              event.preventDefault()
              openCalendar({ day, minute })
            }}>
              <strong>{kind} <span>{label}</span></strong>
              {beginsBeforeDay && !allDay && <small>ادامه از {dateLabel(entry.start.slice(0, 10))}</small>}
              {entry.kind === 'absence' && <small>{entry.reason}</small>}
              <span className={s.calendarLink}>دیدن در تقویم</span>
            </Link>
          </li>
        })}
      </ul>
    </section>)}
  </div>
}
