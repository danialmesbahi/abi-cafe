import { useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { dateLabel } from './timelineLogic'
import { calendarGroups, type CalendarEntry } from './calendarLayout'
import s from './planner.module.css'

export const hourText = (minute: number) => toFaDigits(String(Math.floor(minute / 60)).padStart(2,'0') + ':' + String(minute % 60).padStart(2,'0'))

type Props = {
  member?: string
  date: string
  entries: CalendarEntry[]
  manage: boolean
  selected: boolean
  now: number | null
  pick: ((start: number, end: number) => void) | null
  edit: (entry: CalendarEntry) => void
  inspectGroup: (entry: CalendarEntry) => void
  beginMove: (entry: CalendarEntry, minute: number) => void
  moving: () => boolean
  onMove: (minute: number, confirm: boolean) => void
  endMove: () => void
  target: { start:number; end:number } | null
}

export function CalendarColumn({ member, date, entries, manage, selected, now, pick, edit, inspectGroup, beginMove, moving, onMove, endMove, target }: Props) {
  const column = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const [selection, setSelection] = useState<[number,number] | null>(null)
  const pendingRange = useRef<[number,number] | null>(null)
  const anchor = useRef<{ minute: number; pointer: number } | null>(null)
  function slot(y: number) {
    const rect = column.current!.getBoundingClientRect()
    return Math.min(1425,Math.max(0,Math.floor((y-rect.top)/rect.height*96)*15))
  }
  function range(from: number, to: number): [number,number] {
    return from === to ? [from, Math.min(1440,from+60)] : [Math.min(from,to), Math.max(from,to)]
  }
  function clear() { anchor.current = null; setSelection(null) }
  const command = manage ? 'افزودن شیفت' : 'اعلام عدم حضور من'
  const preview = target ? [target.start,target.end] : selection
  return <div ref={column} className={s.column}
    onDragOver={e => { if (moving()) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; onMove(slot(e.clientY),false) } }}
    onDrop={e => { if (moving()) { e.preventDefault(); onMove(slot(e.clientY),true) } }} data-agenda-day={date} data-calendar-member={member} data-selected={selected || undefined}>
    {pick && <button type="button" className={s.surface} aria-label={command + (member ? ' برای '+member : '') + ' در ' + dateLabel(date)}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return
        pendingRange.current = null
        const minute = slot(e.clientY)
        anchor.current = { minute, pointer:e.pointerId }
        if (e.pointerType !== 'touch') {
          e.currentTarget.setPointerCapture(e.pointerId)
          setSelection(range(minute, minute))
        }
      }}
      onPointerMove={e => {
        if (e.pointerType === 'touch') return
        const minute = slot(e.clientY)
        if (anchor.current?.pointer === e.pointerId) setSelection(range(anchor.current.minute,minute))
        else setCursor(minute)
      }}
      onPointerUp={e => {
        if (anchor.current?.pointer !== e.pointerId) return
        const from = anchor.current.minute
        pendingRange.current = range(from, e.pointerType === 'touch' ? from : slot(e.clientY))
        clear(); setCursor(null)
      }}
      onPointerCancel={clear} onLostPointerCapture={clear} onPointerLeave={() => setCursor(null)}
      onBlur={() => setCursor(null)}
      onKeyDown={e => {
        if (e.key === 'Escape') { clear(); setCursor(null); return }
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault()
          const next = Math.min(1425,Math.max(0,(cursor ?? 480) + (e.key === 'ArrowDown' ? 15 : -15)))
          setCursor(next)
          const frame = column.current!.closest<HTMLElement>('[data-mode]')!
          const top = column.current!.getBoundingClientRect().top + column.current!.clientHeight * next/1440
          const rect = frame.getBoundingClientRect()
          if (top < rect.top + 60) frame.scrollTop -= rect.top + 60 - top
          if (top > rect.bottom - 28) frame.scrollTop += top - rect.bottom + 28
        } else if ((e.key === 'Enter' || e.key === ' ') && cursor !== null) {
          e.preventDefault()
          pick(...range(cursor,cursor)); setCursor(null)
        }
      }}
      onClick={e => {
        // Opening on pointerup lets a touch's following native click land inside the new dialog.
        const limits = e.detail === 0 ? range(480,480) : pendingRange.current
        pendingRange.current = null
        if (limits) pick(...limits)
      }} />}
    {cursor !== null && !preview && <span className={s.cursor} style={{insetBlockStart:cursor/14.4+'%'}}>＋ {hourText(cursor)}</span>}
    {calendarGroups(entries).map(group => {
      const entry = group.entries[0]
      if (group.entries.length > 1) {
        const count = new Set(group.entries.map(item => item.draft.personId)).size
        const label = 'برنامه ' + toFaDigits(count) + ' نفر'
        const uniqueNames = [...new Set(group.entries.map(item => item.name))]
        const hasAbsence = group.entries.some(item => item.draft.kind === 'absence')
        return <button type="button" key={'group-'+entry.key} className={s.groupEvent}
          style={{insetBlockStart:group.start/14.4+'%',blockSize:(group.end-group.start)/14.4+'%'}}
          aria-label={label + '، ' + uniqueNames.join('، ') + '، دیدن ساعت هر نفر'}
          onClick={() => inspectGroup(entry)}>
          <b>{label} ‹</b>
          {group.end - group.start >= 180 ? group.entries.slice(0,4).map(item =>
            <span key={item.key} className={s.groupLine}>
              <strong>{item.name}</strong>
              <span>{hourText(item.start)} تا {hourText(item.end)}{item.draft.kind === 'absence' && ' • عدم حضور'}</span>
            </span>) : <small>{uniqueNames.join('، ')}</small>}
          {hasAbsence && <small>{group.entries.some(item => item.conflict) ? 'تداخل شیفت و عدم حضور' : 'شامل عدم حضور'}</small>}
        </button>
      }
      const away = entry.draft.kind === 'absence'
      const action = away ? 'عدم حضور' : manage && pick ? 'ویرایش' : 'جزئیات'
      const when = hourText(entry.start) + ' تا ' + hourText(entry.end)
      return <button type="button" key={entry.key} className={s.event} data-away={away || undefined}
        data-short={entry.end-entry.start<55 || undefined}
        style={{ insetBlockStart: entry.start/14.4+'%', blockSize:(entry.end-entry.start)/14.4+'%',
          insetInlineStart:0, inlineSize:'calc(100% - 3px)' }}
        aria-label={[entry.name,when,action,entry.conflict && 'تداخل'].filter(Boolean).join('، ')}
        draggable={!away && manage && !!pick}
        onDragStart={e => {
          if (away || !manage || !pick) return
          e.dataTransfer.setData('text/plain',entry.name)
          e.dataTransfer.effectAllowed = 'move'
          beginMove(entry,slot(e.clientY))
        }}
        onDragEnd={endMove}
        title={[entry.name,when,away ? entry.draft.reason : entry.title].filter(Boolean).join(' • ')}
        onClick={() => edit(entry)}>
        <b>{entry.name}</b><span className={s.time}>{when}</span>
        <small>{away ? 'عدم حضور' : entry.title}</small>
        {entry.conflict && <small>تداخل</small>}
      </button>
    })}
    {now !== null && <i className={s.now} role="img" aria-label={'ساعت فعلی '+hourText(now)} style={{insetBlockStart:now/14.4+'%'}} />}
    {preview && <span className={s.selection} style={{insetBlockStart:preview[0]/14.4+'%',blockSize:(preview[1]-preview[0])/14.4+'%'}}>
      {hourText(preview[0])} تا {hourText(preview[1])}
    </span>}
  </div>
}
