'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { SHIFT_REASON_MAX, SHIFT_SEGMENTS_MAX, type Absence, type Revision, type SeriesChange, type SeriesUndo,
  type Shift, type ShiftBoard, type ShiftResult } from '@/modules/shifts/contract'
import { moveDay, overlaps, shiftSegments, tehranMinute, validDay, validMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import kit from '../rooms.module.css'
import { useToast } from '../kit'
import { ShiftSheet } from './ShiftSheet'
import { createTeamShiftsAction, undoTeamShiftsAction, deleteAbsenceAction, deleteShiftAction, restoreShiftAction,
  saveAbsenceAction, saveShiftAction, undoSeriesChangeAction } from './actions'
import { ShiftMembers, memberAvailability } from './ShiftMembers'
import { ClockField } from './ClockField'
import { Timeline } from './Timeline'
import { DayBook } from './DayBook'
import { ShiftChevron } from './ShiftChevron'
import { absenceDraft, copyDraft, dateLabel, dayWindow, duration, offset, removeDraftPart, replacePart, shiftDraft, splitSegment, spanDuration,
  spanLabel, stamp, type Draft, type Kind } from './timelineLogic'
import plan from './planner.module.css'
import { WeekDatePicker } from './WeekDatePicker'
import { RepeatShift } from './RepeatShift'
import { SeriesDesk } from './SeriesDesk'
import type { CreatedShift } from '@/modules/shifts/write'
import { AbsenceEditor } from './AbsenceEditor'
import { RequestsDesk } from './RequestsDesk'
import { CoverageDesk } from './CoverageDesk'
import styles from './shifts.module.css'

type Props = { initialEdit?: { kind: 'shift' | 'absence'; id: number }; board: ShiftBoard; day: string; today: string; person: ShiftBoard['people'][number]; initialFilter: number | null; readOnly: boolean }
type Change = { draft: Draft; remove?: boolean }
const newPart = (kind: Kind, start: string): Draft => ({
  kind, segments: [{ start, end: stamp(start.slice(0, 10), offset(start.slice(0, 10), start) + 60) }], reason: '',
})

function shiftConflicts(board: ShiftBoard, shift: Draft) {
  return board.absences.filter(item => item.personId === shift.personId && !item.rejection &&
    shift.segments.some(part => overlaps(part, item)))
}

export function ShiftRoom({ initialEdit, board, day: anchor, today, person: initialPerson, initialFilter, readOnly }: Props) {
  const router = useRouter()
  const toast = useToast()
  const shiftForm = useId()
  const [personId, setPersonId] = useState(initialPerson.id)
  const [filter, setFilter] = useState(initialFilter)
  const person = board.people.find(p => p.id === personId) ?? initialPerson
  const [changeDay, setChangeDay] = useState<'start' | 'end' | null>(null)
  const quickEntry = useRef(false)
  const [repeat, setRepeat] = useState(false)
  const [seriesSource, setSeriesSource] = useState<Shift | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [requests, setRequests] = useState(false)
  const [calendar, setCalendar] = useState(false)

  const [ready, setReady] = useState(false)
  const roster = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    setReady(true)
    if (roster.current && window.matchMedia('(min-width: 701px)').matches) roster.current.open = true
  }, [])
  const [chosenDay, setChosenDay] = useState(anchor)
  const day = board.period === 'week' ? chosenDay : anchor
  const [selected, setSelected] = useState(0)
  const [tool, setTool] = useState<'split' | 'copy' | 'copyPart' | 'reselect' | null>(null)
  const [target, setTarget] = useState('')
  const [destinationDay, setDestinationDay] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [conflicts, setConflicts] = useState<Absence[]>([])
  const [decision, setDecision] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  useEffect(() => {
    if (!initialEdit) return
    const url = new URL(window.location.href)
    const parameter = initialEdit.kind === 'shift' ? 'reviewShift' : 'editAbsence'
    if (url.searchParams.get(parameter) !== String(initialEdit.id)) return
    const row = (initialEdit.kind === 'shift' ? board.shifts : board.absences).find(item => item.id === initialEdit.id)
    if (row) {
      const value = 'segments' in row ? shiftDraft(row) : absenceDraft(row)
      setPersonId(row.personId)
      setSelected(0)
      setDraft(value)
      setTool(null)
      setChangeDay(null)
      setError('')
      setDecision('')
      setConflicts(value.kind === 'shift' && board.canManage && !readOnly ? shiftConflicts(board, value) : [])
    }
    url.searchParams.delete(parameter)
    window.history.replaceState(null, '', url)
  }, [initialEdit, board, readOnly])

  const own = person.id === board.meId
  const manage = !readOnly && board.canManage
  const days = dayWindow(day)
  const personShifts = board.shifts.filter(s => s.personId === person.id)
  const personAbsences = board.absences.filter(a => a.personId === person.id && overlaps(a, days))
  const parts = personShifts.flatMap(s => s.segments.map((span, index) => ({ span, draft: shiftDraft(s), index })))
    .filter(p => overlaps(p.span, days)).sort((a, b) => a.span.start.localeCompare(b.span.start))
  const daily = (d: string) => board.minutes.find(m => m.personId === person.id && m.day === d)?.minutes ?? 0
  const href = (date: string, period = board.period, id = board.period === 'week' ? filter : person.id) =>
    '/counter/shifts?day=' + date + (period === 'day' ? '&period=day' : '') + (id ? '&person=' + id : '')
  function selectDay(date: string) {
    setChosenDay(date)
    const url = new URL(window.location.href)
    if (url.searchParams.get('day') === date) return
    url.searchParams.set('day', date)
    window.history.replaceState(null, '', url)
  }
  function filterBy(id: number | null) {
    setFilter(id)
    if (id) setPersonId(id)
    const url = new URL(window.location.href)
    if (id) url.searchParams.set('person', String(id))
    else url.searchParams.delete('person')
    window.history.replaceState(null, '', url)
  }
  function create(kind: Kind, quick = false, targetDay = day, from?: number, to?: number, member?: number) {
    const now = tehranMinute(new Date())
    const defaultStart = stamp(targetDay, 480)
    const start = from !== undefined ? stamp(targetDay,from) : kind === 'absence' && defaultStart <= now
      ? stamp(now.slice(0,10), (Math.floor(offset(now.slice(0,10),now) / 30) + 1) * 30)
      : defaultStart
    quickEntry.current = quick
    const value = newPart(kind,start)
    if (to !== undefined) value.segments[0].end = stamp(targetDay,to)
    open({ ...value, personId: kind === 'absence' ? board.meId : (board.period === 'week' ? member ?? filter ?? undefined : person.id) })
  }
  function edit(d: Draft | null) {
    if (lock.current) return
    if (d === null) {
      quickEntry.current = false
      setRepeat(false)
      setConfirmDelete(false)
    }
    setDraft(d); setError(''); setConflicts([]); setDecision('')
  }
  function open(d: Draft, index = 0) {
    setChangeDay(null)
    if (d.source && d.personId && d.personId !== person.id) setPersonId(d.personId)
    if (d.kind === 'shift' && !d.source && !d.copy && !quickEntry.current && !d.personId) d = { ...d, personId: person.id }
    setSelected(index); setTool(null); setTarget(''); edit(d)
  }
  function review(d: Draft, index: number) {
    open(d, index)
    if (manage) setConflicts(shiftConflicts(board, d))
  }
  function eligible(a: Absence) { return a.personId === board.meId && !readOnly && !a.rejection && a.start > tehranMinute(new Date()) }
  const held = draft?.source ?? draft?.copy?.from
  const latest = held && (draft?.kind === 'shift' ? board.shifts : board.absences).find(row => row.id === held.id)
  const outdated = held && latest?.revision !== held.revision
  const inspecting = readOnly || (draft?.kind === 'shift' ? !manage : !!draft?.source && !eligible(draft.source as Absence))
  const currentPart = draft?.segments[selected] ?? draft?.segments[0]
  const recurring = draft?.source && 'segments' in draft.source && draft.source.series ? draft.source : null
  const completeTime = !!currentPart && validMinute(currentPart.start) && validMinute(currentPart.end)
  let timingIssue = ''
  if (draft && currentPart && completeTime) {
    if (currentPart.start >= currentPart.end) timingIssue = 'پایان باید بعد از آغاز باشد. اگر شیفت از نیمه‌شب می‌گذرد، روز پایان را تغییر بده.'
  }

  const creating = draft?.kind === 'shift' && !draft.source && !draft.copy
  const members = draft?.memberIds ?? (draft?.personId ? [draft.personId] : [])
  const needsPerson = creating && !members.length
  const blocked = creating && draft && members.flatMap(id => {
    const status = memberAvailability(board,id,draft.segments)
    return status.state === 'busy' || (members.length > 1 && status.state === 'away')
      ? [board.people.find(person=>person.id===id)?.name] : []
  })
  const invalidMembers = !!blocked && blocked.length > 0
  function repeatForOthers(source: Draft) {
    quickEntry.current = true
    const startDay = source.segments[0].start.slice(0,10)
    selectDay(board.days.includes(startDay) ? startDay : day)
    open({kind:'shift',reason:'',segments:source.segments.map(part=>({...part})),memberIds:[]})
  }

  function startCopy(mode: 'copy' | 'copyPart') {
    setTarget(moveDay(day, 1))
    setTool(mode)
  }

  let copyIssue = ''
  if (draft?.copy) {
    try {
      if (shiftSegments(draft.segments)[0].start.slice(0, 10) !== draft.copy.day)
        copyIssue = 'آغاز شیفت کپی باید در روز مقصد باشد.'
    } catch (err) { copyIssue = err instanceof Error ? err.message : 'ساعت پاره‌ها را بررسی کن.' }
  }
  const canSaveShift = !busy && completeTime && !timingIssue && !invalidMembers && !needsPerson &&
    !outdated && !readOnly && !tool && !copyIssue
  const saveShiftLabel = conflicts.length ? 'رد عدم حضور و ثبت شیفت' : draft?.copy ? 'ثبت کپی شیفت'
    : creating && members.length > 1 ? 'ثبت شیفت برای ' + toFaDigits(members.length) + ' نفر' : 'ثبت شیفت'
  function openRepeat() {
    if (!draft) return
    try {
      shiftSegments(draft.segments)
      setRepeat(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ساعت شیفت را بررسی کن.')
    }
  }

  function replaceWithLatest() {
    if (!draft || !latest) return
    if (!('segments' in latest)) return open(absenceDraft(latest))
    if ((draft.copy || tool === 'copy' || tool === 'copyPart') && latest.personId !== draft.personId) {
      setError('همکار شیفت مبدأ عوض شده است. برای انتخاب دوباره، کپی را لغو کن.')
      return
    }
    const fresh = shiftDraft(latest)
    if (!draft.copy) {
      if (tool === 'copy' || tool === 'copyPart') {
        const index = latest.segments.findIndex(s => s.start === currentPart?.start && s.end === currentPart?.end)
        edit(fresh)
        setSelected(Math.max(0, index))
        if (tool === 'copyPart' && index < 0) {
          setError('پاره مبدأ تغییر کرده است. پاره را دوباره انتخاب کن.')
          setTool('reselect')
        }
        return
      }
      return open(fresh)
    }
    const { day, selection } = draft.copy
    if (!selection) return open(copyDraft(fresh, day))
    // Parts have no stable ID. Reuse only exact matches, never a new neighbour at the old index.
    const matches = latest.segments.filter(s => selection.some(p => p.start === s.start && p.end === s.end))
    if (matches.length && matches.length === selection.length) return open(copyDraft(fresh, day, matches))
    setTool('reselect')
    setError('پاره مبدأ تغییر کرده است. پاره را دوباره انتخاب کن.')
  }

  async function undoGroup(rows: CreatedShift[]) {
    try {
      const result = await undoTeamShiftsAction(rows)
      toast.say(result.ok ? 'شیفت‌های این ثبت برداشته شدند.' : result.error)
    } catch { toast.say('پاسخ نرسید. برنامه را بررسی کن.') }
    router.refresh()
  }

  function seriesSaved(rows: CreatedShift[], firstDay: string) {
    const selected = members.length > 1 || filter === null ? null : members[0]
    edit(null)
    if (board.period === 'week' && board.days.includes(firstDay)) {
      if (selected !== filter) filterBy(selected)
      selectDay(firstDay)
      router.refresh()
    } else router.push(href(firstDay, 'week', selected), { scroll: false })
    toast.say(toFaDigits(rows.length) + ' شیفت تکرارشونده ثبت شد.', () => void undoGroup(rows))
  }

  function seriesChanged(operation: SeriesChange['operation'], count: number, undo: SeriesUndo) {
    setSeriesSource(null)
    edit(null)
    router.refresh()
    toast.say(toFaDigits(count) + (operation === 'stop' ? ' نوبت لغو شد.' : ' نوبت جابه‌جا شد.'),
      () => void undoSeriesChange(undo))
  }

  async function undoSeriesChange(undo: SeriesUndo) {
    try {
      const result = await undoSeriesChangeAction(undo)
      router.refresh()
      toast.say(result.ok ? toFaDigits(result.count) + ' نوبت به برنامه قبلی برگشت.' : result.error)
    } catch { toast.say('پاسخ نرسید. برنامه را بررسی کن.') }
  }

  async function restoreOccurrence(ref: Revision) {
    try {
      const result = await restoreShiftAction(ref)
      router.refresh()
      toast.say(result.ok ? 'این نوبت به برنامه برگشت.' : result.error)
    } catch { toast.say('پاسخ نرسید. برنامه را بررسی کن.') }
  }

  async function apply(change: Change, confirm = false) {
    if (lock.current || readOnly) return
    const { draft: d, remove } = change
    const old = d.source
    const owner = d.personId ?? old?.personId ?? person.id
    lock.current = true; setBusy(true); setDestinationDay(''); setError('')
    try {
      if (!old && !remove && d.kind === 'shift' && !d.copy && d.memberIds && d.memberIds.length > 1) {
        const result = await createTeamShiftsAction(d.memberIds,d.segments)
        if (!result.ok) { setError(result.error); router.refresh(); return }
        const target = d.segments[0].start.slice(0,10)
        quickEntry.current = false
        if (filter !== null) filterBy(null)
        if (board.period === 'day' || !board.days.includes(target)) router.push(href(target,'week',null))
        else { selectDay(target); router.refresh() }
        setDraft(null)
        toast.say('شیفت برای ' + toFaDigits(result.saved.length) + ' نفر ثبت شد.', () => void undoGroup(result.saved))
        return
      }
      let result: ShiftResult
      if (remove && old) {
        result = d.kind === 'shift' ? await deleteShiftAction(old) : await deleteAbsenceAction(old)
      } else if (d.kind === 'shift') {
        result = await saveShiftAction({ personId: owner, segments: d.segments, existing: old, copyFrom: d.copy && { id: d.copy.from.id, revision: d.copy.from.revision },
          ...(confirm ? { reject: { absences: conflicts.map(({ id, revision }) => ({ id, revision })), reason: decision } } : {}) })
      } else result = await saveAbsenceAction({ ...d.segments[0], reason: d.reason, existing: old })
      if (!result.ok) {
        setPersonId(owner); setTool(null); setSelected(i => Math.min(i, d.segments.length - 1)); setDraft({ ...d, personId: owner }); setError(result.error); setConflicts(result.conflicts ?? []); setDecision('')
        router.refresh()
        return
      }
      const prior = old && ('segments' in old ? shiftDraft(old) : absenceDraft(old))
      let undo: Change
      if (remove && prior) undo = { draft: { ...prior, source: undefined } }
      else {
        const version = { id: result.id, personId: owner, revision: (old?.revision ?? 0) + 1 }
        const saved = d.kind === 'shift' ? { ...version, segments: d.segments }
          : { ...version, ...d.segments[0], reason: d.reason, rejection: null }
        undo = { draft: { ...(prior ?? d), personId: prior?.personId ?? owner, copy: undefined, source: saved }, remove: !old }
      }
      const targetDay = d.segments[0].start.slice(0,10)
      const jumpToDate = quickEntry.current && !old && !remove && !board.days.includes(targetDay)
      if (quickEntry.current && !old && !remove) {
        quickEntry.current = false
        if (board.days.includes(targetDay)) {
          if (filter !== null && owner !== filter) filterBy(owner)
          else setPersonId(owner)
          selectDay(targetDay)
        } else router.push(href(targetDay, 'week', filter !== null ? owner : null))
      }
      if (!jumpToDate) router.refresh()
      const changedDay = old && !remove && !overlaps(d.segments[selected] ?? d.segments[0], days)
      if (d.copy && !remove) setDestinationDay(d.copy.day)
      else if (changedDay) setDestinationDay((d.segments[selected] ?? d.segments[0]).start.slice(0,10))
      setDraft(null); setTool(null); setConflicts([]); setDecision('')
      const restore = result.restore
      toast.say(confirm ? 'شیفت ثبت شد. دلیل رد در سابقه عدم حضور ثبت شد.' : remove ? 'بازه حذف شد.' : d.kind === 'shift' ? 'شیفت ثبت شد.' : 'عدم حضور ثبت شد.',
        restore ? () => void restoreOccurrence(restore) : () => void apply(undo))
    } catch {
      setPersonId(owner); setDraft({ ...d, personId: owner }); setError('پاسخ ثبت نرسید. برنامه را تازه کن و وضعیت را بررسی کن.'); router.refresh()
    } finally { lock.current = false; setBusy(false) }
  }
  function drop(d: Draft) {
    if (d.kind === 'absence' && !d.reason) open(d)
    else void apply({ draft: d })
  }
  const visibleAbsences = personAbsences.filter(a => !a.rejection)
  const absenceParts = visibleAbsences.map(a => ({ draft: absenceDraft(a), index: 0, locked: !eligible(a) }))
  const dayName = dateLabel(day)
  const picker = board.canManage ? <aside className={styles.people} aria-label="انتخاب همکار">
      <details ref={roster}><summary>انتخاب همکار <b>{person.name}</b></summary>
      <div>{board.people.map(p => <button key={p.id} className={counter.cBtn} onClick={() => {
          filterBy(p.id)
          if (roster.current && window.matchMedia('(max-width: 700px)').matches) roster.current.open = false
        }}
        aria-pressed={p.id === person.id ? 'true' : undefined}>{p.name}<small>{duration(board.minutes.filter(m => m.personId === p.id).reduce((sum, m) => sum + m.minutes, 0))}</small></button>)}</div></details>
    </aside> : null
  const detail = <>
      <section className={styles.card} aria-label={'برنامه ' + person.name}>
        <div className={styles.heading}><div><small>برنامه {person.name}</small><h2>{dayName}</h2></div>
          <div className={styles.total}><small>جمع کار روز</small><strong>{duration(daily(day))}</strong></div></div>
        {readOnly && <p role="status">موتورخانه برنامه را فقط خواندنی کرده است.</p>}
        {!readOnly && <p className={styles.hint}>{manage ? 'برای تنظیم شیفت روی پاره بزن یا روی خط شیفت بکش.' : 'برای دیدن ساعت روی پاره بزن. برای ثبت عدم حضور روی خط عدم حضور بکش.'}</p>}
        <Timeline day={day} kind="shift" name={board.canManage && board.period === 'week' ? person.name : undefined} parts={parts} editable={manage && !busy} onDrop={drop} onEdit={open} />
        {(own || absenceParts.length > 0) && <Timeline day={day} kind="absence" parts={absenceParts}
          editable={own && day >= today && !readOnly && !busy} onDrop={drop} onEdit={open} />}
        <div className={styles.tools}>
          {manage && <button className={counter.cBtn} onClick={() => create('shift')}>افزودن شیفت</button>}
          {own && day >= today && !readOnly && <button className={counter.cBtn} onClick={() => create('absence')}>ثبت عدم حضور</button>}
        </div>
        {busy && <p role="status">در حال ثبت…</p>}
      </section>
      <section className={styles.card} aria-label="عدم حضورها"><h3>عدم حضور {person.name}</h3>
        {!personAbsences.length && <p className={styles.hint}>عدم حضوری برای این روز ثبت نشده است.</p>}
        {personAbsences.map(a => <article key={a.id} className={styles.note}>
          <b>{spanLabel(a)}</b><small>{a.rejection ? 'رد شده' : 'در انتظار بررسی'}</small><p>{a.reason}</p>
          {a.rejection && <p>دلیل رد • {a.rejection.reason} ({a.rejection.byName})</p>}
          {eligible(a) && <button className={counter.cBtn} onClick={() => open(absenceDraft(a))}>ویرایش عدم حضور</button>}
          {manage && !a.rejection && personShifts.filter(s => s.segments.some(part => overlaps(part, a))).map(s =>
            <button className={counter.cBtn} key={s.id} onClick={() => void apply({ draft: shiftDraft(s) })}>بررسی تعارض شیفت {spanLabel(s.segments[0])}</button>)}
        </article>)}
      </section>
  </>
  function viewRequest(item: Absence, action?: 'absence' | Shift) {
    const shift = typeof action === 'object' ? action : null
    const overlap = shift?.segments.find(part => overlaps(part, item))
    const target = overlap && overlap.start > item.start ? overlap.start : item.start
    const date = target.slice(0, 10)
    const member = board.canManage ? item.personId : null
    const canShowHere = board.period === 'week' && board.days.includes(date)
    const currentShift = canShowHere && shift && board.shifts.find(row => row.id === shift.id)
    const currentAbsence = canShowHere && action === 'absence' && board.absences.find(row => row.id === item.id)
    setRequests(false)
    if (currentShift || currentAbsence || (canShowHere && !action)) {
      if (member) filterBy(member)
      selectDay(date)
      if (currentShift) {
        const value = shiftDraft(currentShift)
        review(value, Math.max(0, currentShift.segments.findIndex(part => overlaps(part, item))))
      }
      if (currentAbsence) open(absenceDraft(currentAbsence))
      return
    }
    const editQuery = shift ? '&reviewShift=' + shift.id : action === 'absence' ? '&editAbsence=' + item.id : ''
    router.push(href(date, 'week', member) + editQuery, { scroll: false })
  }
  const coverage = board.canManage ? <CoverageDesk key={day} day={day} readOnly={readOnly} /> : null
  const previousDay = <Link className={counter.cBtn} href={href(moveDay(day, -1))} scroll={false}
    aria-label="روز قبل" title="روز قبل"><ShiftChevron direction="previous" /></Link>
  const nextDay = <Link className={counter.cBtn} href={href(moveDay(day, 1))} scroll={false}
    aria-label="روز بعد" title="روز بعد"><ShiftChevron direction="next" /></Link>
  const todayLink = <Link className={counter.cBtn + ' ' + plan.todayLink} href={href(today)} scroll={false}
    aria-current={day === today ? 'date' : undefined}>امروز</Link>
  const toolbar = board.period === 'day'
    ? <nav className={styles.tools} aria-label="تاریخ برنامه">
      <Link className={counter.cBtn} href={href(day, 'week', filter)} scroll={false}>تقویم روز</Link>
      <div>{previousDay}{day !== today && todayLink}{nextDay}</div>
    </nav>
    : <nav className={plan.toolbar} aria-label="تاریخ برنامه">
      {todayLink}
      <div className={plan.dateSteps}>
        {previousDay}
        <button className={counter.cBtn} aria-label="انتخاب تاریخ" aria-description={dayName}
          aria-haspopup="dialog" aria-expanded={calendar} data-selected-date={day}
          onClick={() => setCalendar(true)}><span>{dayName}</span><ShiftChevron direction="down" /></button>
        {nextDay}
      </div>
    </nav>
  const destination = destinationDay && <Link className={counter.cBtn} href={href(destinationDay)}>دیدن روز مقصد</Link>
  return <div className={styles.room} data-shift-room aria-busy={!ready || busy} inert={!ready}>
    {board.period === 'day' && picker}
    <section className={styles.book} aria-label="دفتر برنامه">

      {readOnly && board.period === 'week' && <p role="status">برنامه فقط خواندنی است.</p>}
      {board.period === 'week' ? <DayBook key={day} board={board} day={day} today={today} filter={filter} setFilter={filterBy}
        toolbar={toolbar} coverage={coverage} destination={destination} create={readOnly ? null : (kind,date,from,to,member) => create(kind,true,date,from,to,member)}
        open={open} review={review} mayEditAbsence={eligible} copy={(source, part) => { open(source, part); startCopy('copy') }}
        repeatForOthers={repeatForOthers} manageSeries={setSeriesSource} requests={() => setRequests(true)} /> : <>{toolbar}{detail}<div className={styles.tools}>
          <button type="button" className={counter.cBtn} onClick={() => setRequests(true)}>درخواست‌های {board.canManage ? 'تیم' : 'من'}</button>
          {coverage}
        </div></>}

    </section>
    {board.period === 'day' && destination}
    <div className={styles.notices}>{toast.view}</div>
    <ShiftSheet compact open={calendar} onClose={() => setCalendar(false)} title="انتخاب تاریخ" tone="night">
      {calendar && <WeekDatePicker day={day} today={today} onPick={d => {
        setCalendar(false)
        if (board.days.includes(d)) selectDay(d)
        else router.push(href(d, 'week'))
      }} />}
    </ShiftSheet>
    {requests && <RequestsDesk close={() => setRequests(false)} me={board.meId} team={board.canManage} readOnly={readOnly}
      create={() => {
        setRequests(false)
        create('absence', true, day < today ? today : day)
      }} view={viewRequest} />}
    {draft?.kind === 'absence' && currentPart && <AbsenceEditor key={draft.source?.id + '/' + draft.source?.revision}
      today={today} name={board.people.find(item => item.id === draft.personId)?.name ?? person.name}
      span={currentPart} reason={draft.reason} source={draft.source as Absence | undefined}
      editable={!inspecting} busy={busy} error={error} outdated={!!outdated}
      reload={latest ? replaceWithLatest : undefined}
      close={() => edit(null)}
      change={(span, reason) => edit({ ...draft, segments: [span], reason })}
      save={() => void apply({ draft })}
      remove={() => void apply({ draft, remove: true })} />}
    <ShiftSheet open={draft?.kind === 'shift'} wide={!!creating} title={draft?.copy ? 'کپی شیفت' : inspecting ? 'ساعت شیفت' : draft?.source ? 'ویرایش شیفت' : 'افزودن شیفت'} tone="night" onClose={() => edit(null)}
      footer={draft?.kind === 'shift' && !inspecting && <div className={styles.shiftFooter}>
        {creating && <p role="status">{needsPerson ? 'یک یا چند همکار را انتخاب کن.'
          : toFaDigits(members.length) + ' همکار انتخاب شده'}</p>}
        <div className={styles.shiftFooterButtons}>
          <button className={counter.cBtn} form={shiftForm} type="submit" data-tone="cream" data-solid disabled={!canSaveShift}>{saveShiftLabel}</button>
          {creating && <button className={counter.cBtn} type="button" aria-haspopup="dialog"
            disabled={busy || needsPerson || !completeTime || !!timingIssue || !!tool} onClick={openRepeat}>تکرار شیفت</button>}
          <button className={counter.cBtn} type="button" disabled={busy} onClick={() => edit(null)}>لغو</button>
        </div>
      </div>}>
      {draft?.kind === 'shift' && inspecting && currentPart && <div className={styles.note}>
        <b>{spanLabel(currentPart)}</b><p>{duration(spanDuration(currentPart))}</p>
      </div>}
      {draft?.kind === 'shift' && !inspecting && <form id={shiftForm} className={styles.editor + ' ' + kit.night} onSubmit={e => {
        e.preventDefault()
        if (canSaveShift) void apply({ draft }, conflicts.length > 0)
      }}>
        {(draft.source || draft.copy) && <p>{board.people.find(p => p.id === (draft.personId ?? person.id))?.name} • {currentPart && validMinute(currentPart.start) ? dateLabel(currentPart.start.slice(0,10)) : dayName} • وقت تهران</p>}
        {recurring && !tool && !outdated && <div className={styles.seriesEditor}>
          <p>{recurring.series?.override ? 'این نوبت جداگانه ویرایش شده است.' : 'تغییرهای این فرم فقط برای همین شیفت ثبت می‌شوند.'}</p>
          <button className={counter.cBtn} type="button" disabled={busy} aria-haspopup="dialog"
            onClick={() => setSeriesSource(recurring)}>مدیریت تکرار</button>
        </div>}
        {draft.source && draft.personId !== draft.source.personId && <p>انتقال شیفت از {board.people.find(p=>p.id === draft.source?.personId)?.name} به {board.people.find(p=>p.id === draft.personId)?.name}</p>}
        <fieldset className={styles.editorLayout} data-roster={creating || undefined} disabled={busy}>
          {tool !== 'reselect' && draft.segments.length > 1 && <div className={styles.tools} aria-label="انتخاب پاره">
            {draft.segments.map((_, i) => <button className={counter.cBtn} key={i} type="button" aria-pressed={selected === i}
              onClick={() => { setSelected(i); setTool(null) }}>پاره {toFaDigits(i + 1)}</button>)}</div>}
          {tool !== 'reselect' && currentPart && <section className={styles.timeSection} aria-label="زمان شیفت">
            <div className={styles.timeHead}>
              <h3>زمان شیفت</h3>
              {completeTime && !timingIssue && <span>{duration(spanDuration(currentPart))}</span>}
            </div>
            <button className={counter.cBtn} type="button" aria-label="انتخاب روز آغاز"
              data-selected-date={currentPart.start.slice(0,10)} aria-haspopup="dialog" aria-expanded={changeDay === 'start'}
              onClick={() => setChangeDay('start')}>
              روز شیفت • {dateLabel(currentPart.start.slice(0,10))} <ShiftChevron direction="down" />
            </button>
            <div className={styles.dates}>
              {(['start', 'end'] as const).map(key => {
                const label = key === 'start' ? 'آغاز' : 'پایان'
                const selectedDay = currentPart[key].slice(0,10)
                return <ClockField key={selected + key + (draft.source?.revision ?? 0)}
                  label={'ساعت ' + label} value={currentPart[key].slice(11)}
                  onChange={time => edit(replacePart(draft,selected,{...currentPart,[key]:selectedDay + 'T' + time}))} />
              })}
            </div>
            <p className={styles.fieldHint}>مثلاً ۸ برای ۰۸:۰۰ یا ۸۳۰ برای ۰۸:۳۰</p>
            <button type="button" className={plan.textButton} aria-label="انتخاب روز پایان"
              data-selected-date={currentPart.end.slice(0,10)} aria-haspopup="dialog" aria-expanded={changeDay === 'end'}
              onClick={() => setChangeDay('end')}>
              {currentPart.end.slice(0,10) === currentPart.start.slice(0,10)
                ? 'پایان در روز دیگر؟' : 'روز پایان • ' + dateLabel(currentPart.end.slice(0,10))}
            </button>
            {timingIssue && <p className={styles.timingIssue} role="status">{timingIssue}</p>}
            {draft.segments.length > 1 && <button className={counter.cBtn} type="button" onClick={() => {
              setSelected(0); setTool(null); edit(removeDraftPart(draft, selected))
            }}>حذف این پاره</button>}
          </section>}
          {creating && <ShiftMembers board={board} ids={members} segments={draft.segments}
            change={ids=>edit({...draft,memberIds:ids,personId:ids[0]})}/>}
          {invalidMembers && <p role="status" className={styles.hint}>این افراد در بازه انتخابی در دسترس نیستند • {blocked && blocked.join('، ')}. ساعت را تغییر بده یا تیکشان را بردار.</p>}
          {!tool && currentPart && <details className={styles.moreTools}><summary>شیفت چندبخشی و کپی</summary><div className={styles.tools}>
            {draft.segments.length < SHIFT_SEGMENTS_MAX && <>
              <button className={counter.cBtn} type="button" onClick={() => {
                const end = draft.segments.at(-1)!.end
                if (validMinute(end)) { setSelected(draft.segments.length); edit({ ...draft, segments: [...draft.segments, newPart('shift', end).segments[0]] }) }
              }}>افزودن پاره</button>
              <button className={counter.cBtn} type="button" disabled={!validMinute(currentPart.start) || !validMinute(currentPart.end) || spanDuration(currentPart) < 2}
                onClick={() => {
                  const base = currentPart.start.slice(0, 10)
                  setTarget(stamp(base, Math.floor((offset(base, currentPart.start) + offset(base, currentPart.end)) / 2)))
                  setTool('split')
                }}>تقسیم پاره</button>
            </>}
            {draft.source && <button className={counter.cBtn} type="button" onClick={() => startCopy('copy')}>کپی شیفت به روز دیگر</button>}
            {draft.source && draft.segments.length > 1 && <button className={counter.cBtn} type="button"
              onClick={() => startCopy('copyPart')}>کپی همین پاره به روز دیگر</button>}
          </div></details>}
          {tool && tool !== 'reselect' && <div className={styles.segment}>
            {tool === 'split' ? <div className={styles.dates}>
              <label className={kit.field}>روز تقسیم
                <input type="date" dir="ltr" className={kit.input} value={target.slice(0,10)}
                  onChange={e => setTarget(e.target.value + 'T' + target.slice(11))} />
              </label>
              <ClockField label="زمان تقسیم" value={target.slice(11)}
                onChange={time => setTarget(target.slice(0,10) + 'T' + time)} />
            </div> : <label>روز مقصد
              <input className={kit.input} type="date" dir="ltr" value={target} onChange={e => setTarget(e.target.value)} />
              {validDay(target) && <small aria-hidden="true">{dateLabel(target)}</small>}
            </label>}
            <div className={styles.tools}><button className={counter.cBtn} type="button" onClick={() => {
              try {
                if (tool === 'split') {
                  edit(splitSegment(draft, selected, target)); setSelected(selected + 1)
                } else {
                  if (!validDay(target) || !draft.segments.every(s => validMinute(s.start) && validMinute(s.end)))
                    throw Error('روز مقصد و ساعت پاره‌ها را بررسی کن.')
                  const parts = tool === 'copyPart' && currentPart ? [currentPart] : draft.segments
                  if (target === parts[0].start.slice(0, 10)) throw Error('روز دیگری را انتخاب کن.')
                  edit(copyDraft(draft, target, parts)); setSelected(0)
                }
                setTool(null)
              } catch (err) { setError(err instanceof Error ? err.message : 'بازه را بررسی کن.') }
            }}>{tool === 'split' ? 'تقسیم در این ساعت' : 'آماده کردن کپی'}</button>
            <button className={counter.cBtn} type="button" onClick={() => setTool(null)}>انصراف</button></div>
          </div>}
          {(error || copyIssue) && <p role="alert">{error || copyIssue}</p>}
          {outdated && latest && tool !== 'reselect' && <button className={counter.cBtn} type="button" onClick={replaceWithLatest}>
            جایگزینی پیش‌نویس با نسخه تازه</button>}
          {tool === 'reselect' && latest && 'segments' in latest && <div className={styles.tools}>
            {latest.segments.map((part, i) => <button key={part.start} className={counter.cBtn} type="button" onClick={() => {
              if (draft.copy) open(copyDraft(shiftDraft(latest), draft.copy.day, [part]))
              else { edit(shiftDraft(latest)); setSelected(i); setTool('copyPart') }
            }}>انتخاب پاره {toFaDigits(i + 1)} • {spanLabel(part)}</button>)}
          </div>}
          {conflicts.length > 0 && <section className={styles.note}><h3>عدم حضورهای هم‌زمان</h3>
            {conflicts.map(a => <p key={a.id}>{spanLabel(a)} • {a.reason}</p>)}
            <label>دلیل رد عدم حضور<textarea className={kit.textarea} required maxLength={SHIFT_REASON_MAX} value={decision} onChange={e => setDecision(e.target.value)} /></label>
          </section>}
          {draft.source && !outdated && !tool && <div className={styles.tools}>
            <button className={counter.cBtn} type="button"
              onClick={() => repeatForOthers(shiftDraft(draft.source as Shift))}>همین شیفت برای همکار دیگر</button>
            <button className={counter.cBtn} type="button" aria-haspopup="dialog" onClick={() => setConfirmDelete(true)}>
              {recurring ? 'حذف همین شیفت' : 'حذف کل شیفت'}
            </button>
          </div>}
        </fieldset>
      </form>}
    </ShiftSheet>
    <ShiftSheet open={confirmDelete && draft?.kind === 'shift' && !!draft.source} compact title={recurring ? 'حذف همین شیفت' : 'حذف کل شیفت'}
      tone="night" onClose={() => setConfirmDelete(false)}
      footer={<div className={styles.shiftFooterButtons}>
        <button className={counter.cBtn} type="button" onClick={() => setConfirmDelete(false)}>نگه داشتن شیفت</button>
        <button className={counter.cBtn} data-tone="red" type="button" disabled={busy || !!outdated} onClick={() => {
          setConfirmDelete(false)
          if (draft?.kind === 'shift' && draft.source) void apply({ draft, remove: true })
        }}>تأیید حذف شیفت</button>
      </div>}>
      <p>{recurring ? 'همین نوبت از تقویم برداشته می‌شود.' : 'همه ساعت‌های این شیفت از تقویم برداشته می‌شوند.'}</p>
    </ShiftSheet>
    {seriesSource && manage && <SeriesDesk source={seriesSource} people={board.people}
      close={() => setSeriesSource(null)} saved={seriesChanged} />}
    {repeat && creating && draft && <RepeatShift
      people={board.people.filter(item => members.includes(item.id))}
      segments={draft.segments} today={today} close={() => setRepeat(false)} saved={seriesSaved} />}
    <ShiftSheet compact open={!!changeDay && !!draft} onClose={() => setChangeDay(null)} tone="night"
      title={changeDay === 'start' ? 'انتخاب روز آغاز' : 'انتخاب روز پایان'}>
      {changeDay && currentPart && draft && <WeekDatePicker key={changeDay} day={currentPart[changeDay].slice(0,10)} today={today}
        todayLabel="انتخاب امروز" onPick={picked => {
          const updated = { ...currentPart, [changeDay]: picked + currentPart[changeDay].slice(10) }
          if (changeDay === 'start') {
            const daysApart = offset(currentPart.start.slice(0,10), currentPart.end.slice(0,10) + 'T00:00') / 1440
            updated.end = moveDay(picked, daysApart) + currentPart.end.slice(10)
          }
          edit(replacePart(draft, selected, updated))
          setChangeDay(null)
        }} />}
    </ShiftSheet>
  </div>
}
