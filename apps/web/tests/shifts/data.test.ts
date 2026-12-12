import { readFileSync } from 'node:fs'
import { Pool } from 'pg'
import { drizzle } from '@payloadcms/db-postgres/drizzle/node-postgres'
import { randomUUID } from 'node:crypto'
import { sql } from '@payloadcms/db-postgres'
import { createLocalReq } from 'payload'
import { afterAll, beforeAll, expect, it, vi } from 'vitest'
import { getPayloadClient } from '@/lib/payload'
import type { Staff } from '@/modules/counter/session'
import { DEFAULT_MODES } from '@/modules/engine/sections'
import { setSnapshot } from '@/modules/engine/state'
import { actor } from '@/modules/counter/rooms/server'
import { deleteShiftAction, saveAbsenceAction, saveShiftAction, deleteAbsenceAction } from '@/modules/counter/rooms/shifts/actions'
import type { SeriesCommand, ShiftInput, ShiftResult, Span } from '@/modules/shifts/contract'
import { applySeriesChange, previewSeries, previewSeriesChange, saveSeries, undoSeriesChange } from '@/modules/shifts/series'
import { applyAbsenceSeries, previewAbsenceRepeat, previewAbsenceSeries, saveAbsenceRepeat, undoAbsenceRepeat, undoAbsenceSeries } from '@/modules/shifts/absenceSeries'
import type { AbsenceRepeatInput, AbsenceSeriesCommand } from '@/modules/shifts/absenceSeriesContract'
import { absenceRequests } from '@/modules/shifts/requests'
import { readOwnShiftOverlap, readRequestReview } from '@/modules/shifts/requestReview'
import type { RepeatInput } from '@/modules/shifts/recurrence'
import { inSchedule, shiftBoard } from '@/modules/shifts/store'
import { createTeamShifts, deleteAbsence, deleteShift, restoreShift, undoTeamShifts, saveShift, saveAbsence } from '@/modules/shifts/write'
import { coveragePlan } from '@/modules/shifts/coverage'
import { changeNeed } from '@/modules/shifts/planWrites'
import { instant, moveDay, tehranMinute } from '@/modules/shifts/time'
import { requireShiftTestDatabase } from './environment'
import { down, up } from '@/migrations/20261203_141509_v40_staff_shifts'
import { down as downSeries, up as upSeries } from '@/migrations/20261208_001826_v44_shift_series'
import { up as upAbsenceSeries } from '@/migrations/20261208_102112_v45_absence_series'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('@/modules/counter/rooms/server', async (original) => ({
  ...await original<typeof import('@/modules/counter/rooms/server')>(), actor: vi.fn(),
}))

let db: Awaited<ReturnType<typeof getPayloadClient>>
let keeper: Staff, planner: Staff, alice: Staff, bob: Staff
const day = '2090-03-18', next = '2090-03-19'
const span = (a: string, b: string, d = day): Span => ({ start: d + 'T' + a, end: d + 'T' + b })
const as = (s: Staff) => vi.mocked(actor).mockResolvedValue(s)
function saved(r: ShiftResult) {
  if (!r.ok) throw Error(r.error)
  return { id: r.id, revision: 1 }
}
async function member(name: string, keys: Staff['keysHeld'] = []): Promise<Staff> {
  const doc = await db.create({ collection: 'users', data: { name, keys, email: randomUUID() + '@example.invalid', password: randomUUID() } })
  return { ...doc, keysHeld: keys }
}
beforeAll(async () => {
  requireShiftTestDatabase()
  db = await getPayloadClient()
  keeper = await member('مدیر', ['staff']); planner = await member('برنامه‌ریز', ['shifts'])
  alice = await member('عضو اول'); bob = await member('عضو دوم')
})
afterAll(async () => { await db?.destroy() })

it('rolls down and up on an existing staff database without changing existing keys or staff', async () => {
  const before = await db.db.drizzle.execute(sql`SELECT unnest(enum_range(NULL::enum_users_keys))::text AS k`)
  const args = { db: db.db.drizzle, payload: db, req: await createLocalReq({}, db) }
  await down(args)
  const middle = await db.db.drizzle.execute(sql`SELECT to_regclass('public.staff_shifts') AS shifts, to_regclass('public.staff_absences') AS absences`)
  expect(middle.rows[0]).toEqual({ shifts: null, absences: null })
  const after = await db.db.drizzle.execute(sql`SELECT unnest(enum_range(NULL::enum_users_keys))::text AS k`)
  expect(after.rows).toEqual(before.rows.filter(k => k.k !== 'shifts'))
  await up(args)
  await upSeries(args)
  await upAbsenceSeries(args)
  expect((await db.findByID({ collection: 'users', id: keeper.id })).keys).toEqual(['staff'])
  await db.update({ collection: 'users', id: planner.id, data: { keys: ['shifts'] } })
})

it('supports split and overnight work, exact boundaries, daily totals and a week starting Saturday', async () => {
  as(planner)
  const morning = span('08:17','10:02'), night = { start: day+'T23:51', end: next+'T01:08' }
  const ref = saved(await saveShiftAction({ personId: alice.id, segments: [night, morning] }))
  expect(await saveShiftAction({ personId: alice.id, segments: [span('01:07','02:14',next)] })).toMatchObject({ok:false})
  const adjacent = saved(await saveShiftAction({ personId: alice.id, segments: [span('01:08','01:17',next)] }))
  const separate = saved(await saveShiftAction({ personId: bob.id, segments: [morning] }))
  const board = await shiftBoard(alice, day, 'day')
  expect(board.minutes).toEqual([{ personId: alice.id, day, minutes: 114 }])
  expect(board.shifts).toHaveLength(1)
  expect(board.people.map(p => p.id)).toEqual([alice.id])
  const tomorrow = await shiftBoard(alice, next, 'day')
  expect(tomorrow.minutes[0].minutes).toBe(77)
  const week = await shiftBoard(keeper, day, 'week')
  expect(week.days).toHaveLength(7)
  expect(new Date(week.days[0]+'T00:00Z').getUTCDay()).toBe(6)
  expect(week.shifts.map(s=>s.id)).toContain(separate.id)
  saved(await deleteShiftAction(separate))
  saved(await deleteShiftAction(adjacent))
  saved(await saveShiftAction({ personId: bob.id, existing: ref, segments: [morning] }))
  expect((await shiftBoard(alice, day, 'day')).shifts).toHaveLength(0)
  expect((await shiftBoard(bob, day, 'day')).shifts[0].revision).toBe(2)
  expect(await deleteShiftAction(ref)).toMatchObject({ok:false})
  saved(await deleteShiftAction({...ref, revision: 2}))
})

it('previews only the caller’s overnight shift portions and confirms the overlap when saving an absence', async () => {
  const employee = await member('دانشجوی شیفت شب')
  const first = '2097-08-03', following = moveDay(first, 1)
  const shiftStart = { start: first + 'T22:25', end: following + 'T00:15' }
  const shiftEnd = span('01:00', '02:15', following)
  const breakTime = span('00:15', '01:00', following)
  const request = { start: first + 'T22:40', end: following + 'T01:30' }

  await expect(readOwnShiftOverlap(employee, request)).resolves.toEqual([])
  saved(await saveShift(planner, { personId: employee.id, segments: [shiftStart, shiftEnd] }))
  saved(await saveShift(planner, { personId: bob.id, segments: [span('00:30', '00:45', following)] }))
  await expect(readOwnShiftOverlap(employee, request)).resolves.toEqual([
    { start: request.start, end: shiftStart.end },
    { start: shiftEnd.start, end: request.end },
  ])
  await expect(readOwnShiftOverlap(employee, breakTime)).resolves.toEqual([])
  await expect(readOwnShiftOverlap(planner, request)).resolves.toEqual([])

  const result = await saveAbsence(employee, { ...request, reason: 'کلاس شبانه' })
  expect(result).toMatchObject({ ok: true, absenceHasConflict: true })
  const existing = saved(result)
  expect(await saveAbsence(employee, { ...breakTime, reason: 'هماهنگی زمان کلاس', existing }))
    .toMatchObject({ ok: true, absenceHasConflict: false })
})

