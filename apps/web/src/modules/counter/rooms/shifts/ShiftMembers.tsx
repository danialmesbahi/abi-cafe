import { useId, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard, Span } from '@/modules/shifts/contract'
import { overlaps, validMinute } from '@/modules/shifts/time'
import { dayWindow, spanLabel } from './timelineLogic'
import kit from '../rooms.module.css'
import s from './shifts.module.css'

type Availability = { state: 'free' | 'busy' | 'away' | 'unknown'; label: string }

export function memberAvailability(board: ShiftBoard, id: number, segments: Span[]): Availability {
  if (!segments.every(p => validMinute(p.start) && validMinute(p.end) && p.start < p.end))
    return { state:'unknown', label:'ابتدا ساعت را کامل کن' }
  const crosses = (span: Span) => segments.some(part => overlaps(part,span))
  const occupied = board.shifts.filter(row => row.personId === id).flatMap(row => row.segments).find(crosses)
  if (occupied) return { state:'busy', label:'شیفت دارد • '+spanLabel(occupied) }
  const absence = board.absences.find(row => row.personId === id && !row.rejection && crosses(row))
  if (absence) return { state:'away', label:'عدم حضور • '+spanLabel(absence)+' • '+absence.reason }
  const first = dayWindow(board.days[0]).start
  const last = dayWindow(board.days[board.days.length-1]).end
  if (segments.some(p => p.start < first || p.end > last)) return { state:'unknown', label:'بررسی تداخل هنگام ثبت' }
  return { state:'free', label:'آزاد' }
}

export function ShiftMembers({ board, segments, ids, change }: {
  board: ShiftBoard; segments: Span[]; ids: number[]; change: (ids:number[]) => void
}) {
  const heading = useId()
  const [query, setQuery] = useState('')
  const people = board.people.map(person => ({ person, availability: memberAvailability(board, person.id, segments) }))
  const searching = query.trim().toLocaleLowerCase()
  const shown = people.filter(({person}) => [person.name,person.title].join(' ').toLocaleLowerCase().includes(searching))
  const conflicts = people.filter(({availability}) => availability.state === 'away' || availability.state === 'busy')
  const status = { free: 'آزاد', busy: 'شیفت دارد', away: 'عدم حضور', unknown: 'نامشخص' }
  return <section className={s.members} aria-labelledby={heading}>
    <h3 id={heading}>انتخاب همکار</h3>
    <div className={s.memberHead}>
      {board.people.length > 6 && <input className={kit.input} aria-label="جستجوی نام یا نقش" placeholder="نام یا نقش همکار"
        value={query} onChange={e => setQuery(e.target.value)} />}
      <p aria-live="polite">{ids.length ? toFaDigits(ids.length) + ' نفر انتخاب شده' : 'همکارهای این شیفت را انتخاب کن.'}</p>
    </div>
    <div className={s.memberList}>{shown.map(({person,availability}) => {
      const checked = ids.includes(person.id)
      return <label key={person.id} data-checked={checked} data-state={availability.state}>
        <input type="checkbox" aria-label={person.name} aria-describedby={heading + '-' + person.id} checked={checked} disabled={!checked && availability.state === 'busy'}
          onChange={() => change(checked ? ids.filter(id=>id!==person.id) : [...ids,person.id])} />
        <span className={s.memberIdentity} title={[person.name, person.title].filter(Boolean).join(' • ')}>
          <b><bdi>{person.name}</bdi></b>
          {person.title && <small>{person.title}</small>}
        </span>
        <span className={s.memberStatus} title={availability.label}>{status[availability.state]}</span>
        <span id={heading + '-' + person.id} hidden>{availability.label}</span>
      </label>
    })}</div>
    {!shown.length && <p>همکاری با این نام یا نقش پیدا نشد.</p>}
    {conflicts.length > 0 && <details className={s.memberConflicts}>
      <summary>ساعت‌های تداخل ({toFaDigits(conflicts.length)})</summary>
      <ul>{conflicts.map(({person,availability}) => <li key={person.id}>
        <b>{person.name}</b><span>{availability.label}</span>
      </li>)}</ul>
    </details>}
  </section>
}
