import 'server-only'
import { randomUUID } from 'node:crypto'
import type { Where } from 'payload'
import type { Staff } from '@/modules/counter/session'
import type { StaffAbsence } from '@/payload-types'
import { readStoppedAbsences } from './access'
import type {
  AbsenceRepeatInput, AbsenceRepeatResult, AbsenceRepeatRow, AbsenceSeriesCommand, AbsenceSeriesPreview, AbsenceSeriesResult,
} from './absenceSeriesContract'
import { badAbsenceUndo, issueAbsenceUndo, readAbsenceUndo } from './absenceSeriesUndo'
import type { Revision, Span } from './contract'
import { absenceOccurrences, checkedRepeatAbsenceSpan, moveSpanDays, REPEAT_LIMIT } from './recurrence'
import { checkRevision, current, inAbsenceSeriesMutation, inSchedule, inWindow, liveShifts, type ScheduleStore } from './store'
import { checkedSpan, overlaps, tehranMinute } from './time'
import { checkedScheduleReason } from './write'

const undisputed: Where = { rejected: { equals: false } }
const dayOf = (time: string) => time.slice(0, 10)
const ownedBy = (id: number): Where => ({ person: { equals: id } })
const refOf = ({ id, revision }: Revision): Revision => ({ id, revision })
const spanOf = ({ start, end }: Span): Span => ({ start, end })
const sameSpan = (a: Span, b: Span | undefined) => a.start === b?.start && a.end === b.end

async function ownAbsences({ payload, options }: ScheduleStore, where: Where[]) {
  return (await payload.find({ ...options, collection: 'staff-absences', sort: ['start', 'id'], pagination: false,
    where: { and: [ownedBy(options.user.id), ...where] },
  })).docs
}

async function compareSpans(store: ScheduleStore, spans: Span[], replacing: ReadonlySet<number> = new Set()) {
  const { payload, options } = store
  if (!spans.length) return { absences: [], shifts: [] }
  const starts = spans.map(span => span.start).sort()
  const ends = spans.map(span => span.end).sort()
  const window = inWindow({ start: starts[0], end: ends[ends.length - 1] })
  const [absences, shifts] = await Promise.all([
    ownAbsences(store, [window, undisputed]),
    payload.find({ ...options, collection: 'staff-shifts', pagination: false,
      where: { and: [ownedBy(options.user.id), window, liveShifts] },
    }),
  ])
  return { absences: absences.filter(absence => !replacing.has(absence.id)), shifts: shifts.docs.flatMap(shift => shift.segments) }
}

function prepareRepeat(input: AbsenceRepeatInput) {
  return { reason: checkedScheduleReason(input?.reason), occurrences: absenceOccurrences(input.span, input.recurrence) }
}

async function repeatRows(store: ScheduleStore, occurrences: ReturnType<typeof absenceOccurrences>): Promise<AbsenceRepeatRow[]> {
  const now = tehranMinute(new Date())
  const { absences, shifts } = await compareSpans(store, occurrences.map(({ span }) => span))
  return occurrences.map(({ day, span }) => {
    const issue = span.start <= now ? 'started' : absences.some(absence => overlaps(absence, span)) ? 'absence' : undefined
    return { day, span, ...(issue && { issue }), hasShift: shifts.some(shift => overlaps(shift, span)) }
  })
}

export async function previewAbsenceRepeat(staff: Staff, input: AbsenceRepeatInput) {
  const { occurrences } = prepareRepeat(input)
  return inSchedule(staff, false, null, store => repeatRows(store, occurrences))
}