it('previews alternate-week overnight absences with exact Tehran dates and rechecks conflicts on save', async () => {
  const employee = await member('همکار با کلاس شبانه')
  const first = '2097-08-16', second = moveDay(first, 14), last = moveDay(first, 28)
  const overnight = (day: string): Span => ({ start: day + 'T22:00', end: moveDay(day, 1) + 'T01:00' })
  const input: AbsenceRepeatInput = { span: overnight(first), reason: 'کلاس شبانه',
    recurrence: { unit: 'week', interval: 2, until: last, weekdays: [(new Date(first + 'T00:00Z').getUTCDay() + 1) % 7] } }
  saved(await saveShift(planner, { personId: employee.id, segments: [span('22:00', '23:00', second)] }))
  const preview = await previewAbsenceRepeat(employee, input)
  expect(preview).toEqual([first, second, last].map(day => ({ day, span: overnight(day), hasShift: day === second })))
  saved(await saveAbsence(employee, { ...span('23:00', '23:45', last), reason: 'از قبل ثبت شده' }))
  const changed = await saveAbsenceRepeat(employee, input, preview)
  expect(changed).toMatchObject({ kind: 'changed', rows: [preview[0], preview[1], { ...preview[2], issue: 'absence' }] })
  expect((await shiftBoard(employee, first, 'day')).absences).toEqual([])
  if (changed.kind !== 'changed') throw Error('Expected changed preview')
  await expect(saveAbsenceRepeat(employee, input, [changed.rows[2]])).rejects.toThrow()
  const result = await saveAbsenceRepeat(employee, input, changed.rows.filter(row => !row.issue))
  if (result.kind !== 'saved') throw Error('Expected saved occurrences')
  expect(result.refs).toHaveLength(2)
  expect((await shiftBoard(employee, moveDay(first, 1), 'day')).absences).toMatchObject([
    { ...overnight(first), series: { exception: false }, reason: input.reason },
  ])
  expect((await shiftBoard(employee, moveDay(first, 7), 'day')).absences).toEqual([])
  expect((await shiftBoard(bob, first, 'day')).absences).toEqual([])
  expect((await absenceRequests(planner, 'conflicts', 1, false)).rows.some(row => row.item.id === result.refs[1].id)).toBe(true)
  await expect(undoAbsenceRepeat(keeper, result.refs)).rejects.toThrow()
  await undoAbsenceRepeat(employee, result.refs)
  expect((await shiftBoard(employee, first, 'day')).absences).toEqual([])
  expect((await absenceRequests(planner, 'conflicts', 1, false)).rows.some(row => row.item.id === result.refs[1].id)).toBe(false)
  expect((await shiftBoard(employee, last, 'day')).absences).toMatchObject([{ reason: 'از قبل ثبت شده' }])
})

it('saves only reviewed recurring absence dates and undoes exactly that selection atomically', async () => {
  const employee = await member('همکار با کلاس یک روز در میان')
  const first = '2097-10-12', nextChosen = moveDay(first, 2), skipped = moveDay(first, 4), last = moveDay(first, 6)
  const input: AbsenceRepeatInput = { span: span('09:00', '12:00', first), reason: 'کلاس یک روز در میان',
    recurrence: { unit: 'day', interval: 2, until: last, weekdays: [] } }
  const readDay = async (day: string) => (await shiftBoard(employee, day, 'day')).absences
  const preview = await previewAbsenceRepeat(employee, input)
  expect(preview.map(({ day }) => day)).toEqual([first, nextChosen, skipped, last])
  const outsidePattern = moveDay(first, 1)
  await expect(saveAbsenceRepeat(employee, input, [])).rejects.toThrow()
  await expect(saveAbsenceRepeat(employee, input, [preview[1], preview[1]])).rejects.toThrow()
  await expect(saveAbsenceRepeat(employee, input, [preview[1], { day: outsidePattern, span: span('09:00', '12:00', outsidePattern), hasShift: false }])).rejects.toThrow()

  saved(await saveShift(planner, { personId: employee.id, segments: [span('10:00', '11:00', nextChosen)] }))
  const changed = await saveAbsenceRepeat(employee, input, [preview[3], preview[1]])
  expect(changed).toEqual({ kind: 'changed', rows: [preview[0], { ...preview[1], hasShift: true }, preview[2], preview[3]] })
  expect(await Promise.all([first, nextChosen, skipped, last, outsidePattern].map(readDay))).toEqual([[], [], [], [], []])
  if (changed.kind !== 'changed') throw Error('Expected changed preview')

  const personal = saved(await saveAbsence(employee, { ...span('10:00', '11:00', skipped), reason: 'قرار ثبت‌شده در دستگاه دیگر' }))
  const result = await saveAbsenceRepeat(employee, input, [changed.rows[3], changed.rows[1]])
  if (result.kind !== 'saved') throw Error('Expected saved occurrences')
  expect(result.firstDay).toBe(nextChosen)
  expect(result.refs).toHaveLength(2)
  const [firstRef, lastRef] = result.refs
  expect(await Promise.all([first, nextChosen, skipped, last].map(readDay))).toMatchObject([
    [],
    [{ ...firstRef, ...span('09:00', '12:00', nextChosen), reason: input.reason }],
    [personal],
    [{ ...lastRef, ...span('09:00', '12:00', last), reason: input.reason }],
  ])

  await expect(undoAbsenceRepeat(employee, [firstRef, { ...lastRef, revision: lastRef.revision + 1 }])).rejects.toThrow()
  expect(await Promise.all([nextChosen, last].map(readDay))).toMatchObject([[firstRef], [lastRef]])
  expect(await undoAbsenceRepeat(employee, result.refs)).toBe(2)
  expect(await Promise.all([first, nextChosen, skipped, last].map(readDay))).toMatchObject([[], [], [personal], []])
})

it('stops only selected future absence occurrences and retains reviewed fragments and single changes', async () => {
  const employee = await member('همکار با کلاس هفتگی')
  const first = '2098-06-19', reviewed = moveDay(first, 7), exception = moveDay(first, 14), last = moveDay(first, 21)
  const input: AbsenceRepeatInput = { span: span('09:00', '12:00', first), reason: 'دانشگاه',
    recurrence: { unit: 'day', interval: 7, until: last, weekdays: [] } }
  const result = await saveAbsenceRepeat(employee, input, await previewAbsenceRepeat(employee, input))
  if (result.kind !== 'saved') throw Error('Expected saved occurrences')
  const [original, decision, single, final] = result.refs
  const edit = await saveAbsence(employee, { ...span('08:00', '10:00', exception), reason: 'تغییر این کلاس', existing: single })
  if (!edit.ok || !edit.absenceUndo) throw Error('Expected single-edit undo')
  const undoCount = await undoAbsenceSeries(employee, edit.absenceUndo)
  expect(undoCount).toBe(1)
  const restored = (await shiftBoard(employee, exception, 'day')).absences[0]
  expect(restored).toMatchObject({ ...span('09:00', '12:00', exception), series: { exception: false } })
  saved(await saveAbsence(employee, { ...span('08:00', '10:00', exception), reason: 'تغییر این کلاس', existing: restored }))
  saved(await saveShift(planner, { personId: employee.id, segments: [span('10:00', '11:00', reviewed)],
    reject: { absences: [decision], reason: 'توافق کسب‌شده', scope: 'overlap' } }))
  const command: AbsenceSeriesCommand = { source: final, change: { operation: 'stop' } }
  const beforeExceptions = await previewAbsenceSeries(employee, { ...command, source: original })
  expect(beforeExceptions.rows.map(row => row.ref)).toEqual([original, final])
  const preview = await previewAbsenceSeries(employee, command)
  expect(preview.rows.map(row => row.ref)).toEqual([final])
  await expect(applyAbsenceSeries(keeper, command, preview)).rejects.toThrow()
  const stopped = await applyAbsenceSeries(employee, command, preview)
  if (stopped.kind !== 'saved') throw Error('Expected stop')
  expect(stopped.count).toBe(1)
  expect((await shiftBoard(employee, last, 'day')).absences).toEqual([])
  expect((await shiftBoard(employee, first, 'day')).absences).toMatchObject([{ id: original.id }])
  expect((await shiftBoard(employee, exception, 'day')).absences).toMatchObject([{ ...span('08:00', '10:00', exception), series: { exception: true } }])
  const outcomes = (await absenceRequests(employee, 'outcomes', 1, true)).rows
  expect(outcomes.map(row => row.item)).toContainEqual(expect.objectContaining({ id: decision.id, rejection: expect.objectContaining({ reason: 'توافق کسب‌شده' }) }))
  expect((await shiftBoard(employee, reviewed, 'day')).absences.filter(item => !item.rejection)).toMatchObject([
    { ...span('09:00', '10:00', reviewed), series: { exception: true } },
    { ...span('11:00', '12:00', reviewed), series: { exception: true } },
  ])
  await expect(undoAbsenceSeries(keeper, stopped.undo)).rejects.toThrow()
  expect(await undoAbsenceSeries(employee, stopped.undo)).toBe(1)
  expect((await shiftBoard(employee, last, 'day')).absences).toMatchObject([{ id: final.id }])
  await expect(undoAbsenceSeries(employee, stopped.undo)).rejects.toThrow()
})

