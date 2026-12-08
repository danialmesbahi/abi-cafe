import 'server-only'
import { createHash, randomUUID } from 'node:crypto'
import { sql } from '@payloadcms/db-postgres'
import { issueFormToken, verifyFormToken } from '@/lib/security'
import type { Staff } from '@/modules/counter/session'
import type { StaffShift } from '@/payload-types'
import type { SeriesCommand, SeriesPreview, SeriesSelectionMode, SeriesUndo, SeriesVersion, Span } from './contract'
import { inSchedule, inWindow, checkedId, checkRevision, current, liveShifts, shiftView, seriesBaseline, absenceView, type ScheduleStore } from './store'
import { overlaps, shiftSegments, tehranMinute } from './time'
import { REPEAT_LIMIT, shiftOccurrences, type Occurrence, type RepeatAssignment, type RepeatInput, type RepeatPreview } from './recurrence'
import type { CreatedShift } from './write'

function prepare(input: RepeatInput) {
  if (!Array.isArray(input?.people) || !input.people.length || input.people.length > REPEAT_LIMIT)
    throw Error('همکارهای شیفت تکرارشونده را انتخاب کن.')
  const ids = [...new Set(input.people.map(checkedId))]
  if (ids.length !== input.people.length) throw Error('هر همکار را یک بار انتخاب کن.')
  const occurrences = shiftOccurrences(input.segments, input.recurrence)
  if (ids.length * occurrences.length > REPEAT_LIMIT) throw Error('بازه یا تعداد همکارها را کمتر کن. سقف ۲۰۰ شیفت است.')
  return { ids, occurrences }
}

function envelope(parts: Span[]) {
  return { start: parts[0].start, end: parts[parts.length - 1].end }
}

async function inspect(store: ScheduleStore, people: number[], occurrences: Occurrence[]): Promise<RepeatPreview> {
  const { payload, options, tx } = store
  const active = await tx.execute(sql`SELECT id FROM users
    WHERE active IS NOT FALSE AND id IN (${sql.join(people.map(id => sql`${id}`), sql`, `)})`)
  if (active.rows.length !== people.length) throw Error('یکی از همکارهای انتخاب‌شده در دسترس نیست.')

  const window = { start: occurrences[0].segments[0].start, end: envelope(occurrences[occurrences.length - 1].segments).end }
  const where = [{ person: { in: people } }, inWindow(window)]
  const [shifts, absences] = await Promise.all([
    payload.find({ ...options, collection: 'staff-shifts', where: { and: [...where, liveShifts] }, pagination: false }),
    payload.find({ ...options, collection: 'staff-absences', where: { and: [...where, { rejected: { equals: false } }] }, pagination: false }),
  ])
  const scheduled = shifts.docs.map(shiftView)
  const away = absences.docs.map(absenceView)
  return occurrences.map(({ day, segments }) => {
    const crosses = (span: Span) => segments.some(part => overlaps(part, span))
    const issues: RepeatPreview[number]['issues'] = []
    for (const personId of people) {
      if (scheduled.some(row => row.personId === personId && row.segments.some(crosses))) issues.push({ personId, kind: 'shift' })
      if (away.some(row => row.personId === personId && crosses(row))) issues.push({ personId, kind: 'absence' })
    }
    return { day, issues }
  })
}

export async function previewSeries(staff: Staff, input: RepeatInput) {
  const { ids, occurrences } = prepare(input)
  return inSchedule(staff, true, null, store => inspect(store, ids, occurrences))
}