export async function saveAbsenceRepeat(staff: Staff, input: AbsenceRepeatInput, selection: AbsenceRepeatRow[]): Promise<AbsenceRepeatResult> {
  const { reason, occurrences } = prepareRepeat(input)
  const possible = new Set(occurrences.map(({ day }) => day))
  if (!Array.isArray(selection) || !selection.length || selection.length > possible.size ||
      selection.some(row => !row || row.issue || !possible.has(row.day)))
    throw Error('دست‌کم یک نوبت قابل ثبت از همین الگو انتخاب کن.')
  const reviewed = new Map(selection.map(row => [row.day, row]))
  if (reviewed.size !== selection.length) throw Error('هر نوبت را یک بار انتخاب کن.')
  return inSchedule(staff, false, { personId: staff.id }, async store => {
    const rows = await repeatRows(store, occurrences)
    const chosen = rows.filter(row => reviewed.has(row.day))
    if (chosen.some(row => {
      const previous = reviewed.get(row.day)!
      return row.issue || !sameSpan(row.span, previous.span) || row.hasShift !== previous.hasShift
    })) return { kind: 'changed', rows }
    const { payload, options } = store
    const series = randomUUID()
    const refs: Revision[] = []
    await inAbsenceSeriesMutation(options, async () => {
      for (const { span } of chosen) {
        const doc = await payload.create({ ...options, collection: 'staff-absences', data: {
          ...span, person: staff.id, series, reason, revision: 1, rejected: false, cancelled: false, seriesException: false,
        } })
        refs.push(refOf(doc))
      }
    })
    return { kind: 'saved', refs, firstDay: chosen[0].day }
  })
}

export async function undoAbsenceRepeat(staff: Staff, refs: Revision[]) {
  if (!Array.isArray(refs) || !refs.length || refs.length > REPEAT_LIMIT) throw Error(badAbsenceUndo)
  refs.forEach(checkRevision)
  const versions = new Map(refs.map(ref => [ref.id, ref.revision]))
  if (versions.size !== refs.length) throw Error(badAbsenceUndo)
  return inSchedule(staff, false, { personId: staff.id }, async store => {
    const { payload, options } = store
    const [anchor] = await ownAbsences(store, [{ id: { equals: refs[0].id } }])
    if (!anchor?.series) throw Error(badAbsenceUndo)
    const rows = await ownAbsences(store, [{ series: { equals: anchor.series } }])
    const now = tehranMinute(new Date())
    if (rows.length !== refs.length || rows.some(row => row.start <= now || row.rejected || row.seriesException ||
        row.revision !== 1 || versions.get(row.id) !== row.revision)) throw Error(badAbsenceUndo)
    for (const row of rows) await payload.delete({ ...options, collection: 'staff-absences', id: row.id })
    return rows.length
  })
}

type SeriesRow = AbsenceSeriesPreview['rows'][number]

function prepareChange(command: AbsenceSeriesCommand) {
  checkRevision(command?.source)
  const { change } = command
  if (change?.operation === 'stop') return change
  if (change?.operation !== 'move') throw Error('نوع تغییر برنامه معتبر نیست.')
  return { operation: change.operation, span: checkedRepeatAbsenceSpan(change.span), reason: checkedScheduleReason(change.reason) }
}

async function markMoveConflicts(store: ScheduleStore, rows: SeriesRow[], now: string) {
  const moved = rows.flatMap(row => row.next ? [{ row, next: row.next }] : [])
  if (!moved.length) return
  const { absences, shifts } = await compareSpans(store, moved.map(({ next }) => next), new Set(moved.map(({ row }) => row.ref.id)))
  for (const { row, next } of moved) {
    row.hasShift = shifts.some(shift => overlaps(shift, next))
    if (next.start <= now) row.issue = 'started'
    else if (absences.some(absence => overlaps(absence, next)) ||
        moved.some(other => other.row.ref.id !== row.ref.id && overlaps(other.next, next))) row.issue = 'absence'
  }
}

async function seriesPlan(store: ScheduleStore, source: Revision, change: ReturnType<typeof prepareChange>) {
  const [anchor] = await ownAbsences(store, [{ id: { equals: source.id } }])
  current(anchor, source)
  if (!anchor?.series) throw Error('این درخواست به برنامه تکراری وصل نیست.')
  const firstDay = dayOf(anchor.start)
  if (change.operation === 'move' && dayOf(change.span.start) !== firstDay)
    throw Error('روزهای تکرار ثابت می‌مانند. ساعت یا طول هر نوبت را تغییر بده.')
  const docs = await ownAbsences(store, [{ series: { equals: anchor.series } }, { start: { greater_than_equal: firstDay + 'T00:00' } }])
  const data: AbsenceSeriesPreview = { rows: [], excluded: 0 }
  const prior = new Map<number, StaffAbsence>()
  const now = tehranMinute(new Date())
  for (const doc of docs) {
    if (doc.rejected || doc.seriesException || doc.start <= now) {
      data.excluded++
      continue
    }
    const current = spanOf(doc)
    const ref = refOf(doc)
    if (change.operation === 'stop') data.rows.push({ ref, current, hasShift: false })
    else {
      const delta = (Date.parse(dayOf(doc.start) + 'T00:00Z') - Date.parse(firstDay + 'T00:00Z')) / 86_400_000
      const next = checkedSpan(moveSpanDays(change.span, delta))
      if (sameSpan(current, next) && change.reason === doc.reason) continue
      data.rows.push({ ref, current, next, hasShift: false })
    }
    prior.set(doc.id, doc)
  }
  await markMoveConflicts(store, data.rows, now)
  return { series: anchor.series, data, prior }
}