it('blocks a future series move with a conflicting personal request and applies a reviewed alternative atomically', async () => {
  const employee = await member('همکار با برنامه آموزشی')
  const first = '2099-05-18', last = moveDay(first, 7)
  const input: AbsenceRepeatInput = { span: span('09:00', '12:00', first), reason: 'کلاس',
    recurrence: { unit: 'day', interval: 7, until: last, weekdays: [] } }
  const result = await saveAbsenceRepeat(employee, input, await previewAbsenceRepeat(employee, input))
  if (result.kind !== 'saved') throw Error('Expected saved occurrences')
  const [source] = result.refs
  const command: AbsenceSeriesCommand = { source, change: { operation: 'move', span: span('13:00', '15:00', first), reason: 'کلاس از ظهر' } }
  const preview = await previewAbsenceSeries(employee, command)
  saved(await saveAbsence(employee, { ...span('13:30', '14:30', last), reason: 'قرار' }))
  expect(await applyAbsenceSeries(employee, command, preview)).toMatchObject({ kind: 'changed', data: { rows: [{ hasShift: false }, { issue: 'absence' }] } })
  expect((await shiftBoard(employee, first, 'day')).absences).toMatchObject([{ ...input.span }])
  const alternative: AbsenceSeriesCommand = { source, change: { operation: 'move', span: span('15:00', '17:00', first), reason: 'کلاس بعدازظهر' } }
  const moved = await applyAbsenceSeries(employee, alternative, await previewAbsenceSeries(employee, alternative))
  if (moved.kind !== 'saved') throw Error('Expected move')
  expect(moved.count).toBe(2)
  expect((await shiftBoard(employee, last, 'day')).absences).toContainEqual(expect.objectContaining({ ...span('15:00', '17:00', last), reason: 'کلاس بعدازظهر' }))
  expect(await undoAbsenceSeries(employee, moved.undo)).toBe(2)
  expect((await shiftBoard(employee, first, 'day')).absences).toMatchObject([{ ...input.span, reason: input.reason }])
})

it('requires a fresh explicit decision and keeps its reason and shift snapshot after deletion', async () => {
  const interval = span('09:05','12:28')
  as(alice)
  const a = saved(await saveAbsenceAction({...interval, reason: 'کار شخصی'}))
  as(planner)
  const input = { personId: alice.id, segments: [span('12:00','13:00')] }
  const first = await saveShiftAction(input)
  expect(first).toMatchObject({ok:false, conflicts:[{id:a.id, reason:'کار شخصی'}]})
  as(alice)
  saved(await saveAbsenceAction({...interval, reason:'قرار شخصی', existing:a}))
  as(keeper)
  expect(await saveShiftAction({...input, reject:{absences:[a], reason:'تصمیم'}})).toMatchObject({ok:false,conflicts:[{revision:2}]})
  const reject = { absences:[{...a, revision:2}], reason:'پوشش ساعت شلوغ' }
  expect(await saveShiftAction({...input, reject:{...reject,reason:' '}})).toMatchObject({ok:false})
  const s = saved(await saveShiftAction({...input, reject}))
  saved(await deleteShiftAction(s))
  const mine = await shiftBoard(alice, day, 'day')
  expect(mine.absences[0]).toMatchObject({ revision:3, reason:'قرار شخصی', rejection:{reason:reject.reason, byName:keeper.name, shiftId:s.id, segments:input.segments} })
  expect(mine.absences).toHaveLength(1)
  expect(mine.absences[0].rejection?.partial).toBeUndefined()
  expect((await shiftBoard(bob, day, 'day')).absences).toEqual([])
  as(alice)
  expect(await deleteAbsenceAction({...a,revision:3})).toMatchObject({ok:false})
})

it('rejects only the overnight shift parts and keeps the original outcome and available request fragments', async () => {
  const eve = '2093-03-01', following = moveDay(eve,1)
  const employee = await member('همکار شیفت شب')
  const reason = 'عدم حضور شب تا صبح'
  const request = { start:eve+'T22:00', end:following+'T04:00' }
  const ref = saved(await saveAbsence(employee, {...request,reason}))
  const lastPart = span('01:30','02:00',following)
  const segments = [
    { start:eve+'T23:00', end:following+'T00:15' },
    span('00:15','01:00',following), lastPart,
  ]
  const kept = [span('22:00','23:00',eve),span('01:00','01:30',following),span('02:00','04:00',following)]
  const overridden = [{ start:eve+'T23:00',end:following+'T01:00' },lastPart]
  const choice = 'پوشش شیفت شب'
  const shift = saved(await saveShift(planner, { personId:employee.id, segments,
    reject:{ absences:[ref], reason:choice, scope:'overlap' },
  }))

  const upcoming = (await absenceRequests(employee,'upcoming',1,false)).rows
  expect(upcoming.map(({ item }) => item)).toMatchObject(kept.map(period => ({
    ...period, personId:employee.id, reason, revision:1, rejection:null,
  })))
  expect(upcoming.every(({ item, shifts }) => item.id !== ref.id && shifts.length === 0)).toBe(true)
  expect((await absenceRequests(employee,'conflicts',1,false)).rows).toEqual([])
  const outcomes = (await absenceRequests(employee,'outcomes',1,false)).rows
  expect(outcomes).toMatchObject([{ item:{ ...request, id:ref.id, revision:2, personId:employee.id, reason,
    rejection:{ reason:choice, byName:planner.name, shiftId:shift.id, segments, partial:{ overridden,kept } },
  }, shifts:[] }])
  expect((await shiftBoard(employee,eve,'day')).shifts[0].segments).toEqual(segments)
  expect((await shiftBoard(bob,following,'day')).absences.some(item => item.personId === employee.id)).toBe(false)

  as(planner)
  const keptPart = upcoming[0].item
  expect(await deleteAbsenceAction({ id:keptPart.id,revision:keptPart.revision })).toMatchObject({ok:false})
  as(employee)
  expect(await deleteAbsenceAction({ id:ref.id,revision:2 })).toMatchObject({ok:false})
  saved(await saveAbsenceAction({...kept[0], reason:'یادداشت تازه', existing:{ id:keptPart.id,revision:keptPart.revision }}))
  expect((await absenceRequests(employee,'outcomes',1,false)).rows[0].item.rejection?.partial).toEqual({ overridden,kept })
})

it('requires the latest exact references and a supported scope from an authorized planner', async () => {
  const date = '2093-03-04'
  const interval = span('10:00','13:00',date)
  const a = saved(await saveAbsence(alice, {...interval,reason:'نسخه اول'}))
  saved(await saveAbsence(alice, {...interval,reason:'نسخه دوم',existing:a}))
  const current = { ...a, revision:2 }
  const input: ShiftInput = { personId:alice.id, segments:[span('11:00','12:00',date)],
    reject:{ absences:[current], reason:'پوشش بخشی', scope:'overlap' },
  }
  const choice = input.reject!
  await expect(saveShift(alice,input)).rejects.toThrow()
  await expect(inSchedule(planner,true,{ personId:alice.id },({ payload,options }) => payload.create({
    ...options, collection:'staff-absences', data:{ ...interval,person:alice.id,reason:'درخواست شخص دیگر',revision:1,
      rejected:false,cancelled:false,seriesException:false },
  }))).rejects.toThrow()

  as(planner)
  for (const reject of [
    { ...choice, absences:[a] },
    { ...choice, absences:[current,current] },
    { ...choice, scope:'invalid' as typeof choice.scope },
  ]) {
    expect(await saveShiftAction({...input,reject})).toMatchObject({ ok:false,conflicts:[current] })
  }
  expect(await shiftBoard(alice,date,'day')).toMatchObject({ shifts:[], absences:[{
    ...current, ...interval, reason:'نسخه دوم', rejection:null,
  }] })
  saved(await saveShiftAction(input))
  expect(await saveShiftAction(input)).toMatchObject({ok:false})
})

it('rolls back the shift, decision and earlier fragments when the final kept request insert fails', async () => {
  const date = '2093-03-06'
  const initial = [span('08:00','09:00',date)]
  const previous = saved(await saveShift(planner,{ personId:bob.id,segments:initial }))
  const request = {...span('09:00','14:00',date),reason:'بازه آزمایش بازگشت'}
  const absence = saved(await saveAbsence(bob,request))
  const input: ShiftInput = { personId:bob.id,existing:previous,
    segments:[span('10:00','11:00',date),span('12:00','13:00',date)],
    reject:{ absences:[absence],reason:'تصمیم آزمایشی',scope:'overlap' },
  }
  await db.db.drizzle.execute(sql`CREATE SEQUENCE absence_remainder_fault_hits;
    CREATE FUNCTION fail_last_absence_remainder() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN
      IF NEW.reason = 'بازه آزمایش بازگشت' AND NEW.start = '2093-03-06T13:00' THEN
        IF EXISTS (SELECT 1 FROM staff_shifts WHERE person_id = NEW.person_id
          AND start = '2093-03-06T10:00' AND revision = 2)
          AND EXISTS (SELECT 1 FROM staff_absences WHERE person_id = NEW.person_id AND reason = NEW.reason
            AND start = '2093-03-06T09:00' AND rejected AND revision = 2)
          AND (SELECT count(*) FROM staff_absences WHERE person_id = NEW.person_id AND reason = NEW.reason
            AND NOT rejected AND start IN ('2093-03-06T09:00','2093-03-06T11:00')) = 2 THEN
          PERFORM nextval('absence_remainder_fault_hits');
        END IF;
        RAISE EXCEPTION 'test final absence remainder insert fault';
      END IF;
      RETURN NEW;
    END; $$;
    CREATE TRIGGER absence_remainder_fault BEFORE INSERT ON staff_absences
      FOR EACH ROW EXECUTE FUNCTION fail_last_absence_remainder();`)
  try {
    await expect(saveShift(planner,input)).rejects.toThrow()
    // The sequence survives rollback and proves the earlier writes reached the database before the fault.
    const injected = await db.db.drizzle.execute(sql`SELECT is_called FROM absence_remainder_fault_hits`)
    expect(injected.rows).toEqual([{is_called:true}])
    expect(await shiftBoard(bob,date,'day')).toMatchObject({
      shifts:[{ ...previous,segments:initial }], absences:[{ ...absence,...request,rejection:null }],
    })
  } finally {
    await db.db.drizzle.execute(sql`DROP TRIGGER absence_remainder_fault ON staff_absences;
      DROP FUNCTION fail_last_absence_remainder(); DROP SEQUENCE absence_remainder_fault_hits;`)
  }
  saved(await saveShift(planner,input))
  expect((await shiftBoard(bob,date,'day')).absences.filter(item => !item.rejection)).toHaveLength(3)
})

