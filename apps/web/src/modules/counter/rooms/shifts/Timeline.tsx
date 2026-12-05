'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent } from 'react'
import type { Span } from '@/modules/shifts/contract'
import { clamp, clock, draggedSpan, duration, offset, replacePart, spanDuration, spanLabel, stamp,
  type Draft, type DragMode, type Kind, type Part } from './timelineLogic'
import styles from './shifts.module.css'

type Gesture = { id: number; x: number; y: number; anchor: number; mode: DragMode; part: Part; moved: boolean }
type Props = {
  day: string; kind: Kind; name?: string; parts: Part[]; editable: boolean
  onDrop: (draft: Draft) => void; onEdit: (draft: Draft, index: number) => void
}
const dayMinutes = 1440
const percent = (minutes: number) => (100 * minutes / dayMinutes) + '%'
type Mark = { span: Span; part?: Part }

/** Keep each time label on its interval, moving colliding labels up one line. */
function placeLabels(marks: Mark[], day: string, width: number) {
  const edges: number[] = []
  const labelWidth = Math.min(106, width)
  return marks.map(mark => {
    const start = clamp(offset(day, mark.span.start), 0, dayMinutes)
    const end = clamp(offset(day, mark.span.end), 0, dayMinutes)
    const center = ((start + end) / 2) * width / dayMinutes
    const x = clamp(center - labelWidth / 2, 0, width - labelWidth)
    let level = edges.findIndex(edge => edge + 3 <= x)
    if (level < 0) level = edges.length
    edges[level] = x + labelWidth
    return { ...mark, x, center, level, labelWidth }
  })
}