export async function previewAbsenceSeries(staff: Staff, command: AbsenceSeriesCommand) {
  const change = prepareChange(command)
  return inSchedule(staff, false, null, async store => (await seriesPlan(store, command.source, change)).data)
}

function sameSeries(data: AbsenceSeriesPreview, expected: AbsenceSeriesPreview) {
  return Array.isArray(expected?.rows) && data.rows.length === expected.rows.length && data.excluded === expected.excluded &&
    data.rows.every((row, index) => {
      const seen = expected.rows[index]
      return seen?.ref?.id === row.ref.id && seen.ref.revision === row.ref.revision && sameSpan(row.current, seen.current) &&
        (row.next ? sameSpan(row.next, seen.next) : !seen.next) && seen.issue === row.issue && seen.hasShift === row.hasShift
    })
}

export async function applyAbsenceSeries(staff: Staff, command: AbsenceSeriesCommand, expected: AbsenceSeriesPreview): Promise<AbsenceSeriesResult> {
  const change = prepareChange(command)
  return inSchedule(staff, false, { personId: staff.id }, async store => {
    const { payload, options } = store
    const { series, data, prior } = await seriesPlan(store, command.source, change)
    if (!sameSeries(data, expected) || !data.rows.length || data.rows.some(row => row.issue)) return { kind: 'changed', data }
    const stopped = change.operation === 'stop'
    const undo = issueAbsenceUndo(staff.id, { series, rows: data.rows.map(({ ref, current }) => ({
      ref: { id: ref.id, revision: ref.revision + 1 }, span: current, reason: prior.get(ref.id)!.reason, exception: false, stopped,
    })) })
    await inAbsenceSeriesMutation(options, async () => {
      for (const { ref, next } of data.rows) {
        await payload.update({ ...options, collection: 'staff-absences', id: ref.id, data: {
          person: staff.id, revision: ref.revision + 1, cancelled: stopped,
          ...(change.operation === 'move' && { ...next, reason: change.reason }),
        } })
      }
    })
    return { kind: 'saved', count: data.rows.length, undo }
  })
}

async function undoSources(store: ScheduleStore, series: string, ids: number[]) {
  const { req } = store.options
  const context = req.context
  req.context = { ...context, readStoppedAbsences }
  try {
    return await ownAbsences(store, [{ series: { equals: series } }, { id: { in: ids } }])
  } finally { req.context = context }
}

export async function undoAbsenceSeries(staff: Staff, undo: string) {
  const data = readAbsenceUndo(staff.id, undo)
  return inSchedule(staff, false, { personId: staff.id }, async store => {
    const { payload, options } = store
    const ids = data.rows.map(({ ref }) => ref.id)
    const docs = new Map((await undoSources(store, data.series, ids)).map(doc => [doc.id, doc]))
    const now = tehranMinute(new Date())
    if (data.rows.some(({ ref, span, stopped }) => {
      const doc = docs.get(ref.id)
      return !doc || doc.rejected || doc.revision !== ref.revision || doc.cancelled !== stopped || doc.start <= now || span.start <= now
    })) throw Error(badAbsenceUndo)
    const { absences } = await compareSpans(store, data.rows.map(({ span }) => span), new Set(ids))
    if (data.rows.some(({ span }) => absences.some(other => overlaps(span, other))))
      throw Error('زمان قبلی با یک عدم حضور تازه تداخل دارد.')
    await inAbsenceSeriesMutation(options, async () => {
      for (const { ref, span, reason, exception } of data.rows) {
        await payload.update({ ...options, collection: 'staff-absences', id: ref.id, data: {
          ...span, reason, person: staff.id, revision: ref.revision + 1, cancelled: false, seriesException: exception,
        } })
      }
    })
    return data.rows.length
  })
}