it('separates rejected requests by decision time across dates and keeps personal outcomes private', async () => {
  vi.useFakeTimers({ toFake:['Date'] })
  const at = (local: string) => vi.setSystemTime(new Date(instant(local)))
  const past = '2092-04-02'
  const next = '2092-04-05'
  try {
    at('2092-04-01T07:00')
    const pastRejected = saved(await saveAbsence(alice, { ...span('08:00','09:00',past), reason:'درخواست گذشته' }))
    const futureRejected = saved(await saveAbsence(alice, { ...span('08:00','09:00',next), reason:'درخواست آینده' }))
    const otherRejected = saved(await saveAbsence(bob, { ...span('08:00','09:00',next), reason:'درخواست همکار دیگر' }))
    const pastOpen = saved(await saveAbsence(alice, { ...span('11:00','12:00',past), reason:'بازه گذشته' }))
    const futureOpen = saved(await saveAbsence(alice, { ...span('11:00','12:00',next), reason:'بازه آینده' }))

    saved(await saveShift(planner, { personId:alice.id, segments:[span('08:00','09:00',next)],
      reject:{ absences:[futureRejected], reason:'نتیجه قدیمی‌تر' } }))
    at('2092-04-01T08:00')
    saved(await saveShift(planner, { personId:bob.id, segments:[span('08:00','09:00',next)],
      reject:{ absences:[otherRejected], reason:'نتیجه همکار دیگر' } }))
    at('2092-04-02T09:30')
    saved(await saveShift(planner, { personId:alice.id, segments:[span('08:00','09:00',past)],
      reject:{ absences:[pastRejected], reason:'نتیجه تازه‌تر' } }))

    at('2092-04-03T10:00')
    const outcomes = (await absenceRequests(alice,'outcomes',1,false)).rows
    expect(outcomes.slice(0,2).map(row => row.item.id)).toEqual([pastRejected.id,futureRejected.id])
    expect(outcomes.every(row => !!row.item.rejection && row.item.personId === alice.id && row.shifts.length === 0)).toBe(true)
    const team = (await absenceRequests(planner,'outcomes',1,false)).rows
    expect(team.slice(0,3).map(row => row.item.id)).toEqual([pastRejected.id,otherRejected.id,futureRejected.id])
    expect((await absenceRequests(planner,'outcomes',1,true)).rows.every(row => row.item.personId === planner.id)).toBe(true)
    const upcoming = (await absenceRequests(alice,'upcoming',1,false)).rows
    expect(upcoming.map(row => row.item.id)).toContain(futureOpen.id)
    expect(upcoming.every(row => !row.item.rejection)).toBe(true)
    const previous = (await absenceRequests(alice,'past',1,false)).rows
    expect(previous.map(row => row.item.id)).toContain(pastOpen.id)
    expect(previous.every(row => !row.item.rejection)).toBe(true)
  } finally { vi.useRealTimers() }
})

it('shows only requests with remaining segment intersections in the conflicts queue', async () => {
  vi.useFakeTimers({ toFake:['Date'] })
  const at = (local: string) => vi.setSystemTime(new Date(instant(local)))
  const date = '2092-03-02'
  const tomorrow = moveDay(date,1)
  try {
    at('2092-03-01T08:00')
    const split = saved(await saveShift(planner,{ personId:alice.id, segments:[
      span('08:15','09:00',date),span('13:00','14:00',date),
    ] }))
    const earlier = saved(await saveShift(planner,{ personId:alice.id, segments:[span('09:00','10:00',date)] }))
    const otherShift = saved(await saveShift(planner,{ personId:bob.id, segments:[span('13:00','14:00',date)] }))
    saved(await saveShift(planner,{ personId:alice.id, segments:[span('02:00','03:00',tomorrow)] }))
    const request = saved(await saveAbsence(alice,{ start:date+'T08:00',end:tomorrow+'T02:00',reason:'عدم حضور چندروزه' }))
    const find = async (queue: 'conflicts' | 'upcoming' | 'past') =>
      (await absenceRequests(alice,queue,1,false)).rows.find(row => row.item.id === request.id)

    await expect(readRequestReview(alice,request.id,null)).resolves.toMatchObject({ kind:'absence', item:{ id:request.id } })
    await expect(readRequestReview(planner,request.id,null)).resolves.toBeNull()
    await expect(readRequestReview(alice,request.id,split.id)).rejects.toThrow()
    await expect(readRequestReview(planner,request.id,otherShift.id)).resolves.toBeNull()
    expect((await find('conflicts'))?.shifts.map(row => row.id)).toEqual([split.id,earlier.id])
    at(date+'T10:00')
    expect((await find('conflicts'))?.shifts.map(row => row.id)).toEqual([split.id])
    expect((await find('upcoming'))?.shifts.map(row => row.id)).toEqual([split.id])
    await expect(readRequestReview(planner,request.id,split.id)).resolves.toMatchObject({
      kind:'shift', index:1, shift:{ id:split.id }, conflicts:[{ id:request.id }],
    })
    await expect(readRequestReview(alice,request.id,null)).resolves.toBeNull()

    at(date+'T14:00')
    expect(await find('conflicts')).toBeUndefined()
    expect((await find('upcoming'))?.shifts).toEqual([])
    await expect(readRequestReview(planner,request.id,split.id)).resolves.toBeNull()
    at(tomorrow+'T02:00')
    expect(await find('upcoming')).toBeUndefined()
    expect((await find('past'))?.shifts).toEqual([])
  } finally { vi.useRealTimers() }
})

it('enforces own writes, future dates, engine modes, key revocation and private reads', async () => {
  as(bob)
  const a = saved(await saveAbsenceAction({...span('14:11','15:42'), reason:'شخصی'}))
  expect(await saveAbsenceAction({...span('14:40','14:50'), reason:'تداخل'})).toMatchObject({ok:false})
  as(alice)
  expect(await deleteAbsenceAction(a)).toMatchObject({ok:false})
  expect(await saveAbsenceAction({...span('16:00','17:00'),reason:'تغییر',existing:a})).toMatchObject({ok:false})
  expect(await saveShiftAction({personId:alice.id, segments:[span('10:00','11:00')]})).toMatchObject({ok:false})
  expect(await saveAbsenceAction({...span('10:00','11:00','2020-01-01'), reason:'گذشته'})).toMatchObject({ok:false})
  // Ordinary collection access never includes private messages, even for a signed-in planner.
  for (const user of [null, bob, planner]) {
    await expect(db.find({ collection:'staff-absences', user, overrideAccess:false })).rejects.toThrow()
    await expect(db.update({collection:'staff-absences',id:a.id,user,overrideAccess:false,data:{reason:'تغییر'}})).rejects.toThrow()
  }
  as(keeper)
  expect(await deleteAbsenceAction(a)).toMatchObject({ok:false})
  for (const mode of ['off','maintenance'] as const) {
    setSnapshot({guest:{}, counter:{shifts:mode}})
    try {
      await expect(shiftBoard(bob,day,'day')).rejects.toThrow()
      expect(await saveShiftAction({personId:bob.id,segments:[span('17:00','18:00')]})).toMatchObject({ok:false})
      as(bob); expect(await deleteAbsenceAction(a)).toMatchObject({ok:false})
    } finally { setSnapshot(DEFAULT_MODES) }
  }
  await db.update({collection:'users',id:planner.id,data:{keys:[]}})
  as(planner)
  expect(await saveShiftAction({personId:bob.id,segments:[span('17:00','18:00')]})).toMatchObject({ok:false})
  await db.update({collection:'users',id:planner.id,data:{keys:['shifts']}})
  as(bob); saved(await deleteAbsenceAction(a))
})

