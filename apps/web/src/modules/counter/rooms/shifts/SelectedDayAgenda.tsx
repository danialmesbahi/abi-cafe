import counter from '../../components/counter.module.css'
import { hourText } from './CalendarColumn'
import type { CalendarEntry } from './calendarLayout'
import { dateLabel, spanLabel } from './timelineLogic'
import s from './planner.module.css'

export function SelectedDayAgenda({ day, entries, editable, showTimeline, open }: {
  day: string
  entries: CalendarEntry[]
  editable: boolean
  showTimeline: () => void
  open: (entry: CalendarEntry) => void
}) {
  const start = entries.length ? Math.floor(entries[0].start / 60) * 60 : 0
  const end = entries.length ? Math.ceil(Math.max(...entries.map(entry => entry.end)) / 60) * 60 : 60
  const width = end - start
  const tickStep = width <= 240 ? 60 : width <= 720 ? 120 : 240
  const ticks = Array.from({ length: Math.ceil(width / tickStep) + 1 }, (_, index) => Math.min(end, start + tickStep * index))
    .filter(tick => tick === end || tick === start || end - tick > tickStep / 2)
  const position = (minute: number) => (minute - start) / width * 100 + '%'

  return <section className={s.selectedAgenda} data-agenda-day={day} aria-label={'برنامه ' + dateLabel(day)}>
    <header className={s.agendaHeader}>
      <h3>{dateLabel(day)}</h3>
      <button className={counter.cBtn} type="button" onClick={showTimeline}>جدول ساعتی روز ‹</button>
    </header>
    {entries.length ? <>
      <div className={s.agendaScale} aria-hidden="true"><div className={s.agendaAxis}>
        {ticks.map((tick, index) => <span key={tick} style={{ insetInlineStart: position(tick) }}
          data-edge={index === 0 ? 'start' : tick === end ? 'end' : undefined}>{hourText(tick)}</span>)}
      </div></div>
      <ul className={s.agendaRows}>
        {entries.map(entry => {
          const away = entry.draft.kind === 'absence'
          const when = spanLabel(entry.draft.segments[entry.part])
          const action = away || !editable ? 'جزئیات' : 'ویرایش شیفت'
          return <li key={entry.key}>
            <button type="button" className={s.agendaRow} data-away={away || undefined}
              aria-label={[entry.name, when, away && 'عدم حضور', action].filter(Boolean).join('، ')}
              onClick={() => open(entry)}>
              <span className={s.agendaIdentity}>
                <strong><bdi>{entry.name}</bdi></strong>
                {(away || entry.title) && <small>{away ? 'عدم حضور • ' + entry.draft.reason : entry.title}</small>}
                {entry.conflict && <small className={s.agendaConflict}>تداخل شیفت و عدم حضور</small>}
              </span>
              <span className={s.agendaWhen}>{when}</span>
              <span className={s.agendaTrack} aria-hidden="true">
                {ticks.map(tick => <i key={tick} style={{ insetInlineStart: position(tick) }} />)}
                <i className={s.agendaBar} data-agenda-bar style={{
                  insetInlineStart: position(entry.start), inlineSize: (entry.end - entry.start) / width * 100 + '%',
                }} />
              </span>
              <span className={s.agendaChevron} aria-hidden="true">‹</span>
            </button>
          </li>
        })}
      </ul>
    </> : <p className={s.agendaEmpty}>برای این روز شیفت یا عدم حضوری ثبت نشده.</p>}
  </section>
}