export async function saveSeries(staff: Staff, input: RepeatInput, assignments: RepeatAssignment[]) {
  const { ids, occurrences } = prepare(input)
  if (!Array.isArray(assignments) || !assignments.length || assignments.length > REPEAT_LIMIT)
    throw Error('حداقل یک شیفت برای ثبت انتخاب کن. سقف ۲۰۰ شیفت است.')
  const people = new Set(ids)
  const byDay = new Map(occurrences.map(({ day }) => [day, new Set<number>()]))
  const selectedPeople = new Set<number>()
  for (const assignment of assignments) {
    const day = byDay.get(assignment?.day)
    if (!day || !people.has(assignment.personId) || day.has(assignment.personId))
      throw Error('همکار و تاریخ هر شیفت را با الگوی تکرار بررسی کن.')
    day.add(assignment.personId)
    selectedPeople.add(assignment.personId)
  }
  const selected = occurrences.flatMap(occurrence => {
    const chosen = byDay.get(occurrence.day)!
    return chosen.size ? [{ ...occurrence, assigned: ids.filter(id => chosen.has(id)) }] : []
  })
  const [personId, ...additionalPeople] = selectedPeople
  return inSchedule(staff, true, { personId, additionalPeople }, async store => {
    const preview = await inspect(store, ids, occurrences)
    if (preview.some(({ day, issues }) => issues.some(issue => byDay.get(day)?.has(issue.personId))))
      return { kind: 'conflict' as const, preview }
    const saved: CreatedShift[] = []
    const series = randomUUID()
    for (const { segments, assigned } of selected) {
      for (const person of assigned) {
        const row = await store.payload.create({ ...store.options, collection: 'staff-shifts',
          data: { ...envelope(segments), person, revision: 1, segments, cancelled: false,
            series, seriesBaseline: seriesBaseline(person, segments) } })
        saved.push({ id: row.id, revision: 1, personId: person })
      }
    }
    return { kind: 'saved' as const, saved, first: selected[0].day }
  })
}

type ChangeRow = SeriesPreview['rows'][number]
type UndoData = { series: string; operation: 'move' | 'stop'; rows: { ref: SeriesVersion; start: string }[] }
const changed = 'برنامه تکراری تغییر کرده است. پیش‌نمایش تازه را بررسی کن.'
const badUndo = 'زمان بازگردانی گذشته یا برنامه دوباره تغییر کرده است.'

function validateCommand(command: SeriesCommand) {
  checkRevision(command?.source)
  if (command.scope !== 'person' && command.scope !== 'team') throw Error('محدوده تغییر معتبر نیست.')
  const change = command.change
  if (change?.operation !== 'stop' && (change?.operation !== 'move' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(change.start)))
    throw Error('ساعت شروع تازه را بررسی کن.')
}

function validateRows(rows: SeriesVersion[]) {
  if (!Array.isArray(rows) || !rows.length || rows.length > REPEAT_LIMIT) throw Error(changed)
  const ids = new Set<number>()
  for (const row of rows) {
    checkRevision(row)
    checkedId(row.personId)
    ids.add(row.id)
  }
  if (ids.size !== rows.length) throw Error(changed)
}

function owner(row: StaffShift) {
  return typeof row.person === 'number' ? row.person : row.person?.id
}

function moveParts(segments: Span[], start: string) {
  // Move in Tehran civil minutes, preserving each interval and the breaks between them.
  const first = segments[0].start
  const wall = (time: string) => Date.parse(time + ':00Z')
  const delta = wall(first.slice(0, 11) + start) - wall(first)
  const move = (time: string) => new Date(wall(time) + delta).toISOString().slice(0, 16)
  return shiftSegments(segments.map(part => ({ start: move(part.start), end: move(part.end) })))
}

function matches(left: Span[], right: Span[]) {
  return overlaps(envelope(left), envelope(right)) && left.some(part => right.some(other => overlaps(part, other)))
}