it('serializes competing plans and employee reports and rolls back a partial rejection', async () => {
  const segments = [span('15:01','15:38')]
  const plans = await Promise.allSettled([keeper,planner].map(user=>saveShift(user,{personId:bob.id, segments})))
  expect(plans.filter(p=>p.status==='fulfilled')).toHaveLength(1)
  const s = (await shiftBoard(bob, day, 'day')).shifts[0]
  // A report on an already scheduled interval needs attention; filing it never moves work.
  const a = saved(await saveAbsence(bob,{...span('15:07','15:11'),reason:'اول'}))
  const b = saved(await saveAbsence(bob,{...span('15:23','15:27'),reason:'دوم'}))
  expect((await shiftBoard(bob,day,'day')).shifts[0]).toEqual(s)
  as(planner)
  // Fault injection inside the disposable database, after the shift and one rejection write.
  await db.db.drizzle.execute(sql`CREATE FUNCTION fail_second_decision() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN IF NEW.reason = 'دوم' AND NEW.rejected THEN RAISE EXCEPTION 'test fault'; END IF; RETURN NEW; END; $$;
    CREATE TRIGGER test_fault BEFORE UPDATE ON staff_absences FOR EACH ROW EXECUTE FUNCTION fail_second_decision();`)
  try {
    expect(await saveShiftAction({personId:bob.id,existing:s, segments, reject:{absences:[a,b],reason:'پوشش کار'}})).toMatchObject({ok:false})
    const after = await shiftBoard(bob,day,'day')
    expect(after.shifts[0].revision).toBe(s.revision)
    expect(after.absences.map(a=>a.rejection)).toEqual([null,null])
  } finally { await db.db.drizzle.execute(sql`DROP TRIGGER test_fault ON staff_absences; DROP FUNCTION fail_second_decision();`) }
})

it('supports separate parts on both sides of midnight and an absence in a break', async () => {
  const eve = '2090-04-01', following = '2090-04-02'
  const parts = [span('23:32','23:59',eve), span('00:17','01:03',following)]
  saved(await saveAbsence(alice,{start: eve+'T23:59',end: following+'T00:17',reason:'استراحت'}))
  saved(await saveShift(planner,{personId:alice.id,segments:parts}))
  expect((await shiftBoard(alice, eve, 'day')).minutes[0].minutes).toBe(27)
  expect((await shiftBoard(alice, following, 'day')).minutes[0].minutes).toBe(46)
})

it('serializes a new absence racing a plan without dropping either person’s edits', async () => {
  const interval = span('07:09','08:11','2090-05-05')
  const [plan, absence] = await Promise.all([
    saveShift(keeper,{personId:alice.id,segments:[interval]}),
    saveAbsence(alice,{...interval,reason:'قرار آینده'}),
  ])
  expect(absence.ok).toBe(true)
  const board = await shiftBoard(alice,'2090-05-05','day')
  expect(board.absences).toHaveLength(1)
  expect(board.absences[0].rejection).toBeNull()
  if (plan.ok) expect(board.shifts.map(s=>s.id)).toEqual([plan.id])
  else {
    expect(plan.conflicts?.map(a=>a.id)).toEqual([board.absences[0].id])
    expect(board.shifts).toHaveLength(0)
  }
})

it('accepts only the first of two concurrent edits to the same revision', async () => {
  const date = '2090-05-07'
  const existing = saved(await saveShift(keeper,{personId:alice.id,segments:[span('11:00','12:00',date)]}))
  const changes = await Promise.allSettled([keeper,planner].map((user,i) =>
    saveShift(user, {personId:alice.id,existing,segments:[span('11:00',i?'12:01':'12:02',date)]})))
  expect(changes.filter(r=>r.status==='fulfilled')).toHaveLength(1)
  expect((await shiftBoard(alice,date,'day')).shifts[0].revision).toBe(2)
})

it('upgrades the full tracked demo snapshot and keeps its unrelated tables and key values on rollback', async () => {
  // The checked-in snapshot includes older domains which this particular checkout does not serve.
  const prior = JSON.parse(readFileSync('src/migrations/20261110_105248_v38_tax_percent.json', 'utf8'))
  await db.db.pool.query('CREATE DATABASE shift_snapshot_test')
  const url = new URL(process.env.DATABASE_URL!)
  url.pathname = '/shift_snapshot_test'
  const pool = new Pool({ connectionString: url.href })
  try {
    const kit = db.db.requireDrizzleKit()
    const empty = db.db.defaultDrizzleSnapshot
    const schema = await kit.generateMigration(empty, prior)
    await pool.query(schema.join('\n'))
    const args = { db: drizzle(pool), payload: db, req: await createLocalReq({}, db) }
    const tables = async () => (await pool.query("SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename")).rows.map(r=>r.tablename)
    const before = await tables()
    expect(before).toContain('member_points')
    await up(args)
    expect(await tables()).toEqual([...before,'staff_absences','staff_shifts','staff_shifts_segments'].sort())
    await down(args)
    expect(await tables()).toEqual(before)
    const actual = await pool.query('SELECT unnest(enum_range(NULL::enum_users_keys))::text AS k')
    expect(actual.rows.map(r=>r.k)).toEqual(prior.enums['public.enum_users_keys'].values)
  } finally { await pool.end() }
})

it('keeps schedules readable for the right person while all changes are switched off', async () => {
  setSnapshot({guest:{}, counter:{shifts:'readonly'}})
  try {
    expect((await shiftBoard(bob, day, 'day')).people.map(p => p.id)).toEqual([bob.id])
    expect((await shiftBoard(planner, day, 'week')).canManage).toBe(true)
    as(bob)
    expect(await saveAbsenceAction({...span('06:00','07:00'), reason:'شخصی'})).toMatchObject({ok:false})
    as(planner)
    expect(await saveShiftAction({personId:bob.id, segments:[span('06:00','07:00')]})).toMatchObject({ok:false})
  } finally { setSnapshot(DEFAULT_MODES) }
})

it('copies a split shift only from its current revision and checks the new day', async () => {
  const day = '2089-04-11', dest = '2089-04-12'
  const parts = [span('08:19','09:57',day), span('14:23','16:18',day)]
  as(planner)
  const original = saved(await saveShiftAction({personId:bob.id, segments:parts}))
  saved(await saveShiftAction({personId:bob.id, existing:original, segments:parts}))
  const segments = [span('08:19','09:57',dest), span('14:23','16:18',dest)]
  expect(await saveShiftAction({personId:bob.id, copyFrom:original, segments})).toMatchObject({ok:false})
  as(bob)
  const absence = saved(await saveAbsenceAction({...span('08:00','09:00',dest), reason:'قرار شخصی'}))
  as(planner)
  const copy = {personId:bob.id, copyFrom:{...original,revision:2}, segments}
  expect(await saveShiftAction(copy)).toMatchObject({ok:false, conflicts:[{id:absence.id}]})
  saved(await saveShiftAction({...copy, reject:{absences:[absence], reason:'پوشش شیفت'}}))
  expect(await saveShiftAction(copy)).toMatchObject({ok:false})
  expect((await shiftBoard(bob,day,'day')).shifts[0].segments).toEqual(parts)
  expect((await shiftBoard(bob,dest,'day')).shifts[0].segments).toEqual(segments)
})

