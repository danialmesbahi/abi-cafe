import { Fragment, useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { Span } from '@/modules/shifts/contract'
import { adjustSpanMinutes, clamp, dateLabel, hourText, offset, replacePart, type Draft } from './timelineLogic'
import { calendarGroups, type CalendarEntry } from './calendarLayout'
import s from './planner.module.css'

export type CalendarAdjustment = { entry: CalendarEntry; span: Span }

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
  selectBar: (key: string, anchor: HTMLButtonElement, fromKeyboard?: boolean) => void
  barActions: (entries: CalendarEntry[]) => ReactNode
  keyboardHintId: string
  adjustment: CalendarAdjustment | null
  changeAdjustment: (adjustment: CalendarAdjustment | null) => void
  canAdjust: (entry: CalendarEntry) => boolean
  confirmAdjustment: (draft: Draft, part: number) => void
  beginMove: (entry: CalendarEntry, minute: number) => void
  moving: () => boolean
  onMove: (minute: number, confirm: boolean) => void
  endMove: () => void
  onLeave: () => void
  target: { start:number; end:number } | null
  coverageRange?: { start:number; end:number } | null
}

export function CalendarRow({ member, date, entries, manage, now, minStart, pick, actionsId, activeBar, selectBar, barActions, keyboardHintId, adjustment, changeAdjustment, canAdjust, confirmAdjustment, beginMove, moving, onMove, endMove, onLeave, target, coverageRange }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLButtonElement>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const [selection, setSelection] = useState<[number,number] | null>(null)
  const pendingRange = useRef<[number,number] | null>(null)
  const anchor = useRef<{ minute: number; pointer: number } | null>(null)
  const cancelRange = useCallback(() => {
    const pointer = anchor.current?.pointer
    anchor.current = null
    pendingRange.current = null
    setSelection(null)
    setCursor(null)
    const button = surface.current
    if (pointer !== undefined && button?.hasPointerCapture(pointer)) button.releasePointerCapture(pointer)
  }, [])
  const draggingRange = selection !== null
  useEffect(() => {
    if (!draggingRange) return
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !anchor.current) return
      event.preventDefault()
      cancelRange()
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [cancelRange, draggingRange])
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

  function adjust(event: ReactKeyboardEvent<HTMLButtonElement>, entry: CalendarEntry) {
    const staged = adjustment?.entry.key === entry.key ? adjustment : null
    if (staged && event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      changeAdjustment(null)
      return
    }
    if (!canAdjust(entry)) return
    if (staged && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      changeAdjustment(null)
      const { draft, part } = staged.entry
      confirmAdjustment(replacePart(draft, part, staged.span), part)
      return
    }
    if (event.ctrlKey || event.metaKey || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    if (activeBar === entry.key) selectBar(entry.key, event.currentTarget)
    const source = staged?.entry ?? entry
    const original = source.draft.segments[source.part]
    const mode = event.shiftKey ? 'end' : event.altKey ? 'start' : 'move'
    const span = adjustSpanMinutes(date, mode, event.key === 'ArrowLeft' ? 1 : -1, staged?.span ?? original)
    changeAdjustment(span.start === original.start && span.end === original.end ? null : { entry: source, span })
    const start = clamp(offset(date, span.start), 0, 1440)
    const end = clamp(offset(date, span.end), 0, 1440)
    reveal(mode === 'move' ? (start + end) / 2 : mode === 'start' ? start : end)
  }

  const command = manage ? 'افزودن شیفت' : 'اعلام عدم حضور من'
  const preview = target ? [target.start,target.end] : selection
  const changedStart = adjustment ? clamp(offset(date, adjustment.span.start), 0, 1440) : 0
  const changedEnd = adjustment ? clamp(offset(date, adjustment.span.end), 0, 1440) : 0
  const keyboardStart = Math.max(coverageRange?.start ?? 480, minStart)
  return <div ref={track} className={s.track}
    onDragLeave={e => { if (moving() && !(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) onLeave() }}
    onDragOver={e => { if (moving()) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; onMove(slot(e.clientX),false) } }}
    onDrop={e => { if (moving()) { e.preventDefault(); onMove(slot(e.clientX),true) } }} data-agenda-day={date} data-calendar-member={member}>
    {coverageRange && <span aria-hidden="true" className={s.coverageRange}
      style={{insetInlineStart:coverageRange.start/14.4+'%',inlineSize:(coverageRange.end-coverageRange.start)/14.4+'%'}} />}
    {pick && <button ref={surface} type="button" className={s.surface} aria-label={command + (member ? ' برای '+member : '') + ' در ' + dateLabel(date)}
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
      onPointerCancel={cancelRange} onLostPointerCapture={clear} onPointerLeave={() => setCursor(null)}
      onBlur={() => setCursor(null)}
      onKeyDown={e => {
        if (e.key === 'Escape') { e.preventDefault(); cancelRange(); return }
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
        const keyboardRange: [number, number] = coverageRange
          ? [coverageRange.start, coverageRange.end]
          : range(keyboardStart, keyboardStart)
        const limits = e.detail === 0 ? keyboardRange : pendingRange.current
        pendingRange.current = null
        if (limits) pick(...limits)
      }} />}
    {pick && minStart > 0 && <span aria-hidden="true" className={s.elapsed} style={{inlineSize:minStart/14.4+'%'}} />}
    {/* near the day's end the label turns to the line's other side, so it never spills past 24:00 */}
    {cursor !== null && !preview && (cursor > 1260
      ? <span className={s.cursor} data-flip style={{insetInlineEnd:(100 - cursor/14.4)+'%'}}>＋ {hourText(cursor)}</span>
      : <span className={s.cursor} style={{insetInlineStart:cursor/14.4+'%'}}>＋ {hourText(cursor)}</span>)}
    {calendarGroups(entries).map(group => {
      const entry = group.entries[0]
      const expanded = activeBar === entry.key
      const disclosure = {
        'aria-expanded': expanded,
        'aria-controls': expanded ? actionsId : undefined,
        onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
          if (adjustment) changeAdjustment(null)
          selectBar(entry.key, event.currentTarget, event.detail === 0 && !expanded)
        },
      }
      const actions = expanded && barActions(group.entries)
      if (group.entries.length > 1) {
        const conflict = group.entries.some(item => item.conflict)
        const label = conflict ? 'تداخل شیفت و عدم حضور' : toFaDigits(group.entries.length) + ' بازه هم‌پوشان'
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
          data-calendar-entry={entry.draft.kind}
          style={{ insetInlineStart: entry.start/14.4+'%', inlineSize:length/14.4+'%' }}
          aria-label={[entry.name,when,kind,entry.conflict && 'تداخل'].filter(Boolean).join('، ')}
          aria-describedby={canAdjust(entry) ? keyboardHintId : undefined}
          onKeyDown={event => adjust(event, entry)}
          onBlur={() => { if (adjustment?.entry.key === entry.key) changeAdjustment(null) }}
          draggable={!away && manage && !!pick}
          onDragStart={e => {
            if (away || !manage || !pick) return
            if (adjustment) changeAdjustment(null)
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
    {changedEnd > changedStart && <span className={s.keyboardSelection} aria-hidden="true"
      style={{insetInlineStart:changedStart/14.4+'%',inlineSize:(changedEnd-changedStart)/14.4+'%'}} />}
  </div>
}