async function markConflicts({ payload, options }: ScheduleStore, rows: ChangeRow[], now: string) {
  const planned = rows.flatMap(row => row.next ? [{ ...row, next: row.next }] : [])
  if (!planned.length) return rows
  const ids = new Set(planned.map(row => row.ref.id))
  const people = [...new Set(planned.map(row => row.ref.personId))]
  const starts = planned.map(row => row.next[0].start).sort()
  const ends = planned.map(row => envelope(row.next).end).sort()
  const where = [{ person: { in: people } }, inWindow({ start: starts[0], end: ends[ends.length - 1] })]
  const [shifts, absences] = await Promise.all([
    payload.find({ ...options, collection: 'staff-shifts', where: { and: [...where, liveShifts] }, pagination: false }),
    payload.find({ ...options, collection: 'staff-absences', where: { and: [...where, { rejected: { equals: false } }] }, pagination: false }),
  ])
  const neighbors = shifts.docs.filter(shift => !ids.has(shift.id)).map(shiftView)
  const away = absences.docs.map(absenceView)
  for (const row of rows) {
    if (!row.next) continue
    const { personId } = row.ref
    const next = row.next
    if (next[0].start <= now) {
      row.issue = 'started'
      continue
    }
    const existing = neighbors.find(shift => shift.personId === personId && matches(shift.segments, next))
    const proposed = existing ? undefined : planned.find(other =>
      other.ref.personId === personId && other.ref.id !== row.ref.id && matches(other.next, next))
    const blockingShift = existing?.segments ?? proposed?.next
    if (blockingShift) {
      row.issue = 'shift'
      row.blockedBy = blockingShift.filter(part => next.some(newPart => overlaps(newPart, part)))
      continue
    }
    const absence = away.find(candidate => candidate.personId === personId && matches([candidate], next))
    if (absence) {
      row.issue = 'absence'
      row.blockedBy = [{ start: absence.start, end: absence.end }]
    }
  }
  return rows
}

async function seriesPlan(store: ScheduleStore, command: SeriesCommand, selected?: ReadonlySet<number>) {
  const { source, scope, change } = command
  const { payload, options, tx } = store
  const anchor = await payload.findByID({ ...options, collection: 'staff-shifts', id: source.id, disableErrors: true })
  current(anchor && !anchor.cancelled ? anchor : undefined, source)
  if (!anchor?.series || !owner(anchor)) throw Error('این شیفت به برنامه تکرارشونده متصل نیست.')
  const batch = await payload.find({ ...options, collection: 'staff-shifts', sort: ['start', 'id'], pagination: false, where: { and: [
    liveShifts,
    { series: { equals: anchor.series } },
    { start: { greater_than_equal: anchor.start.slice(0, 10) + 'T00:00' } },
    ...(scope === 'person' ? [{ person: { equals: owner(anchor) } }] : []),
  ] } })
  const people = [...new Set(batch.docs.flatMap(shift => {
    const person = owner(shift)
    return person ? [person] : []
  }))]
  const active = new Set(people.length ? (await tx.execute<{ id: number }>(sql`SELECT id FROM users
    WHERE active IS NOT FALSE AND id IN (${sql.join(people.map(id => sql`${id}`), sql`, `)})`)).rows.map(row => row.id) : [])
  const now = tehranMinute(new Date())
  const preview: SeriesPreview = { rows: [], overrides: 0, started: 0 }
  for (const row of batch.docs) {
    const view = shiftView(row)
    if (!active.has(view.personId)) continue
    if (row.start <= now) {
      preview.started++
      continue
    }
    if (view.series?.override) {
      preview.overrides++
      continue
    }
    if (change.operation === 'move' && change.start === row.start.slice(11)) continue
    const ref = { id: view.id, revision: view.revision, personId: view.personId }
    const next = change.operation === 'move' ? moveParts(view.segments, change.start) : null
    preview.rows.push({ ref, current: view.segments, next })
  }
  // Unselected occurrences remain in the calendar. Only the rows being moved
  // displace their original times while conflicts are checked.
  const changes = selected ? preview.rows.filter(row => selected.has(row.ref.id)) : preview.rows
  await markConflicts(store, changes, now)
  return { series: anchor.series, preview, changes }
}

export async function previewSeriesChange(staff: Staff, command: SeriesCommand, selectedIds?: number[]) {
  validateCommand(command)
  let selected: Set<number> | undefined
  if (selectedIds !== undefined) {
    if (!Array.isArray(selectedIds) || selectedIds.length > REPEAT_LIMIT) throw Error(changed)
    selected = new Set(selectedIds.map(checkedId))
    if (selected.size !== selectedIds.length) throw Error(changed)
  }
  return inSchedule(staff, true, null, async store => (await seriesPlan(store, command, selected)).preview)
}