it('uses job titles and absences to propose a day, and applies only the reviewed assignments and coverage', async () => {
  const { changeNeed, acceptPlan } = await import('@/modules/shifts/planWrites')
  const { coveragePlan } = await import('@/modules/shifts/coverage')
  const day = '2090-08-10'
  const since = '2026-01-01T00:00'
  for (const p of [alice,bob]) await db.update({ collection:'users', id:p.id, data:{ title:'باریستا' } })
  const existing = saved(await saveShift(planner, { personId: bob.id, segments: [span('07:00','08:00',day)] }))
  const schedule = () => shiftBoard(planner, day, 'day')
  const need = { role:'باریستا', count:2, weekdays:127, from:'09:00', until:'12:00' }
  await changeNeed(keeper, need)
  const board = await shiftBoard(planner,day,'day')
  const originalNeed = board.needs!.find(row => row.role === need.role && row.from === need.from && row.until === need.until)!
  const plan = coveragePlan(board, since)
  expect(plan.proposals).toHaveLength(2)
  expect(plan.bands).toMatchObject([{ required:2, suggested:2, missing:0 }])
  const [skipped, selected] = plan.proposals
  expect(selected.personId).toBe(bob.id)
  const partial = { ...plan, selected: [1] }
  for (const indices of [[], [1, 1], [-1], [plan.proposals.length], [0.5]]) {
    await expect(async () => acceptPlan(planner, day, 'day', since, { ...plan, selected: indices })).rejects.toThrow()
  }
  expect((await schedule()).shifts.map(s => s.id)).toEqual([existing.id])

  const partialRefs = await acceptPlan(planner, day, 'day', since, partial)
  const partialBoard = await schedule()
  const selectedShift = partialBoard.shifts.find(shift => shift.id !== existing.id)!
  expect(partialBoard.shifts.map(s => s.id)).toEqual([existing.id, selectedShift.id])
  expect(selectedShift).toMatchObject({ personId: selected.personId, segments: [{ start: selected.start, end: selected.end }] })
  expect(partialRefs).toEqual([{ id: selectedShift.id, personId: selected.personId, revision: selectedShift.revision }])
  const remaining = coveragePlan(partialBoard, since)
  expect(remaining.proposals).toEqual([skipped])
  expect(remaining.bands).toMatchObject([{ required: 2, scheduled: 1, suggested: 1, missing: 0 }])
  await undoTeamShifts(planner, partialRefs)
  const restored = await schedule()
  expect(restored.shifts.map(s => s.id)).toEqual([existing.id])
  expect(coveragePlan(restored, since)).toEqual(plan)

  await changeNeed(keeper, { original: originalNeed, fields: { ...need, count:3 } })
  const higherNeed = coveragePlan(await shiftBoard(planner,day,'day'), since)
  expect(higherNeed.proposals).toEqual(plan.proposals)
  expect(higherNeed.bands).toMatchObject([{ required:3, suggested:2, missing:1 }])
  await expect(acceptPlan(planner, day, 'day', since, partial)).rejects.toThrow(/تغییر/)
  expect((await schedule()).shifts.map(s => s.id)).toEqual([existing.id])

  await changeNeed(keeper, { original: { ...originalNeed, count:3 }, fields: need })
  await saveAbsence(alice, { start:day+'T10:00',end:day+'T11:00',reason:'دانشگاه' })
  const revised = coveragePlan(await shiftBoard(planner,day,'day'),since)
  expect(revised.proposals).toContainEqual(selected)
  await expect(acceptPlan(planner, day, 'day', since, partial)).rejects.toThrow(/تغییر/)
  expect((await schedule()).shifts.map(s => s.id)).toEqual([existing.id])
  expect(revised.gaps).toEqual([{role:'باریستا',start:day+'T10:00',end:day+'T11:00',count:1}])
  const approvals = await Promise.allSettled([
    acceptPlan(planner, day, 'day', since, revised),
    acceptPlan(keeper, day, 'day', since, revised),
  ])
  const accepted = approvals.flatMap(result => result.status === 'fulfilled' ? result.value : [])
  expect(approvals.find(result => result.status === 'rejected')).toMatchObject({
    reason: expect.objectContaining({ message: expect.stringMatching(/تغییر/) }),
  })
  const after = await schedule()
  expect(accepted).toEqual(revised.proposals.map(proposal => {
    const shift = after.shifts.find(s => s.personId === proposal.personId && s.segments[0].start === proposal.start)!
    return { id: shift.id, personId: shift.personId, revision: shift.revision }
  }))
  expect(coveragePlan(after,since).proposals).toHaveLength(0)
  await undoTeamShifts(planner, accepted)
  const undone = await schedule()
  expect(undone.shifts.map(s => s.id)).toEqual([existing.id])
  expect(undone.absences).toEqual(after.absences)
  const retry = coveragePlan(undone, since)
  expect(retry).toEqual(revised)

  const refs = await acceptPlan(planner, day, 'day', since, retry)
  const changed = refs.at(-1)!
  const shift = (await schedule()).shifts.find(s => s.id === changed.id)!
  saved(await saveShift(keeper, { existing: changed, personId: shift.personId, segments: shift.segments }))
  const beforeFailedUndo = await schedule()
  expect(beforeFailedUndo.shifts.find(s => s.id === changed.id)?.revision).toBe(changed.revision + 1)
  await expect(undoTeamShifts(planner, refs)).rejects.toThrow(/تغییر کرده/)
  expect(await schedule()).toEqual(beforeFailedUndo)
})

it('starts a live proposal at confirmation and keeps fixed starts and the full review guard', async () => {
  const { acceptPlan } = await import('@/modules/shifts/planWrites')
  const day = '2090-08-17'
  const since = day + 'T13:30'
  const liveRole = 'پوشش از زمان ثبت'
  const fixedRole = 'پوشش ساعت ثابت'
  const live = await member('همکار بازه جاری')
  const fixed = await member('همکار بازه ثابت')
  await db.update({ collection: 'users', id: live.id, data: { title: liveRole } })
  await db.update({ collection: 'users', id: fixed.id, data: { title: fixedRole } })
  const ongoing = { role: liveRole, count: 1, weekdays: 127, from: '13:00', until: '18:00' }
  await changeNeed(keeper, ongoing)
  await changeNeed(keeper, { role: fixedRole, count: 1, weekdays: 127, from: '16:00', until: '17:00' })

  vi.useFakeTimers({ toFake: ['Date'] })
  const at = (hour: string) => vi.setSystemTime(new Date(instant(day + 'T' + hour)))
  async function board() { return shiftBoard(planner, day, 'day') }
  try {
    at('13:30')
    const plan = coveragePlan(await board(), since)
    expect(plan.proposals).toEqual([
      { personId: live.id, role: liveRole, ...span('13:30', '18:00', day) },
      { personId: fixed.id, role: fixedRole, ...span('16:00', '17:00', day) },
    ])
    const confirmed = { ...plan, startAtConfirmation: true as const }

    at('13:38')
    await expect(acceptPlan(planner, day, 'day', since, plan)).rejects.toThrow(/زمان/)
    const rule = (await board()).needs!.find(need => need.role === liveRole)!
    await changeNeed(keeper, { original: rule, fields: { ...ongoing, count: 2 } })
    await expect(acceptPlan(planner, day, 'day', since, confirmed)).rejects.toThrow(/تغییر/)
    await changeNeed(keeper, { original: { ...rule, count: 2 }, fields: ongoing })

    at('16:01')
    await expect(acceptPlan(planner, day, 'day', since, confirmed)).rejects.toThrow(/زمان/)
    at('18:00')
    await expect(acceptPlan(planner, day, 'day', since, confirmed)).rejects.toThrow(/زمان/)
    expect((await board()).shifts).toHaveLength(0)

    at('13:39')
    await acceptPlan(planner, day, 'day', since, confirmed)
    expect((await board()).shifts.map(({ personId, segments }) => ({ personId, segments }))).toEqual([
      { personId: live.id, segments: [span('13:39', '18:00', day)] },
      { personId: fixed.id, segments: [span('16:00', '17:00', day)] },
    ])
  } finally { vi.useRealTimers() }
})

it('edits a staffing need at its original ID and guards stale edits and removals', async () => {
  const day = '2090-08-24'
  const role = 'ویرایش نیاز آزمایشی'
  const fields = { role, from:'08:00', until:'12:00', count:1, weekdays:127 }
  async function needs() {
    return (await shiftBoard(planner, day, 'day')).needs!.filter(need => need.role === role)
  }
  await changeNeed(keeper, fields)
  const [original] = await needs()
  expect(original).toMatchObject(fields)

  const edited = { ...fields, from:'09:00', until:'13:00' }
  const attempts = await Promise.allSettled([
    changeNeed(planner, { original, fields:edited }),
    changeNeed(keeper, { original, fields:edited }),
  ])
  expect(attempts.filter(result => result.status === 'fulfilled')).toHaveLength(1)
  expect(attempts.find(result => result.status === 'rejected')).toMatchObject({
    reason: expect.objectContaining({ message: expect.stringMatching(/تغییر کرده/) }),
  })
  const [updated] = await needs()
  expect(await needs()).toEqual([{ ...edited, id:original.id }])

  const duplicate = { ...fields, from:'10:00', until:'14:00' }
  await changeNeed(keeper, duplicate)
  const before = await needs()
  await expect(changeNeed(planner, { original:updated, fields:duplicate })).rejects.toThrow(/نیاز دیگری/)
  await expect(changeNeed(planner, { original, remove:true })).rejects.toThrow(/تغییر کرده/)
  expect(await needs()).toEqual(before)
  await changeNeed(planner, { original:updated, remove:true })
  expect(await needs()).toEqual(before.filter(need => need.id !== updated.id))
})

it('rejects competing additions of the same staffing rule and preserves legacy rows during explicit edits', async () => {
  const day = '2090-08-26'
  const role = 'سالن‌دار شب آزمایشی'
  const alternate = 'سالن دار شب آزمایشی'
  const rule = { role, from: '22:15', until: '02:30', count: 2, weekdays: 127 }
  const needs = async () => (await shiftBoard(planner, day, 'day')).needs!
    .filter(need => need.role === role || need.role === alternate)
  const attempts = await Promise.allSettled([
    changeNeed(planner, rule),
    changeNeed(keeper, { ...rule, role: alternate, count: 1 }),
  ])
  expect(attempts.filter(attempt => attempt.status === 'fulfilled')).toHaveLength(1)
  expect(attempts.find(attempt => attempt.status === 'rejected')).toMatchObject({
    reason: expect.objectContaining({ message: expect.stringMatching(/نیاز دیگری/) }),
  })
  const [original] = await needs()
  expect(await needs()).toHaveLength(1)
  const otherSpelling = original.role === role ? alternate : role
  const legacy = { ...rule, role: otherSpelling, count: 3 }
  const { id: legacyId } = await db.create({ collection: 'shift-coverage', data: {
    ...legacy, signature: JSON.stringify([legacy.role, legacy.from, legacy.until, legacy.weekdays]),
  } })
  await changeNeed(planner, { original, fields: { ...original, count: 4 } })
  expect(await needs()).toEqual([{ ...original, count: 4 }, { ...legacy, id: legacyId }])
  const bands = coveragePlan(await shiftBoard(planner, day, 'day'), day + 'T00:00').bands
  expect(bands.filter(band => band.role === original.role)).toMatchObject([
    { start: day + 'T00:00', end: day + 'T02:30', required: 4, missing: 4 },
    { start: day + 'T22:15', end: moveDay(day, 1) + 'T00:00', required: 4, missing: 4 },
  ])
  for (const need of await needs()) await changeNeed(keeper, { original: need, remove: true })
})