export function Timeline({ day, kind, name, parts, editable, onDrop, onEdit }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const handledTouch = useRef(false)
  const active = useRef<Gesture | null>(null)
  const [ghost, setGhost] = useState<Span | null>(null)
  const [width, setWidth] = useState(300)
  const keyboardHint = useId()
  const keyboard = useRef<Span | null>(null)
  const label = kind === 'shift' ? 'شیفت' : 'عدم حضور'
  useEffect(() => {
    const el = track.current!
    const observer = new ResizeObserver(() => setWidth(el.clientWidth))
    setWidth(el.clientWidth); observer.observe(el)
    return () => observer.disconnect()
  }, [])
  function cancel() {
    const g = active.current
    active.current = null; keyboard.current = null
    if (g && track.current?.hasPointerCapture(g.id)) track.current.releasePointerCapture(g.id)
    setGhost(null)
  }
  useEffect(() => {
    function escape(e: KeyboardEvent) { if (e.key === 'Escape') cancel() }
    window.addEventListener('keydown', escape)
    window.addEventListener('blur', cancel)
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('blur', cancel) }
  }, [])
  function minute(x: number) {
    const rect = track.current!.getBoundingClientRect()
    return 15 * Math.round(clamp((rect.right - x) / rect.width, 0, 1) * dayMinutes / 15)
  }
  function start(e: PointerEvent<HTMLDivElement>) {
    if (active.current || !e.isPrimary || e.button !== 0) return
    handledTouch.current = false
    const hit = (e.target as Element).closest<HTMLElement>('[data-part]')
    if (!editable && !hit) return
    cancel()
    const anchor = minute(e.clientX)
    const part = hit ? parts[Number(hit.dataset.part)] : {
      draft: { kind, reason: '', segments: [{ start: stamp(day, anchor), end: stamp(day, anchor + 30) }] }, index: 0,
    }
    const mode = (e.target as Element).closest<HTMLElement>('[data-mode]')?.dataset.mode as DragMode || 'new'
    track.current!.setPointerCapture(e.pointerId)
    active.current = { id: e.pointerId, x: e.clientX, y: e.clientY, mode, anchor, part, moved: false }
  }
  function update(e: PointerEvent<HTMLDivElement>, finish: boolean) {
    const g = active.current
    if (!g || g.id !== e.pointerId) return
    const dx = Math.abs(g.x - e.clientX), dy = Math.abs(g.y - e.clientY)
    if (!g.moved && dy > 6 && dy > dx) { cancel(); return }
    g.moved ||= dx >= 4
    const s = draggedSpan(day, g.mode, g.anchor, minute(e.clientX), g.part.draft.segments[g.part.index])
    const canMove = editable && !g.part.locked
    if (!finish) { if (g.moved && canMove) setGhost(s); return }
    cancel()
    // A touch ending over a newly opened sheet can otherwise activate its cancel key.
    handledTouch.current = e.pointerType === 'touch' && (g.moved && canMove || !g.moved && g.mode !== 'new')
    if (g.moved && canMove) onDrop(replacePart(g.part.draft, g.part.index, s))
    if (!g.moved && g.mode !== 'new') onEdit(g.part.draft, g.part.index)
  }
  function key(e: ReactKeyboardEvent, part: Part) {
    if (active.current) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      const next = keyboard.current
      cancel()
      if (next && editable) onDrop(replacePart(part.draft, part.index, next))
      else onEdit(part.draft, part.index)
      return
    }
    if (!editable || part.locked || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return
    e.preventDefault()
    const mode = e.shiftKey ? 'end' : e.altKey ? 'start' : 'move'
    const span = keyboard.current ?? part.draft.segments[part.index]
    keyboard.current = draggedSpan(day, mode, 0, e.key === 'ArrowLeft' ? 1 : -1, span)
    setGhost(keyboard.current)
  }
  function geometry(s: Span) {
    const a = clamp(offset(day, s.start), 0, dayMinutes)
    const b = clamp(offset(day, s.end), 0, dayMinutes)
    return { insetInlineStart: percent(a), inlineSize: percent(b - a) }
  }
  const marks: Mark[] = []
  for (const part of parts) {
    const span = part.draft.segments[part.index]
    const previous = marks.at(-1)
    if (kind === 'shift' && previous && previous.span.end < span.start) {
      marks.push({ span: {start: previous.span.end, end: span.start} })
    }
    marks.push({span, part})
  }
  const placed = placeLabels(marks, day, width)
  return <section className={styles.lane} aria-label={'خط زمان ' + label + (name ? ' ' + name : '')}>
    <h3>{name ?? (kind === 'shift' ? 'ساعت کار' : label)}</h3>
    {editable && <span id={keyboardHint} className="sr-only">پیکان چپ یک دقیقه جلو و راست یک دقیقه عقب می‌برد.
      با شیفت پایان و با آلت آغاز را تغییر بده. ورود ثبت می‌کند و گریز لغو می‌کند.</span>}
    {placed.length > 0 && <div className={styles.labels} style={{ blockSize: (1 + Math.max(...placed.map(l => l.level))) * 48 }}>
      {placed.map(({span, part, x, center, level, labelWidth}, i) => <div key={i}>
        <i className={styles.leader} style={{ insetInlineStart: center, blockSize: 5 + level * 48 }} />
        {part ? <button className={styles.chartLabel} data-label={kind} style={{ insetInlineStart: x, insetBlockEnd: level * 48 + 4, inlineSize: labelWidth }}
          onClick={() => onEdit(part.draft, part.index)} aria-label={label + ' ' + spanLabel(span)}>
          <bdi>{clock(span.start)} – {clock(span.end)}</bdi><small>{duration(spanDuration(span))}</small>
        </button> : <span className={styles.gapLabel} style={{ insetInlineStart: x, insetBlockEnd: level * 48 + 4, inlineSize: labelWidth }}>
          فاصله آزاد<small>{duration(spanDuration(span))}</small></span>}
      </div>)}
    </div>}
    <div ref={track} className={styles.track} data-track={kind} data-editable={editable}
      onPointerDown={start} onPointerMove={e => update(e, false)} onPointerUp={e => update(e, true)}
      onTouchEnd={e => { if (handledTouch.current) { e.preventDefault(); handledTouch.current = false } }}
      onLostPointerCapture={cancel} onPointerCancel={cancel}>
      {parts.map((part, i) => {
        const s = part.draft.segments[part.index]
        const canEdit = editable && !part.locked
        return <div className={styles.part} key={part.draft.source!.id + '/' + part.index} data-kind={kind}
          role="button" tabIndex={0} aria-label={label + ' ' + spanLabel(s)} aria-describedby={canEdit ? keyboardHint : undefined}
          onKeyDown={e => key(e, part)} onBlur={() => { if (keyboard.current) cancel() }}
          data-mode="move" data-part={i} style={geometry(s)} title={spanLabel(s)}>
          {canEdit && offset(day, s.start) >= 0 && <span className={styles.handle} data-mode="start" aria-hidden="true" />}
          <span className={styles.barInk} aria-hidden="true" />
          {canEdit && offset(day, s.end) <= dayMinutes && <span className={styles.handle} data-mode="end" aria-hidden="true" />}
        </div>
      })}
      {ghost && <div className={styles.ghost} style={geometry(ghost)} />}
    </div>
    <div className={styles.ticks} aria-hidden="true">{['۰۰','۰۶','۱۲','۱۸','۲۴'].map(t => <bdi key={t}>{t}</bdi>)}</div>
    {ghost && <output className={styles.feedback}>{spanLabel(ghost)} • {duration(spanDuration(ghost))}</output>}
  </section>
}
