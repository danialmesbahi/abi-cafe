'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { SHIFT_SEGMENTS_MAX, type Absence, type AbsenceDecisionScope, type Revision, type SeriesChange, type SeriesUndo,
  type Shift, type ShiftBoard, type ShiftResult } from '@/modules/shifts/contract'
import type { AbsenceSeriesChange } from '@/modules/shifts/absenceSeriesContract'
import { coverageRoleKey, type CoverageBand } from '@/modules/shifts/coverage'
import { absenceImpact } from '@/modules/shifts/absenceImpact'
import { moveDay, overlaps, shiftSegments, tehranMinute, validDay, validMinute } from '@/modules/shifts/time'
import counter from '../../components/counter.module.css'
import kit from '../rooms.module.css'
import { ShiftSheet } from './ShiftSheet'
import { createTeamShiftsAction, undoTeamShiftsAction, deleteAbsenceAction, deleteShiftAction, restoreShiftAction,
  readRequestReviewAction, saveAbsenceAction, saveShiftAction, undoSeriesChangeAction, previewAbsenceRepeatAction,
  saveAbsenceRepeatAction, undoAbsenceRepeatAction, previewAbsenceSeriesAction, applyAbsenceSeriesAction,
  undoAbsenceSeriesAction } from './actions'
import { ShiftAssignee, ShiftMembers, memberAvailability } from './ShiftMembers'
import { ClockField } from './ClockField'
import { DayBook } from './DayBook'
import { useShiftDateNavigation } from './ShiftDateNavigation'
import { shiftWorkspaceHref, type RequestCalendarTarget } from './calendarContext'
import { absenceDraft, copyDraft, dateLabel, dayWindow, duration, offset, removeDraftPart, replacePart, shiftDraft, splitSegment, spanDuration,
  spanLabel, stamp, type Draft, type Kind } from './timelineLogic'
import plan from './planner.module.css'
import { openDatePicker, WeekDatePicker } from './WeekDatePicker'
import { RepeatShift } from './RepeatShift'
import { SeriesDesk } from './SeriesDesk'
import type { CreatedShift } from '@/modules/shifts/write'
import { Field, Input } from '@/ui/Field'
import { useToast } from '@/ui/Toast'
import { Icon } from '@/ui/Icon'
import { AbsenceEditor } from './AbsenceEditor'
import { AbsenceSeriesDesk } from './AbsenceSeriesDesk'
import { RequestsDesk, type RequestReturnPoint, type RequestSelection } from './RequestsDesk'
import { AbsenceConflictDecision } from './AbsenceConflictDecision'
import { CoverageDesk } from './CoverageDesk'
import styles from './shifts.module.css'

type Props = { initialEdit?: { kind: 'shift' | 'absence'; id: number }; board: ShiftBoard; day: string; today: string; initialFilter: number | null; initialRequestMinute?: number; readOnly: boolean }
type Change = { draft: Draft; remove?: boolean }
type RequestEditor = 'create' | { requestId: number; source: Absence | Shift }
type CoverageReview = { band: CoverageBand; returnToPlan: () => void }
type Destination = { day: string; person?: number; minute?: number }
const newPart = (kind: Kind, start: string): Draft => ({
  kind, segments: [{ start, end: stamp(start.slice(0, 10), offset(start.slice(0, 10), start) + 60) }], reason: '',
})

function shiftConflicts(board: ShiftBoard, shift: Draft) {
  return board.absences.filter(item => item.personId === shift.personId && !item.rejection &&
    shift.segments.some(part => overlaps(part, item)))
}