it('rolls back all team assignments on a busy calendar and preserves group edits on stale undo', async () => {
  const day = '2090-09-01'
  const morning = [span('08:00','12:00',day)]
  const evening = [span('16:00','19:00',day)]
  const ids = [alice.id,bob.id]
  saved(await saveShift(planner,{personId:bob.id,segments:morning}))
  await expect(createTeamShifts(planner,ids,morning)).rejects.toThrow(bob.name)
  expect((await shiftBoard(alice,day,'day')).shifts).toHaveLength(0)
  const refs = await createTeamShifts(planner,ids,evening)
  saved(await saveShift(planner,{personId:bob.id,existing:refs[1],segments:[span('16:00','20:00',day)]}))
  await expect(undoTeamShifts(planner,refs)).rejects.toThrow()
  expect((await shiftBoard(alice,day,'day')).shifts.map(s=>s.id)).toEqual([refs[0].id])
  expect((await shiftBoard(bob,day,'day')).shifts).toHaveLength(2)
})


it('rechecks selected recurring assignments and keeps free coworkers on a date with a conflict', async () => {
  const days = ['2090-08-20', '2090-08-22', '2090-08-24']
  const input: RepeatInput = { people: [alice.id, bob.id], segments: [span('09:00', '12:00', days[0])],
    recurrence: { unit: 'day', interval: 2, until: days[2], weekdays: [] } }
  await expect(previewSeries(alice, input)).rejects.toThrow()
  expect(await previewSeries(planner, input)).toEqual(days.map(day => ({ day, issues: [] })))
  const conflict = saved(await saveAbsence(bob, { ...span('08:00', '10:00', days[1]), reason: 'زمان غیرآزاد' }))
  const first = { day: days[0], personId: alice.id }
  await expect(saveSeries(alice, input, [first])).rejects.toThrow()
  await expect(saveSeries(planner, input, [first, first])).rejects.toThrow()
  await expect(saveSeries(planner, input, [{ ...first, day: '2090-08-21' }])).rejects.toThrow()
  await expect(saveSeries(planner, input, [{ ...first, personId: keeper.id }])).rejects.toThrow()
  expect(await saveSeries(planner, input, [first, { day: days[1], personId: bob.id }])).toEqual({ kind: 'conflict',
    preview: [{ day: days[0], issues: [] }, { day: days[1], issues: [{ personId: bob.id, kind: 'absence' }] }, { day: days[2], issues: [] }] })
  expect((await shiftBoard(alice, days[0], 'day')).shifts).toHaveLength(0)
  const result = await saveSeries(planner, input, [
    { day: days[2], personId: bob.id }, { day: days[1], personId: alice.id }, { ...first, personId: bob.id }, first,
  ])
  expect(result.kind).toBe('saved')
  if (result.kind !== 'saved') throw Error('Shift batch did not save')
  expect(result.saved).toHaveLength(4)
  expect(result.first).toBe(days[0])
  expect((await shiftBoard(alice, days[1], 'day')).shifts[0].segments).toEqual([span('09:00', '12:00', days[1])])
  expect((await shiftBoard(alice, days[2], 'day')).shifts).toHaveLength(0)
  expect((await shiftBoard(bob, days[2], 'day')).shifts[0].segments).toEqual([span('09:00', '12:00', days[2])])
  expect((await shiftBoard(bob, days[1], 'day')).shifts).toHaveLength(0)
  await undoTeamShifts(planner, result.saved)
  expect((await shiftBoard(alice, days[1], 'day')).shifts).toHaveLength(0)
  expect((await shiftBoard(bob, days[2], 'day')).shifts).toHaveLength(0)

  const split = saved(await saveShift(planner, { personId: bob.id, segments: [
    span('06:00', '07:00', days[1]), span('11:00', '12:00', days[1]),
  ] }))
  expect((await absenceRequests(planner, 'conflicts', 1, false)).rows.some(row => row.item.id === conflict.id)).toBe(false)
  saved(await saveAbsence(bob, { ...span('06:30', '08:00', days[1]), existing: conflict, reason: 'بازه تازه' }))
  expect((await absenceRequests(planner, 'conflicts', 1, true)).rows.some(row => row.item.id === conflict.id)).toBe(false)
  expect((await absenceRequests(alice, 'conflicts', 1, false)).rows.every(row => row.item.personId === alice.id)).toBe(true)
  expect((await absenceRequests(planner, 'conflicts', 1, false)).rows.find(row => row.item.id === conflict.id)?.shifts)
    .toMatchObject([{ id: split.id }])
})

it('reschedules repeat occurrences atomically, preserving overnight parts and personal exceptions', async () => {
  const dates = ['2091-02-08', '2091-02-10', '2091-02-12']
  const parts = (day: string) => [span('18:00', '20:00', day),
    { start: day + 'T22:00', end: moveDay(day, 1) + 'T02:00' }]
  const result = await saveSeries(planner, { people: [alice.id, bob.id], segments: parts(dates[0]),
    recurrence: { unit: 'day', interval: 2, until: dates[2], weekdays: [] } },
    dates.flatMap(day => [alice.id, bob.id].map(personId => ({ day, personId }))))
  if (result.kind !== 'saved') throw Error('Shift batch did not save')
  const anchor = (await shiftBoard(alice, dates[0], 'day')).shifts[0]
  const exception = (await shiftBoard(alice, dates[1], 'day')).shifts[0]
  const exceptionDay = moveDay(dates[1], 1)
  expect(anchor.series).toEqual({ override: false })
  expect(await saveShift(planner, { personId: alice.id, existing: exception,
    segments: [span('15:00', '16:00', exceptionDay)] })).toMatchObject({ ok: true })
  const cmd: SeriesCommand = { source: anchor, scope: 'team', change: { operation: 'move', start: '19:30' } }
  const movedException = (await shiftBoard(alice, exceptionDay, 'day')).shifts.find(row => row.id === exception.id)!
  const afterException = await previewSeriesChange(planner, { ...cmd, source: movedException })
  expect(afterException.rows.map(row => row.current[0].start.slice(0, 10))).toEqual([dates[2], dates[2]])
  await expect(previewSeriesChange(alice, cmd)).rejects.toThrow()
  const unchanged = await previewSeriesChange(planner, { ...cmd, change: { operation: 'move', start: '18:00' } })
  expect(unchanged).toMatchObject({ rows: [], overrides: 1 })
  const own = await previewSeriesChange(planner, { ...cmd, scope: 'person' })
  expect(own.rows).toHaveLength(2)
  expect(own.rows.every(row => row.ref.personId === alice.id)).toBe(true)
  const review = await previewSeriesChange(planner, cmd)
  expect(review).toMatchObject({ overrides: 1, started: 0 })
  expect(review.rows).toHaveLength(5)
  expect(review.rows[0].next).toEqual([
    span('19:30', '21:30', dates[0]), { start: dates[0] + 'T23:30', end: moveDay(dates[0], 1) + 'T03:30' },
  ])

  const expected = review.rows.map(row => row.ref)
  const conflict = saved(await saveAbsence(bob, { ...span('21:05', '21:15', dates[2]), reason: 'قرار تازه' }))
  const changed = await applySeriesChange(planner, cmd, expected)
  expect(changed).toMatchObject({ kind: 'changed', preview: { rows: expect.arrayContaining([
    expect.objectContaining({ ref: expect.objectContaining({ personId: bob.id }), issue: 'absence' }),
  ]) } })
  expect((await shiftBoard(alice, dates[0], 'day')).shifts[0].segments).toEqual(parts(dates[0]))
  as(bob)
  expect(await deleteAbsenceAction(conflict)).toMatchObject({ ok: true })

  const claims = await Promise.allSettled([applySeriesChange(planner, cmd, expected), applySeriesChange(keeper, cmd, expected)])
  const winners = claims.flatMap((claim, index) => claim.status === 'fulfilled' && claim.value.kind === 'saved'
    ? [{ result: claim.value, staff: index === 0 ? planner : keeper }] : [])
  expect(winners).toHaveLength(1)
  const winner = winners[0]
  expect(winner.result.count).toBe(5)
  expect((await shiftBoard(alice, exceptionDay, 'day')).shifts.find(row => row.id === exception.id)).toMatchObject({ series: { override: true },
    segments: [span('15:00', '16:00', exceptionDay)] })
  await expect(undoSeriesChange(winner.staff.id === keeper.id ? planner : keeper, winner.result.undo)).rejects.toThrow()
  await expect(undoSeriesChange(winner.staff, winner.result.undo)).resolves.toBe(5)
  await expect(undoSeriesChange(winner.staff, winner.result.undo)).rejects.toThrow()
  expect((await shiftBoard(bob, dates[2], 'day')).shifts[0].segments).toEqual(parts(dates[2]))
}, 20_000)

