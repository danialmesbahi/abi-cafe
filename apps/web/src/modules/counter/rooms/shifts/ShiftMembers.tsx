import { useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ShiftBoard, Span } from '@/modules/shifts/contract'
import { overlaps, validMinute } from '@/modules/shifts/time'
import { dayWindow, spanLabel } from './timelineLogic'
import kit from '../rooms.module.css'
import s from './shifts.module.css'

export function memberAvailability(board: ShiftBoard, id: number, segments: Span[]) {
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
  const [query,setQuery] = useState('')
  const shown = board.people.filter(person => [person.name,person.title].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
  return <fieldset className={s.members}><legend>این شیفت برای چه کسانی است؟</legend>
    {board.people.length > 8 && <input className={kit.input} aria-label="جستجوی نام یا نقش" placeholder="جستجوی نام یا نقش" value={query} onChange={e=>setQuery(e.target.value)} />}
    <div className={s.memberList}>{shown.map(person => {
      const availability = memberAvailability(board,person.id,segments)
      const checked = ids.includes(person.id)
      return <label key={person.id} data-checked={checked} data-state={availability.state}>
        <input type="checkbox" aria-label={person.name} checked={checked} disabled={!checked && availability.state === 'busy'}
          onChange={() => change(checked ? ids.filter(id=>id!==person.id) : [...ids,person.id])}/>
        <span><b>{person.name}</b>{person.title && <small>{person.title}</small>}</span>
        <em>{availability.label}</em>
      </label>
    })}</div>
    {!shown.length && <p>همکاری با این نام یا نقش پیدا نشد.</p>}
    {ids.length > 0 && <p aria-live="polite">{toFaDigits(ids.length)} نفر انتخاب شده • {board.people.filter(p=>ids.includes(p.id)).map(p=>p.name).join('، ')}</p>}
  </fieldset>
}