export function ShiftRoom({ initialEdit, board, day: anchor, today, initialFilter, initialRequestMinute, readOnly }: Props) {
  const router = useRouter()
  const queryDay = useSearchParams().get('day')
  const toast = useToast({ keepUndo: true })
  const shiftForm = useId()
  const [filter, setFilter] = useState(initialFilter)
  const [changeDay, setChangeDay] = useState<'start' | 'end' | null>(null)
  const quickEntry = useRef(false)
  const [repeat, setRepeat] = useState(false)
  const [seriesSource, setSeriesSource] = useState<Shift | null>(null)
  const [absenceSeriesSource, setAbsenceSeriesSource] = useState<Absence | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [requests, setRequests] = useState(false)
  const [requestSelection, setRequestSelection] = useState<RequestSelection>(
    { queue: 'upcoming', mine: !board.canManage, page: 1 })
  const [requestEditor, setRequestEditor] = useState<RequestEditor | null>(null)
  const [requestNotice, setRequestNotice] = useState('')
  const [requestListVersion, setRequestListVersion] = useState(0)
  const [openingRequest, setOpeningRequest] = useState(false)
  const requestRead = useRef(0)
  const requestReturnPoint = useRef<RequestReturnPoint | null>(null)
  const [calendar, setCalendar] = useState(false)

  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const day = queryDay && board.days.includes(queryDay) ? queryDay : anchor
  const dateButton = useRef<HTMLButtonElement>(null)
  const { focusDay, pendingDay, pushDay } = useShiftDateNavigation(day, dateButton, ready)
  const [coverageReview, setCoverageReview] = useState<CoverageReview | null>(null)
  const [requestFocus, setRequestFocus] = useState(initialRequestMinute === undefined ? null
    : { day: anchor, minute: initialRequestMinute })
  const [selected, setSelected] = useState(0)
  const [tool, setTool] = useState<'split' | 'copy' | 'copyPart' | 'reselect' | null>(null)
  const [target, setTarget] = useState('')
  const [destination, setDestination] = useState<Destination | null>(null)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [conflicts, setConflicts] = useState<Absence[]>([])
  const [decision, setDecision] = useState('')
  const [decisionScope, setDecisionScope] = useState<AbsenceDecisionScope>('overlap')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  useEffect(() => {
    if (initialRequestMinute === undefined) return
    const url = new URL(window.location.href)
    if (url.searchParams.get('focusMinute') !== String(initialRequestMinute)) return
    url.searchParams.delete('focusMinute')
    window.history.replaceState(null, '', url)
  }, [initialRequestMinute])
  useEffect(() => {
    if (!initialEdit) return
    const url = new URL(window.location.href)
    const parameter = initialEdit.kind === 'shift' ? 'reviewShift' : 'editAbsence'
    if (url.searchParams.get(parameter) !== String(initialEdit.id)) return
    const row = (initialEdit.kind === 'shift' ? board.shifts : board.absences).find(item => item.id === initialEdit.id)
    if (row) {
      const value = 'segments' in row ? shiftDraft(row) : absenceDraft(row)
      setSelected(0)
      setDraft(value)
      setTool(null)
      setChangeDay(null)
      setError('')
      setDecision('')
      setDecisionScope('overlap')
      setConflicts(value.kind === 'shift' && board.canManage && !readOnly ? shiftConflicts(board, value) : [])
    }
    url.searchParams.delete(parameter)
    window.history.replaceState(null, '', url)
  }, [initialEdit, board, readOnly])

  const manage = !readOnly && board.canManage
  const coverageBand = manage ? coverageReview?.band : undefined
  const editorBoard = coverageBand
    ? { ...board, people: board.people.filter(person => coverageRoleKey(person.title) === coverageRoleKey(coverageBand.role)) }
    : board
  const days = dayWindow(day)
  function href(date: string, id = filter, focusMinute?: number) {
    const query = new URLSearchParams({ day: date })
    if (id !== null) query.set('person', String(id))
    if (focusMinute !== undefined) query.set('focusMinute', String(focusMinute))
    return shiftWorkspaceHref(query)
  }
  function selectDay(date: string) {
    setCoverageReview(null)
    setRequestFocus(null)
    const url = new URL(window.location.href)
    if (url.searchParams.get('day') === date) return
    url.searchParams.set('day', date)
    window.history.replaceState(null, '', url)
  }
  function filterBy(id: number | null) {
    setFilter(id)
    setRequestFocus(null)
    const url = new URL(window.location.href)
    if (id) url.searchParams.set('person', String(id))
    else url.searchParams.delete('person')
    window.history.replaceState(null, '', url)
  }
  function create(kind: Kind, targetDay = day, from?: number, to?: number, member?: number) {
    const now = tehranMinute(new Date())
    const defaultStart = stamp(targetDay, 480)
    const start = from !== undefined ? stamp(targetDay,from) : kind === 'absence' && defaultStart <= now
      ? stamp(now.slice(0,10), (Math.floor(offset(now.slice(0,10),now) / 30) + 1) * 30)
      : defaultStart
    quickEntry.current = true
    const value = newPart(kind,start)
    if (to !== undefined) value.segments[0].end = stamp(targetDay,to)
    open({ ...value, personId: kind === 'absence' ? board.meId : member ?? (coverageBand ? undefined : filter ?? undefined) })
  }
  function edit(d: Draft | null) {
    if (lock.current) return
    if (d === null) {
      quickEntry.current = false
      setRepeat(false)
      setAbsenceSeriesSource(null)
      setConfirmDelete(false)
    }
    setDraft(d); setError(''); setConflicts([]); setDecision('')
    setDecisionScope('overlap')
  }
  function open(d: Draft, index = 0) {
    setChangeDay(null)
    setSelected(index); setTool(null); setTarget(''); edit(d)
  }
  function review(d: Draft, index: number) {
    open(d, index)
    if (manage) setConflicts(shiftConflicts(board, d))
  }
  function closeRequests() {
    requestRead.current++
    requestReturnPoint.current = null
    setOpeningRequest(false)
    setRequestNotice('')
    setRequests(false)
  }
  function returnToRequests(notice = '') {
    if (!requestEditor) return
    setRequestEditor(null)
    setRequestNotice(notice)
    setRequests(true)
  }
  function closeEditor() {
    if (lock.current) return
    requestRead.current++
    setOpeningRequest(false)
    edit(null)
    returnToRequests()
  }
  function eligible(a: Absence) { return a.personId === board.meId && !readOnly && !a.rejection && a.start > tehranMinute(new Date()) }
  const held = draft?.source ?? draft?.copy?.from
  const boardVersion = held && (draft?.kind === 'shift' ? board.shifts : board.absences).find(row => row.id === held.id)
  const reviewed = requestEditor && requestEditor !== 'create' ? requestEditor.source : null
  const latest = reviewed?.id === held?.id && reviewed && (!boardVersion || reviewed.revision > boardVersion.revision)
    ? reviewed : boardVersion
  const outdated = held && latest?.revision !== held.revision
  const inspecting = readOnly || (draft?.kind === 'shift' ? !manage : !!draft?.source && !eligible(draft.source as Absence))
  const currentPart = draft?.segments[selected] ?? draft?.segments[0]
  const recurring = draft?.source && 'segments' in draft.source && draft.source.series ? draft.source : null
  const absenceSource = draft?.source && !('segments' in draft.source) ? draft.source : undefined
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
  const changingAssignee = draft?.kind === 'shift' && draft.source && draft.personId !== undefined &&
    draft.personId !== draft.source.personId
  const assigneeBusy = changingAssignee &&
    memberAvailability(board, draft.personId!, draft.segments, draft.source!.id).state === 'busy'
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
  const canSaveShift = !busy && !openingRequest && completeTime && !timingIssue && !invalidMembers && !needsPerson &&
    !assigneeBusy && !outdated && !readOnly && !tool && !copyIssue
  const conflictReview = draft ? conflicts.map(request => ({ request, ...absenceImpact(request, draft.segments) })) : []
  const savesPartialDecision = decisionScope === 'overlap' && conflictReview.some(item => item.remaining.length > 0)
  const saveShiftLabel = conflicts.length ? savesPartialDecision ? 'رد زمان تداخل و ثبت شیفت' : 'رد عدم حضور و ثبت شیفت'
    : draft?.copy ? 'ثبت کپی شیفت'
    : changingAssignee ? 'انتقال و ثبت شیفت'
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
    if (requestEditor && requestEditor !== 'create' && !draft.copy && !tool) {
      void openRequestReview(requestEditor.requestId, 'segments' in requestEditor.source ? requestEditor.source.id : null)
      return
    }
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
    if (requestEditor) {
      returnToRequests(toFaDigits(rows.length) + ' شیفت تکرارشونده ثبت شد.')
      router.refresh()
    } else if (coverageBand && firstDay === day) {
      router.refresh()
    } else if (board.days.includes(firstDay)) {
      if (selected !== filter) filterBy(selected)
      selectDay(firstDay)
      router.refresh()
    } else router.push(href(firstDay, selected), { scroll: false })
    toast.say(toFaDigits(rows.length) + ' شیفت تکرارشونده ثبت شد.', () => void undoGroup(rows))
  }

  function seriesChanged(operation: SeriesChange['operation'], count: number, undo: SeriesUndo) {
    setSeriesSource(null)
    edit(null)
    router.refresh()
    const message = toFaDigits(count) + (operation === 'stop' ? ' نوبت لغو شد.' : ' نوبت جابه‌جا شد.')
    returnToRequests(message)
    toast.say(message,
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

  async function undoAbsenceChange(undo: string | Revision[]) {
    try {
      const result = typeof undo === 'string' ? await undoAbsenceSeriesAction(undo) : await undoAbsenceRepeatAction(undo)
      setRequestListVersion(version => version + 1)
      router.refresh()
      toast.say(result.ok ? 'تغییر عدم حضور برگردانده شد.' : result.error)
    } catch { toast.say('پاسخ نرسید. برنامه را بررسی کن.') }
  }

  function finishAbsenceSeries(message: string, undo: string | Revision[], firstDay?: string) {
    edit(null)
    if (requestEditor) {
      returnToRequests(message)
      router.refresh()
    } else {
      const selectedPerson = filter === null ? null : board.meId
      if (firstDay && !board.days.includes(firstDay)) router.push(href(firstDay, selectedPerson), { scroll: false })
      else {
        if (firstDay) {
          if (selectedPerson !== filter) filterBy(selectedPerson)
          selectDay(firstDay)
        }
        router.refresh()
      }
    }
    toast.say(message, () => void undoAbsenceChange(undo))
  }

  function absenceRepeatSaved(refs: Revision[], firstDay: string) {
    finishAbsenceSeries(toFaDigits(refs.length) + ' نوبت عدم حضور ثبت شد.', refs, firstDay)
  }

  function absenceSeriesChanged(operation: AbsenceSeriesChange['operation'], count: number, undo: string) {
    finishAbsenceSeries(toFaDigits(count) + (operation === 'stop' ? ' نوبت عدم حضور لغو شد.' : ' نوبت عدم حضور تغییر کرد.'), undo)
  }

  async function apply(change: Change, confirm = false, resumeRequests = !!requestEditor) {
    if (lock.current || readOnly) return
    const { draft: d, remove } = change
    const old = d.source
    const owner = d.personId ?? old?.personId ?? board.meId
    lock.current = true; setBusy(true); setDestination(null); setError('')
    try {
      if (!old && !remove && d.kind === 'shift' && !d.copy && d.memberIds && d.memberIds.length > 1) {
        const result = await createTeamShiftsAction(d.memberIds,d.segments)
        if (!result.ok) { setError(result.error); router.refresh(); return }
        const target = d.segments[0].start.slice(0,10)
        quickEntry.current = false
        const message = 'شیفت برای ' + toFaDigits(result.saved.length) + ' نفر ثبت شد.'
        if (resumeRequests) {
          returnToRequests(message)
          router.refresh()
        } else if (coverageBand && target === day) {
          router.refresh()
        } else {
          if (filter !== null) filterBy(null)
          if (!board.days.includes(target)) router.push(href(target, null), { scroll: false })
          else { selectDay(target); router.refresh() }
        }
        setDraft(null)
        toast.say(message, () => void undoGroup(result.saved))
        return
      }
      let result: ShiftResult
      if (remove && old) {
        result = d.kind === 'shift' ? await deleteShiftAction(old) : await deleteAbsenceAction(old)
      } else if (d.kind === 'shift') {
        result = await saveShiftAction({ personId: owner, segments: d.segments, existing: old, copyFrom: d.copy && { id: d.copy.from.id, revision: d.copy.from.revision },
          ...(confirm ? { reject: { absences: conflicts.map(({ id, revision }) => ({ id, revision })), reason: decision, scope: decisionScope } } : {}) })
      } else result = await saveAbsenceAction({ ...d.segments[0], reason: d.reason, existing: old })
      if (!result.ok) {
        setTool(null); setSelected(i => Math.min(i, d.segments.length - 1)); setDraft({ ...d, personId: owner }); setError(result.error); setConflicts(result.conflicts ?? []); setDecision('')
        setDecisionScope('overlap')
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
      const navigateAfterSave = quickEntry.current && !resumeRequests && !old && !remove && (!coverageBand || targetDay !== day)
      const jumpToDate = navigateAfterSave && !board.days.includes(targetDay)
      if (navigateAfterSave) {
        if (board.days.includes(targetDay)) {
          if (filter !== null && owner !== filter) filterBy(owner)
          selectDay(targetDay)
        } else router.push(href(targetDay, filter !== null ? owner : null), { scroll: false })
      }
      const movedFrom = d.kind === 'shift' && old && !remove && owner !== old.personId ? old.personId : null
      quickEntry.current = false
      if (!jumpToDate) router.refresh()
      const part = d.segments[selected] ?? d.segments[0]
      const changedDay = old && !remove && !overlaps(part, days)
      if (d.copy && !remove) setDestination({ day: d.copy.day })
      else if (movedFrom !== null && !resumeRequests && (changedDay || (filter !== null && filter !== owner))) {
        const date = changedDay ? part.start.slice(0, 10) : day
        setDestination({ day: date, person: owner, minute: Math.max(0, offset(date, part.start)) })
      } else if (changedDay) setDestination({ day: part.start.slice(0, 10) })
      setDraft(null); setTool(null); setConflicts([]); setDecision('')
      const restore = result.restore
      const absenceUndo = result.absenceUndo
      const decisionMessage = savesPartialDecision
        ? 'شیفت ثبت شد. فقط زمان تداخل رد شد و بقیه عدم حضور در برنامه ماند.'
        : 'شیفت ثبت شد. دلیل رد در بخش ردشده‌ها ثبت شد.'
      const message = confirm ? decisionMessage : remove ? 'بازه حذف شد.'
        : movedFrom !== null ? 'شیفت به ' + (board.people.find(person => person.id === owner)?.name ?? 'همکار انتخاب‌شده') + ' منتقل شد.'
        : d.kind === 'shift' ? 'شیفت ثبت شد.'
        : result.absenceHasConflict ? 'عدم حضور ثبت شد. مدیر تداخل را بررسی می‌کند و شیفت فعلاً برقرار است.' : 'عدم حضور ثبت شد.'
      if (resumeRequests) returnToRequests(message)
      toast.say(message,
        absenceUndo ? () => void undoAbsenceChange(absenceUndo)
          : restore ? () => void restoreOccurrence(restore) : () => void apply(undo, false, false),
        confirm ? 'برگرداندن شیفت' : undefined)
    } catch {
      setDraft({ ...d, personId: owner }); setError('پاسخ ثبت نرسید. برنامه را تازه کن و وضعیت را بررسی کن.'); router.refresh()
    } finally { lock.current = false; setBusy(false) }
  }
  const dayName = dateLabel(day)
  async function openRequestReview(requestId: number, shiftId: number | null) {
    const read = ++requestRead.current
    setOpeningRequest(true)
    setRequestNotice('')
    try {
      const result = await readRequestReviewAction(requestId, shiftId)
      if (read !== requestRead.current) return
      if (!result.ok) {
        edit(null)
        setRequestEditor(null)
        setRequestNotice(result.error)
        setRequestListVersion(version => version + 1)
        setRequests(true)
        return
      }
      const review = result.data
      const source = review.kind === 'shift' ? review.shift : review.item
      setRequestEditor({ requestId, source })
      setRequests(false)
      if (review.kind === 'shift') {
        open(shiftDraft(review.shift), review.index)
        setConflicts(review.conflicts)
      } else open(absenceDraft(review.item))
    } catch {
      if (read !== requestRead.current) return
      const message = 'دریافت جزئیات ممکن نشد. دوباره تلاش کن.'
      if (requests) setRequestNotice(message)
      else setError(message)
    } finally {
      if (read === requestRead.current) setOpeningRequest(false)
    }
  }
  function viewRequestCalendar(personId: number, { day: date, minute }: RequestCalendarTarget) {
    const member = board.canManage ? personId : null
    closeRequests()
    setCoverageReview(null)
    if (board.days.includes(date)) {
      setFilter(member)
      setRequestFocus(minute === undefined ? null : { day: date, minute })
      window.history.replaceState(null, '', href(date, member))
    } else pushDay(date, href(date, member, minute))
  }
  const coverage = board.canManage ? <CoverageDesk key={day} day={day} readOnly={readOnly} reviewing={!!coverageBand}
    inspect={(band, returnToPlan) => {
      if (manage) setCoverageReview({ band, returnToPlan })
    }} /> : null
  function goToDay(date: string) {
    if (date !== day || pendingDay) pushDay(date, href(date), true)
    else dateButton.current?.focus({ preventScroll: true })
  }
  const previous = moveDay(day, -1)
  const next = moveDay(day, 1)
  const previousDay = <Link className={counter.cBtn} href={href(previous)} scroll={false}
    onNavigate={event => { event.preventDefault(); goToDay(previous) }}
    aria-label="روز قبل" title="روز قبل"><Icon name="chevronRight" size={18} stroke={2.2} /></Link>
  const nextDay = <Link className={counter.cBtn} href={href(next)} scroll={false}
    onNavigate={event => { event.preventDefault(); goToDay(next) }}
    aria-label="روز بعد" title="روز بعد"><Icon name="chevronLeft" size={18} stroke={2.2} /></Link>
  const todayLink = <Link className={counter.cBtn + ' ' + plan.todayLink} href={href(today)} scroll={false}
    onNavigate={event => { event.preventDefault(); goToDay(today) }}
    aria-current={day === today ? 'date' : undefined}>امروز</Link>
  const toolbar = <nav className={plan.toolbar} aria-label="تاریخ برنامه">
      {todayLink}
      <div className={plan.dateSteps}>
        {previousDay}
        <button ref={dateButton} className={counter.cBtn} aria-label="انتخاب تاریخ" aria-description={dayName}
          aria-haspopup="dialog" aria-expanded={calendar} data-selected-date={day}
          onClick={openDatePicker(() => setCalendar(true))}><span>{dayName}</span><Icon name="chevronDown" size={18} stroke={2.2} /></button>
        {nextDay}
      </div>
    </nav>
  const destinationLink = destination && <Link className={counter.cBtn}
    href={href(destination.day, destination.person ?? filter, destination.minute)}
    onNavigate={event => {
      if (destination.person === undefined) return
      event.preventDefault()
      viewRequestCalendar(destination.person, destination)
    }}>
    {destination.person === undefined ? 'دیدن روز مقصد' : 'دیدن شیفت منتقل‌شده'}
  </Link>
  return <div className={styles.room} data-shift-room aria-busy={!ready || busy} inert={!ready}>
    <section className={styles.book} aria-label="دفتر برنامه">
      {readOnly && <p role="status">برنامه فقط خواندنی است.</p>}
      <DayBook key={day} board={board} day={day} today={today} pendingDay={pendingDay} filter={filter} setFilter={filterBy}
        toolbar={toolbar} coverage={coverage} destination={destinationLink} focus={requestFocus?.day === day ? requestFocus : undefined}
        coverageBand={coverageBand} returnToCoverage={() => {
          setCoverageReview(null)
          coverageReview?.returnToPlan()
        }}
        create={readOnly ? null : create}
        open={open} review={review} mayEditAbsence={eligible} copy={(source, part) => { open(source, part); startCopy('copy') }}
        repeatForOthers={repeatForOthers} manageSeries={setSeriesSource} manageAbsenceSeries={setAbsenceSeriesSource}
        requests={() => setRequests(true)} openPersonalCalendar={target => viewRequestCalendar(board.meId, target)} />
    </section>
    <div className={styles.notices}>{toast.view}</div>
    <ShiftSheet compact open={calendar} onClose={() => setCalendar(false)} title="انتخاب تاریخ" tone="night">
      {calendar && <WeekDatePicker day={day} today={today} onPick={d => {
        setCalendar(false)
        if (board.days.includes(d) && !pendingDay) {
          if (d !== day) focusDay(d)
          selectDay(d)
        } else goToDay(d)
      }} />}
    </ShiftSheet>
    {requests && <RequestsDesk key={requestListVersion} close={closeRequests} me={board.meId} team={board.canManage} readOnly={readOnly}
      selection={requestSelection} onSelection={setRequestSelection} returnPoint={requestReturnPoint} notice={requestNotice} opening={openingRequest}
      create={() => {
        setRequestEditor('create')
        setRequests(false)
        create('absence', day < today ? today : day)
      }} openCalendar={viewRequestCalendar} review={(requestId, shiftId) => void openRequestReview(requestId, shiftId)} />}
    {draft?.kind === 'absence' && currentPart && <AbsenceEditor key={draft.source?.id + '/' + draft.source?.revision}
      today={today} name={board.people.find(item => item.id === draft.personId)?.name ?? 'همکار'}
      span={currentPart} reason={draft.reason} source={absenceSource}
      editable={!inspecting} busy={busy || openingRequest} error={error} outdated={!!outdated}
      reload={latest ? replaceWithLatest : undefined}
      close={closeEditor}
      closeLabel={requestEditor ? 'بازگشت به درخواست‌ها' : undefined}
      change={(span, reason) => edit({ ...draft, segments: [span], reason })}
      save={() => void apply({ draft })}
      remove={() => void apply({ draft, remove: true })}
      repeat={!draft.source && !readOnly ? { preview: previewAbsenceRepeatAction, save: saveAbsenceRepeatAction, onSaved: absenceRepeatSaved } : undefined}
      manageSeries={!inspecting && !outdated && absenceSource?.series ? () => setAbsenceSeriesSource(absenceSource) : undefined} />}
    {absenceSeriesSource && !readOnly && <AbsenceSeriesDesk source={absenceSeriesSource} today={today}
      close={() => setAbsenceSeriesSource(null)} preview={previewAbsenceSeriesAction} save={applyAbsenceSeriesAction} onSaved={absenceSeriesChanged} />}
    <ShiftSheet open={draft?.kind === 'shift'} wide={!!creating} title={draft?.copy ? 'کپی شیفت' : inspecting ? 'ساعت شیفت' : draft?.source ? 'ویرایش شیفت' : 'افزودن شیفت'} tone="night" onClose={closeEditor}
      footer={draft?.kind === 'shift' && !inspecting && <div className={styles.shiftFooter}>
        {creating && <p role="status">{needsPerson ? 'یک یا چند همکار را انتخاب کن.'
          : toFaDigits(members.length) + ' همکار انتخاب شده'}</p>}
        <div className={styles.shiftFooterButtons}>
          <button className={counter.cBtn} form={shiftForm} type="submit" data-tone="cream" data-solid disabled={!canSaveShift}>{saveShiftLabel}</button>
          {creating && <button className={counter.cBtn} type="button" aria-haspopup="dialog"
            disabled={busy || needsPerson || !completeTime || !!timingIssue || !!tool} onClick={openRepeat}>تکرار شیفت</button>}
          <button className={counter.cBtn} type="button" disabled={busy} onClick={closeEditor}>
            {requestEditor ? 'بازگشت به درخواست‌ها' : 'لغو'}</button>
        </div>
      </div>}>
      {draft?.kind === 'shift' && inspecting && currentPart && <div className={styles.note}>
        <b>{spanLabel(currentPart)}</b><p>{duration(spanDuration(currentPart))}</p>
      </div>}
      {draft?.kind === 'shift' && !inspecting && <form id={shiftForm} className={styles.editor + ' ' + kit.night} onSubmit={e => {
        e.preventDefault()
        if (canSaveShift) void apply({ draft }, conflicts.length > 0)
      }}>
        {draft.copy && <p>{board.people.find(p => p.id === draft.personId)?.name} • {currentPart && validMinute(currentPart.start) ? dateLabel(currentPart.start.slice(0,10)) : dayName} • وقت تهران</p>}
        {recurring && !tool && !outdated && <div className={styles.seriesEditor}>
          <p>{recurring.series?.override ? 'این نوبت جداگانه ویرایش شده است.' : 'تغییرهای این فرم فقط برای همین شیفت ثبت می‌شوند.'}</p>
          {!changingAssignee && <button className={counter.cBtn} type="button" disabled={busy} aria-haspopup="dialog"
            onClick={() => setSeriesSource(recurring)}>مدیریت تکرار</button>}
        </div>}
        <fieldset className={styles.editorLayout} data-roster={creating || undefined} disabled={busy}>
          {draft.source && draft.personId !== undefined && !tool && <ShiftAssignee
            board={editorBoard} segments={draft.segments} shiftId={draft.source.id} assigned={draft.personId} original={draft.source.personId}
            change={id => { if (id !== draft.personId) review({ ...draft, personId: id }, selected) }} />}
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
              onClick={openDatePicker(() => setChangeDay('start'))}>
              روز شیفت • {dateLabel(currentPart.start.slice(0,10))} <Icon name="chevronDown" size={18} stroke={2.2} />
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
              onClick={openDatePicker(() => setChangeDay('end'))}>
              {currentPart.end.slice(0,10) === currentPart.start.slice(0,10)
                ? 'پایان در روز دیگر؟' : 'روز پایان • ' + dateLabel(currentPart.end.slice(0,10))}
            </button>
            {timingIssue && <p className={styles.timingIssue} role="status">{timingIssue}</p>}
            {draft.segments.length > 1 && <button className={counter.cBtn} type="button" onClick={() => {
              setSelected(0); setTool(null); edit(removeDraftPart(draft, selected))
            }}>حذف این پاره</button>}
          </section>}
          {creating && <ShiftMembers board={editorBoard} ids={members} segments={draft.segments}
            change={ids=>edit({...draft,memberIds:ids,personId:ids[0]})}/>}
          {invalidMembers && <p role="status" className={styles.hint}>
            {blocked && blocked.join('، ')} در این بازه در دسترس نیست. ساعت یا همکارها را تغییر بده، یا «تکرار شیفت» را برای بررسی تاریخ‌های دیگر بزن.
          </p>}
          {!tool && currentPart && <details className={styles.moreTools}><summary>
            {changingAssignee ? 'شیفت چندبخشی' : 'شیفت چندبخشی و کپی'}
          </summary><div className={styles.tools}>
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
            {draft.source && !changingAssignee && <button className={counter.cBtn} type="button" onClick={() => startCopy('copy')}>کپی شیفت به روز دیگر</button>}
            {draft.source && !changingAssignee && draft.segments.length > 1 && <button className={counter.cBtn} type="button"
              onClick={() => startCopy('copyPart')}>کپی همین پاره به روز دیگر</button>}
          </div></details>}
          {tool && tool !== 'reselect' && <div className={styles.segment}>
            {tool === 'split' ? <div className={styles.dates}>
              <Field surface="staff" as="label">روز تقسیم
                <Input type="date" dir="ltr" surface="staff" value={target.slice(0,10)}
                  onChange={e => setTarget(e.target.value + 'T' + target.slice(11))} />
              </Field>
              <ClockField label="زمان تقسیم" value={target.slice(11)}
                onChange={time => setTarget(target.slice(0,10) + 'T' + time)} />
            </div> : <label>روز مقصد
              <Input surface="staff" type="date" dir="ltr" value={target} onChange={e => setTarget(e.target.value)} />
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
          <AbsenceConflictDecision conflicts={conflictReview} scope={decisionScope} onScope={setDecisionScope}
            reason={decision} onReason={setDecision} />
          {draft.source && !changingAssignee && !outdated && !tool && <div className={styles.tools}>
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