it('checks selected overnight moves against occurrences left in place and restores only selected rows', async () => {
  const employee = await member('همکار نوبت تکراری شب')
  const first = '2091-03-08', second = moveDay(first, 1)
  const overnight = (date: string) => [{ start: date + 'T23:00', end: moveDay(date, 1) + 'T03:00' }]
  const series = await saveSeries(planner, { people: [employee.id], segments: overnight(first),
    recurrence: { unit: 'day', interval: 1, until: second, weekdays: [] } },
    [first, second].map(day => ({ day, personId: employee.id })))
  if (series.kind !== 'saved') throw Error('Expected overnight series')
  const [earlier, later] = series.saved
  const command: SeriesCommand = { source: earlier, scope: 'person', change: { operation: 'move', start: '01:00' } }
  const full = await previewSeriesChange(planner, command)
  expect(full.rows.map(row => row.next)).toEqual([[span('01:00', '05:00', first)], [span('01:00', '05:00', second)]])
  expect(full.rows.every(row => !row.issue)).toBe(true)
  const selected = await previewSeriesChange(planner, command, [later.id])
  expect(selected.rows[0].issue).toBeUndefined()
  expect(selected.rows[1]).toMatchObject({ ref: later, issue: 'shift', blockedBy: overnight(first) })
  expect(await applySeriesChange(planner, command, [later], 'selected')).toMatchObject({ kind: 'changed', preview: selected })
  expect((await shiftBoard(employee, first, 'day')).shifts).toMatchObject([{ ...earlier, segments: overnight(first) }])

  const initiallyClear = await previewSeriesChange(planner, command, [earlier.id])
  expect(initiallyClear.rows[0].issue).toBeUndefined()
  const appointment = saved(await saveShift(planner, { personId: employee.id, segments: [span('04:00', '04:30', first)] }))
  expect(await applySeriesChange(planner, command, [earlier], 'selected')).toMatchObject({
    kind: 'changed', preview: { rows: [{ issue: 'shift', blockedBy: [span('04:00', '04:30', first)] }, { current: overnight(second) }] },
  })
  expect((await shiftBoard(employee, second, 'day')).shifts.find(row => row.id === later.id)).toMatchObject({ ...later, segments: overnight(second) })
  saved(await deleteShift(planner, appointment))

  const atBoundary: SeriesCommand = { ...command, change: { operation: 'move', start: '03:00' } }
  const boundary = await previewSeriesChange(planner, atBoundary, [later.id])
  expect(boundary.rows[1].issue).toBeUndefined()
  expect(await applySeriesChange(planner, atBoundary, [{ ...later, personId: alice.id }], 'selected')).toMatchObject({ kind: 'changed' })
  const moved = await applySeriesChange(planner, atBoundary, [later], 'selected')
  if (moved.kind !== 'saved') throw Error('Expected the selected move')
  expect(moved.count).toBe(1)
  expect((await shiftBoard(employee, second, 'day')).shifts).toMatchObject([
    { ...earlier, segments: overnight(first) }, { id: later.id, revision: 2, segments: [span('03:00', '07:00', second)] },
  ])
  expect(await undoSeriesChange(planner, moved.undo)).toBe(1)
  const restored = (await shiftBoard(employee, second, 'day')).shifts.find(row => row.id === later.id)!
  expect(restored).toMatchObject({ revision: 3, segments: overnight(second) })

  const stop: SeriesCommand = { ...command, change: { operation: 'stop' } }
  const cancelled = await applySeriesChange(planner, stop, [{ ...restored, personId: employee.id }], 'selected')
  if (cancelled.kind !== 'saved') throw Error('Expected the selected cancellation')
  expect(cancelled.count).toBe(1)
  expect((await shiftBoard(employee, second, 'day')).shifts).toMatchObject([{ ...earlier, segments: overnight(first) }])
  expect(await undoSeriesChange(planner, cancelled.undo)).toBe(1)
  expect((await shiftBoard(employee, second, 'day')).shifts).toMatchObject([{ id: earlier.id }, { id: later.id }])
}, 20_000)

it('cancels future repeats without altering past work and restores them only when they are still clear', async () => {
  const today = tehranMinute(new Date()).slice(0, 10)
  const yesterday = moveDay(today, -1)
  const tomorrow = moveDay(today, 1)
  const role = 'آزمون لغو شیفت تکراری'
  await db.update({ collection: 'users', id: alice.id, data: { title: role } })
  await changeNeed(keeper, { role, from: '00:00', until: '02:00', weekdays: 127, count: 1 })
  const result = await saveSeries(planner, { people: [alice.id], segments: [span('00:00', '02:00', yesterday)],
    recurrence: { unit: 'day', interval: 1, until: tomorrow, weekdays: [] } },
    [yesterday, today, tomorrow].map(day => ({ day, personId: alice.id })))
  if (result.kind !== 'saved') throw Error('Shift batch did not save')
  const [past, current, next] = result.saved
  const cmd: SeriesCommand = { source: past, scope: 'team', change: { operation: 'stop' } }
  const review = await previewSeriesChange(planner, cmd)
  expect(review).toMatchObject({ rows: [{ ref: next, next: null }], started: 2, overrides: 0 })
  const initialPlan = coveragePlan(await shiftBoard(planner, tomorrow, 'day'), today + 'T00:00')
  expect(initialPlan.proposals.filter(row => row.role === role)).toEqual([])

  const cancelled = await applySeriesChange(planner, cmd, review.rows.map(row => row.ref))
  if (cancelled.kind !== 'saved') throw Error('Shift batch did not cancel')
  expect(cancelled.count).toBe(1)
  expect((await shiftBoard(alice, yesterday, 'day')).shifts.map(row => row.id)).toContain(past.id)
  expect((await shiftBoard(alice, today, 'day')).shifts.map(row => row.id)).toContain(current.id)
  const board = await shiftBoard(planner, tomorrow, 'day')
  expect(board.shifts.map(row => row.id)).not.toContain(next.id)
  expect(board.minutes.find(row => row.personId === alice.id)?.minutes).toBe(0)
  expect(coveragePlan(board, today + 'T00:00').proposals).toContainEqual({ ...span('00:00', '02:00', tomorrow), personId: alice.id, role })

  const conflict = saved(await saveAbsence(alice, { ...span('01:00', '01:15', tomorrow), reason: 'برنامه تازه' }))
  expect((await absenceRequests(planner, 'conflicts', 1, false)).rows.some(row => row.item.id === conflict.id)).toBe(false)
  await expect(undoSeriesChange(planner, cancelled.undo)).rejects.toThrow('بازگردانی با شیفت، عدم حضور')
  expect((await shiftBoard(alice, tomorrow, 'day')).shifts).toHaveLength(0)
  as(alice)
  expect(await deleteAbsenceAction(conflict)).toMatchObject({ ok: true })
  await expect(undoSeriesChange(planner, cancelled.undo)).resolves.toBe(1)
  await expect(undoSeriesChange(planner, cancelled.undo)).rejects.toThrow()

  const restored = (await shiftBoard(alice, tomorrow, 'day')).shifts[0]
  expect(restored).toMatchObject({ id: next.id, series: { override: false } })
  const deleted = await deleteShift(planner, restored)
  if (!deleted.ok || !deleted.restore) throw Error('Expected to be able to restore an individual occurrence')
  expect((await shiftBoard(alice, tomorrow, 'day')).shifts).toHaveLength(0)
  expect(await restoreShift(planner, deleted.restore)).toMatchObject({ ok: true, id: next.id })
  expect((await shiftBoard(alice, tomorrow, 'day')).shifts[0].series).toEqual({ override: false })
}, 20_000)

it('rolls the series migration back without resurrecting cancellations or removing active shifts', async () => {
  const day = '2092-07-03'
  const dates = [day, moveDay(day, 1)]
  const result = await saveSeries(planner, { people: [alice.id], segments: [span('08:00', '09:00', day)],
    recurrence: { unit: 'day', interval: 1, until: dates[1], weekdays: [] } },
    dates.map(day => ({ day, personId: alice.id })))
  if (result.kind !== 'saved') throw Error('Shift batch did not save')
  const [cancelled, active] = result.saved
  expect(await deleteShift(planner, cancelled)).toMatchObject({ ok: true })
  const args = { db: db.db.drizzle, payload: db, req: await createLocalReq({}, db) }
  await downSeries(args)
  try {
    const saved = await db.db.drizzle.execute(sql`SELECT id FROM staff_shifts WHERE id IN (${cancelled.id}, ${active.id})`)
    expect(saved.rows).toEqual([{ id: active.id }])
  } finally {
    await upSeries(args)
  }
  expect((await shiftBoard(alice, dates[1], 'day')).shifts[0]).toMatchObject({ id: active.id, revision: 1 })
})

it('keeps local absence permissions compatible with an already initialized Payload after a hot reload', async () => {
  // Payload keeps its original collection callbacks while Next can reload the actions.
  const before = await import('@/modules/shifts/access')
  vi.resetModules()
  const reloaded = await import('@/modules/shifts/access')
  expect(reloaded.createAbsence).not.toBe(before.createAbsence)
  expect(reloaded.absenceRemainder).toBe(before.absenceRemainder)
  expect(reloaded.absenceSeriesMutation).toBe(before.absenceSeriesMutation)
  expect(reloaded.readStoppedAbsences).toBe(before.readStoppedAbsences)
})
