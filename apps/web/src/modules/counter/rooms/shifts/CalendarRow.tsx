import { Fragment, useRef, useState, type ReactNode } from 'react'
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
  now: number | null
  minStart: number
  pick: ((start: number, end: number) => void) | null
  actionsId: string
  activeBar: string | null
  selectBar: (key: string, anchor: HTMLButtonElement) => void
  barActions: (entries: CalendarEntry[]) => ReactNode
  beginMove: (entry: CalendarEntry, minute: number) => void
  moving: () => boolean
  onMove: (minute: number, confirm: boolean) => void
  endMove: () => void
  onLeave: () => void
  target: { start:number; end:number } | null
}

export function CalendarRow({ member, date, entries, manage, now, minStart, pick, actionsId, activeBar, selectBar, barActions, beginMove, moving, onMove, endMove, onLeave, target }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const [selection, setSelection] = useState<[number,number] | null>(null)
  const pendingRange = useRef<[number,number] | null>(null)
  const anchor = useRef<{ minute: number; pointer: number } | null>(null)
  function slot(x: number, limit = 1425) {
    const rect = track.current!.getBoundingClientRect()
    const minute = Math.floor((rect.right - x) / rect.width * 96) * 15
    return Math.min(limit, Math.max(0, minute))
  }
  function reveal(minute: number) {
    const row = track.current!
    const frame = row.closest<HTMLElement>('[data-timeline-scroll]')!
    const rect = frame.getBoundingClientRect()
    const nameWidth = row.previousElementSibling?.getBoundingClientRect().width ?? 0
    const x = row.getBoundingClientRect().right - row.clientWidth * minute / 1440
    const right = rect.right - nameWidth - 12
    const left = rect.left + 35
    if (x > right) frame.scrollLeft += x - right
    else if (x < left) frame.scrollLeft += x - left
  }
  function range(from: number, to: number): [number,number] {
    return from === to ? [from, Math.min(1440,from+60)] : [Math.min(from,to), Math.max(from,to)]
  }
  function clear() { anchor.current = null; setSelection(null) }
  const command = manage ? 'افزودن شیفت' : 'اعلام عدم حضور من'
  const preview = target ? [target.start,target.end] : selection
  const keyboardStart = Math.max(480, minStart)
  return <div ref={track} className={s.track}
    onDragLeave={e => { if (moving() && !(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) onLeave() }}
    onDragOver={e => { if (moving()) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; onMove(slot(e.clientX),false) } }}
    onDrop={e => { if (moving()) { e.preventDefault(); onMove(slot(e.clientX),true) } }} data-agenda-day={date} data-calendar-member={member}>
    {pick && <button type="button" className={s.surface} aria-label={command + (member ? ' برای '+member : '') + ' در ' + dateLabel(date)}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return
        pendingRange.current = null
        const minute = slot(e.clientX)
        if (minute < minStart) return
        anchor.current = { minute, pointer:e.pointerId }
        if (e.pointerType !== 'touch') {
          e.currentTarget.setPointerCapture(e.pointerId)
          setSelection(range(minute, minute))
        }
      }}
      onPointerMove={e => {
        if (e.pointerType === 'touch') return
        const minute = slot(e.clientX)
        if (anchor.current?.pointer === e.pointerId) setSelection(range(anchor.current.minute,Math.max(minStart,slot(e.clientX, 1440))))
        else setCursor(minute >= minStart ? minute : null)
      }}
      onPointerUp={e => {
        if (anchor.current?.pointer !== e.pointerId) return
        const from = anchor.current.minute
        pendingRange.current = range(from, e.pointerType === 'touch' ? from : Math.max(minStart,slot(e.clientX, 1440)))
        clear(); setCursor(null)
      }}
      onPointerCancel={clear} onLostPointerCapture={clear} onPointerLeave={() => setCursor(null)}
      onBlur={() => setCursor(null)}
      onKeyDown={e => {
        if (e.key === 'Escape') { clear(); setCursor(null); return }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          const next = Math.min(1425, Math.max(minStart, (cursor ?? keyboardStart) + (e.key === 'ArrowLeft' ? 15 : -15)))
          setCursor(next)
          reveal(next)
        } else if ((e.key === 'Enter' || e.key === ' ') && cursor !== null) {
          e.preventDefault()
          pick(...range(cursor,cursor)); setCursor(null)
        }
      }}
      onClick={e => {
        // Opening on pointerup lets a touch's following native click land inside the new dialog.
        const limits = e.detail === 0 ? range(keyboardStart,keyboardStart) : pendingRange.current
        pendingRange.current = null
        if (limits) pick(...limits)
      }} />}
    {pick && minStart > 0 && <span aria-hidden="true" className={s.elapsed} style={{inlineSize:minStart/14.4+'%'}} />}
    {cursor !== null && !preview && <span className={s.cursor} style={{insetInlineStart:cursor/14.4+'%'}}>＋ {hourText(cursor)}</span>}
    {calendarGroups(entries).map(group => {
      const entry = group.entries[0]
      const expanded = activeBar === entry.key
      const disclosure = {
        'aria-expanded': expanded,
        'aria-controls': expanded ? actionsId : undefined,
        onClick: (event: React.MouseEvent<HTMLButtonElement>) => selectBar(entry.key, event.currentTarget),
      }
      const actions = expanded && barActions(group.entries)
      if (group.entries.length > 1) {
        const conflict = group.entries.some(item => item.conflict)
        const label = conflict ? 'تداخل شیفت و عدم حضور' : toFaDigits(group.entries.length) + ' بازه هم‌زمان'
        return <Fragment key={'group-'+entry.key}>
          <button type="button" className={s.groupEvent} data-conflict={conflict || undefined}
            style={{insetInlineStart:group.start/14.4+'%',inlineSize:(group.end-group.start)/14.4+'%'}}
            aria-label={entry.name + '، ' + label + '، دیدن جزئیات'} {...disclosure}>
            <b>{label}</b>
          </button>
          {actions}
        </Fragment>
      }
      const away = entry.draft.kind === 'absence'
      const source = entry.draft.source
      const kind = away ? 'عدم حضور' : source && 'segments' in source && source.series ? 'شیفت تکرارشونده' : 'شیفت'
      const when = hourText(entry.start) + ' تا ' + hourText(entry.end)
      const length = entry.end - entry.start
      return <Fragment key={entry.key}>
        <button type="button" className={s.event} data-away={away || undefined}
          style={{ insetInlineStart: entry.start/14.4+'%', inlineSize:length/14.4+'%' }}
          aria-label={[entry.name,when,kind,entry.conflict && 'تداخل'].filter(Boolean).join('، ')}
          draggable={!away && manage && !!pick}
          onDragStart={e => {
            if (away || !manage || !pick) return
            e.dataTransfer.setData('text/plain',entry.name)
            e.dataTransfer.effectAllowed = 'move'
            beginMove(entry,slot(e.clientX))
          }}
          onDragEnd={endMove} {...disclosure}>
          <span className={s.timeFull}>{when}</span>
          <span className={s.timeShort} aria-hidden="true">{hourText(entry.start)}</span>
          {away && <small>عدم حضور</small>}
        </button>
        {actions}
      </Fragment>
    })}
    {now !== null && <i className={s.now} aria-hidden="true" style={{insetInlineStart:now/14.4+'%'}} />}
    {preview && <span className={s.selection} style={{insetInlineStart:preview[0]/14.4+'%',inlineSize:(preview[1]-preview[0])/14.4+'%'}}>
      {hourText(preview[0])} تا {hourText(preview[1])}
    </span>}
  </div>
}