async function updateOccurrences({ payload, options }: ScheduleStore, rows: ChangeRow[], cancelled: boolean) {
  for (const { ref, next } of rows) {
    await payload.update({ ...options, collection: 'staff-shifts', id: ref.id, data: {
      ...(next ? { ...envelope(next), segments: next, seriesBaseline: seriesBaseline(ref.personId, next) } : {}),
      cancelled, revision: ref.revision + 1,
    } })
  }
}

function undoPurpose(actor: number, payload: string) {
  return 'shift-series-undo/' + actor + '/' + createHash('sha256').update(payload).digest('base64url')
}

function issueUndo(actor: number, data: UndoData): SeriesUndo {
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url')
  return payload + '.' + issueFormToken(undoPurpose(actor, payload))
}

function readUndo(actor: number, undo: SeriesUndo): UndoData {
  if (typeof undo !== 'string' || undo.length > 50_000) throw Error(badUndo)
  const at = undo.indexOf('.')
  if (at <= 0) throw Error(badUndo)
  const payload = undo.slice(0, at)
  if (!verifyFormToken(undo.slice(at + 1), undoPurpose(actor, payload), { minAgeMs: 0, maxAgeMs: 30 * 60_000 }).ok)
    throw Error(badUndo)
  // The contents were issued by this action and are covered by the signature.
  return JSON.parse(Buffer.from(payload, 'base64url').toString())
}

export async function applySeriesChange(staff: Staff, command: SeriesCommand, expected: SeriesVersion[], mode: SeriesSelectionMode = 'all') {
  validateCommand(command)
  validateRows(expected)
  if (mode !== 'all' && mode !== 'selected') throw Error(changed)
  const versions = new Map(expected.map(row => [row.id, row]))
  const selected = mode === 'selected' ? new Set(versions.keys()) : undefined
  return inSchedule(staff, true, { personId: expected[0].personId, additionalPeople: expected.map(row => row.personId), shiftId: command.source.id }, async store => {
    const { series, preview, changes } = await seriesPlan(store, command, selected)
    if (changes.length !== expected.length || changes.some(({ ref, issue }) => {
      const seen = versions.get(ref.id)
      return issue || seen?.personId !== ref.personId || seen.revision !== ref.revision
    })) return { kind: 'changed' as const, preview }

    const operation = command.change.operation
    await updateOccurrences(store, changes, operation === 'stop')
    const undo = issueUndo(store.options.user.id, { series, operation, rows: changes.map(({ ref, current }) => ({
      ref: { ...ref, revision: ref.revision + 1 }, start: current[0].start.slice(11),
    })) })
    return { kind: 'saved' as const, count: changes.length, undo }
  })
}

export async function undoSeriesChange(staff: Staff, undo: SeriesUndo) {
  const data = readUndo(staff.id, undo)
  const refs = data.rows.map(row => row.ref)
  validateRows(refs)
  return inSchedule(staff, true, { personId: refs[0].personId, additionalPeople: refs.map(row => row.personId) }, async store => {
    const found = await store.payload.find({ ...store.options, collection: 'staff-shifts', pagination: false,
      where: { and: [{ series: { equals: data.series } }, { id: { in: refs.map(row => row.id) } }] } })
    const docs = new Map(found.docs.map(row => [row.id, row]))
    const now = tehranMinute(new Date())
    const rows = data.rows.map(({ ref, start }) => {
      const doc = docs.get(ref.id)
      if (!doc || doc.revision !== ref.revision || owner(doc) !== ref.personId || doc.start <= now ||
          doc.cancelled !== (data.operation === 'stop')) throw Error(badUndo)
      const current = shiftView(doc).segments
      return { ref, current, next: data.operation === 'move' ? moveParts(current, start) : current }
    })
    if ((await markConflicts(store, rows, now)).some(row => row.issue))
      throw Error('بازگردانی با شیفت، عدم حضور یا نوبتی که شروع شده تداخل دارد.')
    await updateOccurrences(store, rows, false)
    return rows.length
  })
}
