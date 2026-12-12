import { readFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { Pool } from 'pg'
import { drizzle } from '@payloadcms/db-postgres/drizzle/node-postgres'
import { createLocalReq } from 'payload'
import { beforeAll, afterAll, afterEach, expect, it, vi } from 'vitest'
import { getPayloadClient } from '@/lib/payload'
import { setSnapshot } from '@/modules/engine/state'
import { DEFAULT_MODES } from '@/modules/engine/sections'
import type { Staff } from '@/modules/counter/session'
import { actor } from '@/modules/counter/rooms/server'
import * as actions from '@/modules/counter/rooms/shifts/attendanceActions'
import { attendancePeople, clockDay, clockState, findAttendanceReceipt, monthlyReport, outstanding, planHistory } from '@/modules/shifts/attendance/read'
import type { EntryStatus } from '@/modules/shifts/attendance/contract'
import { review, setFence, setPlan, stamp } from '@/modules/shifts/attendance/write'
import { cashierCode } from '@/modules/shifts/attendance/cashierCode'
import { instant } from '@/modules/shifts/time'
import { up, down } from '@/migrations/20261205_000000_v41_staff_attendance'
import { requireShiftTestDatabase } from './environment'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('@/modules/counter/rooms/server', async original => ({
  ...await original<typeof import('@/modules/counter/rooms/server')>(), actor: vi.fn(),
}))
let db: Awaited<ReturnType<typeof getPayloadClient>>, manager: Staff, planner: Staff
const ref = (r: {id: number; revision: number; personId: number}) => ({ id:r.id, revision:r.revision, personId:r.personId })
const inside = { latitude: 0, longitude: 0, accuracy: 5 } // synthetic test coordinate
function at(utc: string) { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date(utc)) }
async function member(keys: Staff['keysHeld'] = []): Promise<Staff> {
  const row = await db.create({ collection: 'users', data: { name: 'عضو آزمایشی', email: randomUUID()+'@example.invalid', password: randomUUID(), keys } })
  return { ...row, keysHeld: keys }
}
function entry(person: Staff, status: EntryStatus, start: string, end: string | null = null) {
  return db.create({ collection: 'attendance-entries', data: {
    person: person.id, revision: 1, status, start, end, arrival: 'inside',
  } })
}
beforeAll(async () => {
  requireShiftTestDatabase()
  db = await getPayloadClient()
  manager = await member(['staff']); planner = await member(['shifts'])
})
afterEach(() => { vi.useRealTimers(); setSnapshot(DEFAULT_MODES) })
afterAll(async () => { await db?.destroy() })

it('applies and reverses only attendance on the complete tracked v40 snapshot', async () => {
  const prior = JSON.parse(readFileSync('src/migrations/20261203_141509_v40_staff_shifts.json', 'utf8'))
  await db.db.pool.query('CREATE DATABASE attendance_snapshot_test')
  const url = new URL(process.env.DATABASE_URL!)
  url.pathname = '/attendance_snapshot_test'
  const pool = new Pool({connectionString: url.href})
  try {
    const kit = db.db.requireDrizzleKit()
    await pool.query((await kit.generateMigration(db.db.defaultDrizzleSnapshot, prior)).join('\n'))
    const args = { db: drizzle(pool), payload: db, req: await createLocalReq({}, db) }
    const tables = async () => (await pool.query("SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename")).rows.map(r=>r.tablename)
    const sentinel = await pool.query('INSERT INTO staff_shifts ("start","end") VALUES ($1,$2) RETURNING id',
      ['2025-03-21T08:00','2025-03-21T12:00'])
    const savedShift = async () => (await pool.query('SELECT "start","end" FROM staff_shifts WHERE id=$1', [sentinel.rows[0].id])).rows
    const original = await savedShift()
    const before = await tables()
    expect(before).toContain('member_points')
    await up(args)
    expect(await tables()).toEqual([...before,'attendance_entries','attendance_plans','attendance_sites'].sort())
    await down(args)
    expect(await tables()).toEqual(before)
    expect(await savedShift()).toEqual(original)
    await up(args)
    expect(await savedShift()).toEqual(original)
  } finally { await pool.end() }
})

it('serializes each punch, ignores forged time/person, keeps only verdicts, returns personal data', async () => {
  const alice = await member()
  const site = await setFence(manager, { expected: null, fence: { latitude: 0, longitude: 0, radius: 80 } })
  expect(site.revision).toBe(1)
  at('2025-03-20T20:00:00Z')
  const input = { kind: 'in' as const, expected: null, code: cashierCode().code, position: inside, personId: planner.id, start: '2000-01-01' }
  const attempts = await Promise.allSettled([stamp(alice, input), stamp(alice, input)])
  expect(attempts.filter(r => r.status === 'fulfilled')).toHaveLength(1)
  const state = await clockState(alice)
  expect(state.open).toMatchObject({ personId: alice.id, start: '2025-03-20T20:00:00.000Z', arrival: 'inside' })
  expect(state.site).toBeNull()
  at('2025-03-20T21:00:00Z')
  vi.mocked(actor).mockResolvedValue(alice)
  const punch = { kind: 'out' as const, expected: state.expected, code: cashierCode().code, position: inside }
  const closed = await actions.stampAttendanceAction(punch)
  expect(closed).toMatchObject({ok: true, data: {status: 'approved', revision: 2}})
  await expect(stamp(alice, punch)).rejects.toThrow()
  await expect(stamp(alice, input)).rejects.toThrow()
  await expect(stamp(alice, {kind:'in', expected:(await clockState(alice)).expected, position:null})).rejects.toThrow()
  const next = await stamp(alice, {kind:'in', expected:(await clockState(alice)).expected, code:cashierCode().code, position:inside})
  at('2025-03-20T22:00:00Z')
  await stamp(alice, {kind:'out', expected: next, code:cashierCode().code, position:inside})
  const report = await monthlyReport(alice, {jy:1404, jm:1})
  expect(report.people).toHaveLength(1)
  expect(report.people[0]).toMatchObject({id:alice.id, workedMs:5400000, pendingCount:0})
  const previous = await monthlyReport(alice, {jy:1403,jm:12})
  expect(previous.people[0].workedMs).toBe(1800000)
  expect(JSON.stringify(report)).not.toMatch(/latitude|longitude|accuracy/)
  const stored = await db.db.pool.query('SELECT to_jsonb(e) AS row FROM attendance_entries e WHERE person_id=$1',[alice.id])
  expect(stored.rowCount).toBe(2)
  expect(JSON.stringify(stored.rows)).not.toMatch(/latitude|longitude|accuracy/)
  expect((await monthlyReport(planner, {jy:1404,jm:1})).people.map(p=>p.id)).toEqual([planner.id])
  await expect(monthlyReport(planner,{jy:1404,jm:1,personId:alice.id})).rejects.toThrow()
  expect((await outstanding(planner)).entries).toHaveLength(0)
  await expect(setFence(planner, {expected:site,fence:null})).rejects.toThrow()
})

it('supports multiple shifts, missed departures, approval, stale decisions, overlap, void and audit', async () => {
  const user = await member()
  const site = (await clockState(manager)).site
  await setFence(manager,{expected:site,fence:{latitude:0,longitude:0,radius:80}})
  at('2025-03-22T01:00:00Z')
  const first = await stamp(user,{kind:'in', expected:null, code:cashierCode().code, position:inside})
  expect(await clockState(user)).toMatchObject({canRestart:true,overdue:false})
  expect((await outstanding(user)).entries).toHaveLength(0)
  expect((await outstanding(user,1,'active')).entries.map(r=>r.id)).toEqual([first.id])
  expect((await outstanding(planner,1,'active')).entries.some(r=>r.id===first.id)).toBe(false)
  expect((await outstanding(manager,1,'active')).entries.some(r=>r.id===first.id)).toBe(true)
  at('2025-03-23T01:00:00Z')
  expect((await clockState(user)).overdue).toBe(true)
  expect((await outstanding(user)).entries.map(r=>r.id)).toEqual([first.id])
  const second = await stamp(user,{kind:'restart',expected:first,code:cashierCode().code, position:inside})
  expect((await outstanding(user)).entries.map(r=>r.status)).toEqual(['pending'])
  expect((await outstanding(user,1,'active')).entries.map(r=>r.id)).toEqual([second.id])
  const missed = (await outstanding(user)).entries[0]
  await expect(review(planner,{...ref(missed), decision:'approve', end:'2025-03-22T06:00:00.000Z', reason:'بررسی'})).rejects.toThrow()
  vi.mocked(actor).mockResolvedValue(manager)
  expect(await actions.reviewAttendanceAction({...ref(missed), decision:'approve', start: missed.start, end:'2025-03-22T06:00:00.000Z', reason:' '})).toMatchObject({ok:false})
  const approved = await review(manager,{...ref(missed), decision:'approve', end:'2025-03-22T06:00:00.000Z', reason:'خروج فراموش شده'})
  expect(approved.history[0]).toMatchObject({byId:manager.id, before:{status:'pending',end:null},after:{status:'approved'}})
  await expect(review(manager,{...ref(missed), decision:'void', reason:'نسخه قدیمی'})).rejects.toThrow()
  at('2025-03-23T02:00:00Z')
  await expect(stamp(user,{kind:'out',expected:second,code:cashierCode().code,position:{...inside,accuracy:120}})).rejects.toThrow()
  at('2025-03-23T18:00:00Z')
  const late = await stamp(user,{kind:'out',expected:second,code:cashierCode().code,position:inside})
  expect(late).toMatchObject({status:'pending',departure:'inside'})
  await expect(review(manager,{...ref(late), decision:'approve', start:'2025-03-22T05:00:00.000Z', reason:'تداخل'})).rejects.toThrow()
  const changed = await review(manager,{...ref(approved), end:'2025-03-22T04:00:00.000Z', decision:'approve', reason:'اصلاح ساعت'})
  expect(changed.history).toHaveLength(2)
  const table = await monthlyReport(manager,{jy:1404,jm:1,personId:user.id})
  expect(table.people[0]).toMatchObject({workedMs:3*3600000,pendingCount:1})
  await review(manager,{...ref(changed), decision:'void', reason:'ابطال نوبت'})
  expect((await monthlyReport(user,{jy:1404,jm:1})).people[0].workedMs).toBe(0)
})

it('requires the cashier code and an accurate inside reading for each punch', async () => {
  const user = await member()
  const previous = (await clockState(manager)).site
  const empty = await setFence(manager,{expected:previous, fence:null})
  const input = { kind:'in' as const, expected:null, position:inside, code:cashierCode().code }
  await expect(stamp(user,input)).rejects.toThrow(/محدوده/)
  await setFence(manager,{expected:empty,fence:{latitude:0,longitude:0,radius:50}})
  for (const position of [null, {...inside,longitude:1}, {...inside,accuracy:200}])
    await expect(stamp(user,{...input, position})).rejects.toThrow()
  await expect(stamp(user,{...input,code:''})).rejects.toThrow(/کد/)
  expect((await clockState(user)).open).toBeNull()
  const open = await stamp(user, input)
  await expect(stamp(user,{...input,kind:'out',expected:open,code:'invalid'})).rejects.toThrow(/کد/)
  expect((await clockState(user)).open?.id).toBe(open.id)
})

it('identifies an invalid cashier code without tagging a location error or recording a punch', async () => {
  const user = await member()
  const previous = (await clockState(manager)).site
  await setFence(manager, { expected: previous, fence: { latitude: 0, longitude: 0, radius: 50 } })
  at('2025-03-23T07:00:00Z')
  vi.mocked(actor).mockResolvedValue(user)
  const code = cashierCode().code
  const wrongCode = code === '000000' ? '000001' : '000000'
  const input = { kind: 'in' as const, expected: null, code, position: inside }

  expect(await actions.stampAttendanceAction({ ...input, code: wrongCode }))
    .toMatchObject({ ok: false, issue: 'cashier-code' })
  expect((await clockState(user)).expected).toBeNull()

  const poorLocation = await actions.stampAttendanceAction({ ...input, position: { ...inside, accuracy: 200 } })
  expect(poorLocation).toMatchObject({ ok: false, error: expect.stringContaining('دقت مکان') })
  expect(poorLocation).not.toHaveProperty('issue')
  expect((await clockState(user)).expected).toBeNull()

  const accepted = await actions.stampAttendanceAction(input)
  if (accepted.ok) await db.delete({ collection: 'attendance-entries', id: accepted.data.id })
  expect(accepted).toMatchObject({ ok: true, data: { status: 'open', personId: user.id, arrival: 'inside' } })
})

it('versions targets, rejects backdating, and retains historical and inactive members', async () => {
  const owner = await member()
  at('2025-03-21T05:00:00Z')
  const p = {personId:owner.id, effective:'2025-03-21', weekdays:[0,1], dailyMinutes:300, expected:null}
  await expect(setPlan(planner,p)).rejects.toThrow()
  vi.mocked(actor).mockResolvedValue(manager)
  expect(await actions.saveDutyPlanAction(p)).toMatchObject({ok:true,data:{revision:1}})
  await expect(setPlan(manager,p)).rejects.toThrow()
  at('2025-03-23T05:00:00Z')
  await expect(setPlan(manager,{...p,expected:(await planHistory(owner,owner.id))[0]})).rejects.toThrow()
  await setPlan(manager,{...p,effective:'2025-03-23',dailyMinutes:240})
  expect((await monthlyReport(owner,{jy:1404,jm:1})).people[0]).toMatchObject({targetMinutes:540,balanceMs:-540*60000})
  expect((await monthlyReport(owner,{jy:1404,jm:1,through:'2025-03-22'})).people[0].targetMinutes).toBe(300)
  await expect(planHistory(planner,owner.id)).rejects.toThrow()
  await expect(db.delete({collection:'users',id:owner.id})).rejects.toThrow(/سابقه/)
  await db.update({collection:'users',id:owner.id,data:{active:false}})
  expect((await monthlyReport(manager,{jy:1404,jm:1,personId:owner.id})).people[0].active).toBe(false)
  await expect(stamp(owner,{kind:'in',expected:null,position:null})).rejects.toThrow()
})

it('enforces engine modes, revoked manager keys, rotation and collection gates', async () => {
  const former = await member(['staff'])
  await db.update({collection:'users',id:former.id,data:{keys:['today']}})
  await expect(setFence(former,{expected:null,fence:null})).rejects.toThrow()
  vi.mocked(actor).mockResolvedValue(planner)
  for (const mode of ['readonly','maintenance','off'] as const) {
    setSnapshot({guest:{},counter:{shifts:mode}})
    expect(await actions.stampAttendanceAction({expected:null,kind:'in',position:null})).toMatchObject({ok:false})
    expect((await actions.readClockAction()).ok).toBe(mode === 'readonly')
  }
  setSnapshot(DEFAULT_MODES)
  for (const collection of ['attendance-entries','attendance-sites','attendance-plans'] as const) {
    await expect(db.find({collection,user:manager,overrideAccess:false})).rejects.toThrow()
  }
  await db.update({collection:'users',id:former.id,data:{mustChangePassword:true}})
  await expect(clockState(former)).rejects.toThrow()
})

it('drills into the same Tehran dates, selected member and record states as a report', async () => {
  const owner = await member()
  const other = await member()
  const scope = { personId: owner.id, from: '2025-03-21', through: '2025-03-23' }
  at('2025-03-24T00:30:00Z')
  // March 21 starts at 20:30 UTC on March 20; March 23 ends exactly three days later.
  await entry(owner, 'pending', '2025-03-20T18:00:00Z', '2025-03-20T20:30:00Z')
  await entry(owner, 'pending', '2025-03-20T18:00:00Z')
  const carryIn = await entry(owner, 'pending', '2025-03-20T20:00:00Z', '2025-03-20T20:45:00Z')
  const missed = await entry(owner, 'pending', '2025-03-20T20:30:00Z')
  const overdue = await entry(owner, 'open', '2025-03-23T08:29:59.999Z')
  const exactlySixteenHours = await entry(owner, 'open', '2025-03-23T08:30:00Z')
  const carryOut = await entry(owner, 'pending', '2025-03-23T20:25:00Z', '2025-03-23T21:00:00Z')
  const edgeArrival = await entry(owner, 'open', '2025-03-23T20:29:59.999Z')
  await entry(owner, 'open', '2025-03-23T20:30:00Z')
  await entry(owner, 'pending', '2025-03-23T20:30:00Z', '2025-03-23T21:00:00Z')
  await entry(owner, 'void', '2025-03-22T06:00:00Z', '2025-03-22T07:00:00Z')
  await entry(owner, 'approved', '2025-03-22T09:00:00Z', '2025-03-22T10:00:00Z')
  const unrelated = await entry(other, 'pending', '2025-03-22T08:00:00Z', '2025-03-22T09:00:00Z')
  const opened = (await monthlyReport(manager, { jy: 1404, jm: 1, through: scope.through, personId: owner.id })).people[0]
  expect(opened).toMatchObject({ pendingCount: 2, incompleteCount: 2, activeCount: 2 })

  const review = await outstanding(manager, 1, 'review', scope)
  expect(review.entries.map(row => row.id)).toEqual([carryIn.id, missed.id, overdue.id, carryOut.id])
  expect(review.total).toBe(opened.pendingCount + opened.incompleteCount)
  const active = await outstanding(manager, 1, 'active', scope)
  expect(active.entries.map(row => row.id)).toEqual([exactlySixteenHours.id, edgeArrival.id])
  expect(active.total).toBe(opened.activeCount)

  expect((await outstanding(owner, 1, 'review', scope)).entries).toEqual(review.entries)
  expect((await outstanding(owner, 1, 'active', scope)).entries).toEqual(active.entries)
  expect((await outstanding(manager)).entries.map(row => row.id)).toContain(unrelated.id)
  expect((await outstanding(owner)).entries.map(row => row.id)).not.toContain(unrelated.id)
  await expect(outstanding(owner, 1, 'review', { ...scope, personId: other.id })).rejects.toThrow('در دسترسی تو نیست')
  await expect(outstanding(planner, 1, 'review', scope)).rejects.toThrow('در دسترسی تو نیست')
  await expect(outstanding(manager, 1, 'review', { ...scope, from: '2025-02-29' })).rejects.toThrow('بازه رسیدگی')
  await expect(outstanding(manager, 1, 'review', { ...scope, through: '2025-03-20' })).rejects.toThrow('بازه رسیدگی')
  await expect(outstanding(manager, 1, 'review', { ...scope, personId: 0 })).rejects.toThrow('شناسه')
  await expect(outstanding(manager, 1, 'archived' as never, scope)).rejects.toThrow('نوع صف')
})

it('marks a carry-in missing checkout as provisional without adding it to the new monthly queue', async () => {
  const owner = await member()
  const boundary = await member()
  at('2025-03-24T08:00:00Z')
  await entry(owner, 'pending', '2025-03-20T18:30:00.000Z')
  // Exactly 24 hours before the new month. This interval stops at midnight.
  await entry(boundary, 'open', '2025-03-19T20:30:00.000Z')
  const month = { jy: 1404, jm: 1, through: '2025-03-22' }
  const { people: [report] } = await monthlyReport(manager, { ...month, personId: owner.id })
  expect(report).toMatchObject({ entries: [], workedMs: 0, incompleteCount: 0, pendingCount: 0, activeCount: 0,
    hasProvisionalDays: true,
    daily: [{ day: '2025-03-21', provisional: true }, { day: '2025-03-22', provisional: false }],
  })
  expect((await monthlyReport(manager, { ...month, personId: boundary.id })).people[0].hasProvisionalDays).toBe(false)
  const scope = { personId: owner.id, from: '2025-03-21', through: month.through }
  expect(await outstanding(manager, 1, 'review', scope)).toMatchObject({ entries: [], total: 0 })
})

it('shows own shift parts and punch times at the Tehran day boundary, independently of month attribution', async () => {
  const owner = await member(['staff'])
  const coworker = await member()
  const day = '2025-03-21'
  const midnight = day + 'T00:00'
  const carry = { start: '2025-03-20T22:00', end: day + 'T06:00' }
  const midday = { start: day + 'T09:00', end: day + 'T12:00' }
  const night = { start: day + 'T22:00', end: '2025-03-22T03:00' }
  const shift = (person: Staff, segments: { start: string; end: string }[], cancelled = false) =>
    db.create({ collection: 'staff-shifts', data: { person: person.id, revision: 1, cancelled, segments,
      start: segments[0].start, end: segments[segments.length - 1].end } })
  await shift(owner, [{ start: '2025-03-20T17:00', end: midnight }])
  const main = await shift(owner, [carry, midday])
  const evening = await shift(owner, [night])
  await shift(owner, [{ start: day + 'T13:00', end: day + 'T14:00' }], true)
  await shift(coworker, [{ start: day + 'T15:00', end: day + 'T16:00' }])
  const stored = (time: string) => new Date(instant(time)).toISOString()
  const checkout = await entry(owner, 'approved', stored('2025-03-20T22:00'), stored(midnight))
  const arrival = await entry(owner, 'open', stored(day + 'T09:01'))
  await entry(owner, 'open', stored('2025-03-22T00:00'))
  await entry(coworker, 'open', stored(day + 'T08:00'))

  const clock = await clockDay(owner, day)
  expect(clock.shifts).toEqual([{ ...carry, shiftId: main.id }, { ...midday, shiftId: main.id }, { ...night, shiftId: evening.id }])
  expect(clock.receipts.map(({ id }) => id)).toEqual([arrival.id, checkout.id])
  expect((await clockDay(owner, '2025-03-22')).shifts).toEqual([{ ...night, shiftId: evening.id }])
  at('2025-03-21T19:00:00Z')
  const report = await monthlyReport(owner, { jy: 1404, jm: 1, personId: owner.id })
  expect(report.people[0].daily[0].shifts.map(({ start, end }) => ({ start, end }))).toEqual([midday, night])
})

it('looks past midnight for the next own part, including the later part of a split shift', async () => {
  const owner = await member(['staff'])
  const coworker = await member()
  const today = '2025-03-21'
  const tomorrow = '2025-03-22'
  const overnight = { start: today + 'T22:00', end: tomorrow + 'T02:00' }
  const laterPart = { start: tomorrow + 'T03:00', end: tomorrow + 'T04:00' }
  const shift = (person: Staff, segments: { start: string; end: string }[], cancelled = false) =>
    db.create({ collection: 'staff-shifts', data: { person: person.id, revision: 1, cancelled, segments,
      start: segments[0].start, end: segments.at(-1)!.end } })
  const split = await shift(owner, [overnight, laterPart])
  await shift(owner, [{ start: tomorrow + 'T05:00', end: tomorrow + 'T06:00' }])
  await shift(owner, [{ start: tomorrow + 'T00:30', end: tomorrow + 'T01:00' }], true)
  await shift(coworker, [{ start: tomorrow + 'T01:00', end: tomorrow + 'T02:00' }])
  const clock = await clockDay(owner, today)
  expect(clock.shifts).toEqual([{ ...overnight, shiftId: split.id }])
  expect(clock.afterToday).toEqual({ ...laterPart, shiftId: split.id })
  expect((await clockDay(owner, tomorrow)).afterToday).toBeNull()

  const far = { start: '2025-07-19T11:45', end: '2025-07-19T14:00' }
  const distantShift = await shift(owner, [far])
  expect((await clockDay(owner, tomorrow)).afterToday).toEqual({ ...far, shiftId: distantShift.id })
})

it('points to the newest own pending receipt from before today and follows manager review', async () => {
  const owner = await member(['staff'])
  const other = await member()
  const day = '2025-03-21'
  const stored = (time: string) => new Date(instant(time)).toISOString()
  at(stored(day + 'T12:00'))

  const missing = await entry(owner, 'pending', stored('2025-03-20T09:00'))
  const olderStart = stored('2025-03-18T20:00')
  await entry(owner, 'pending', olderStart, stored('2025-03-18T21:00'))
  const olderNewestId = await entry(owner, 'pending', olderStart, stored('2025-03-18T22:00'))
  const midnight = await entry(owner, 'pending', stored('2025-03-20T22:00'), stored(day + 'T00:00'))
  const today = await entry(owner, 'pending', stored(day + 'T08:00'))
  await entry(other, 'pending', stored('2025-03-20T23:00'))

  const clock = await clockDay(owner, day)
  expect(clock.priorPending).toMatchObject({ id: missing.id })
  expect(clock.receipts.map(({ id }) => id)).toEqual([today.id, midnight.id])

  const approved = await review(manager, {
    id: missing.id, revision: missing.revision, personId: owner.id, decision: 'approve',
    end: stored('2025-03-20T11:15'), reason: 'خروج فراموش شده',
  })
  expect(approved).toMatchObject({ status: 'approved', history: [{ byId: manager.id }] })
  const afterReview = await clockDay(owner, day)
  expect(afterReview.priorPending).toMatchObject({ id: olderNewestId.id })
  expect(afterReview.receipts.map(({ id }) => id)).toEqual([today.id, midnight.id])
})

it('looks up the exact receipt only for its owner and returns dates corrected by a manager', async () => {
  const owner = await member()
  const other = await member()
  const stored = (time: string) => new Date(instant(time)).toISOString()
  at(stored('2025-03-24T12:00'))

  const start = stored('2025-03-20T18:00'), end = stored('2025-03-20T20:00')
  const original = await entry(owner, 'pending', start, end)
  await entry(owner, 'approved', end, stored('2025-03-20T21:00'))
  const otherReceipt = await entry(other, 'approved', start, end)
  const pointer = { id: original.id, personId: owner.id, start, end }
  expect(await findAttendanceReceipt(owner, owner.id, original.id)).toEqual(pointer)
  expect(await findAttendanceReceipt(manager, owner.id, original.id)).toEqual(pointer)
  expect(await findAttendanceReceipt(owner, other.id, otherReceipt.id)).toBeNull()
  expect(await findAttendanceReceipt(owner, owner.id, otherReceipt.id)).toBeNull()
  expect(await findAttendanceReceipt(manager, other.id, original.id)).toBeNull()
  expect(await findAttendanceReceipt(manager, owner.id, 2_147_483_647)).toBeNull()

  const corrected = { start: stored('2025-03-21T22:00'), end: stored('2025-03-22T01:00') }
  await review(manager, {
    id: original.id, revision: original.revision, personId: owner.id, decision: 'approve',
    ...corrected, reason: 'اصلاح روز و ساعت ثبت',
  })
  expect(await findAttendanceReceipt(owner, owner.id, original.id)).toEqual({ ...pointer, ...corrected })
  expect(await findAttendanceReceipt(manager, owner.id, original.id)).toEqual({ ...pointer, ...corrected })
})

it('uses shifts after the report cutoff to disambiguate a receipt without changing reported work', async () => {
  at('2025-03-24T08:00:00Z')
  const owner = await member()
  const first = { start: '2025-03-21T23:00', end: '2025-03-22T23:00' }
  const following = { start: '2025-03-23T00:30', end: '2025-03-23T04:00' }
  for (const span of [first, following]) {
    await db.create({ collection: 'staff-shifts',
      data: { person: owner.id, revision: 1, cancelled: false, ...span, segments: [span] } })
  }
  // 22:55 through 03:00 Tehran. Just five minutes overlap the visible shift.
  await entry(owner, 'approved', '2025-03-22T19:25:00.000Z', '2025-03-22T23:30:00.000Z')
  const { people: [report] } = await monthlyReport(manager, {
    jy: 1404, jm: 1, personId: owner.id, through: '2025-03-21',
  })
  expect(report).toMatchObject({
    workedMs: 0,
    entries: [],
    deviations: { earlyIn: 0, lateIn: 0, earlyOut: 0, lateOut: 0, withoutRecord: 0, ambiguousSegments: 1 },
    daily: [{ day: '2025-03-21', shifts: [{ ...first, coveredMs: 5 * 60_000, arrivalAmbiguous: true,
      arrivalMs: null, departureMs: null, attended: true }] }],
  })
})

it('pages the filtered queue and keeps former coworkers available for historical review', async () => {
  const owner = await member()
  const other = await member()
  const date = '2025-03-27'
  const scope = { personId: owner.id, from: date, through: date }
  at('2025-03-29T00:00:00Z')
  const first = Date.parse(date + 'T08:00:00Z')
  const minute = (offset: number) => new Date(first + offset * 60_000).toISOString()
  const records = await Promise.all(Array.from({ length: 52 }, (_, index) =>
    entry(owner, 'pending', minute(index), minute(index + 1))))
  await entry(other, 'pending', minute(0), minute(1))
  await entry(owner, 'pending', '2025-03-26T08:00:00Z', '2025-03-26T08:30:00Z')
  const before = await outstanding(manager, 1, 'review', scope)
  expect(before).toMatchObject({ total: 52, nextPage: 2, lastPage: 2 })
  expect(before.entries.map(row => row.id)).toEqual(records.slice(0, 50).map(row => row.id))
  const second = await outstanding(manager, 2, 'review', scope)
  expect(second).toMatchObject({ total: 52, nextPage: null, lastPage: 2 })
  expect(second.entries.map(row => row.id)).toEqual(records.slice(50).map(row => row.id))
  for (const row of second.entries)
    await review(manager, { ...ref(row), decision: 'void', reason: 'رسید تکراری' })
  expect(await outstanding(manager, 2, 'review', scope)).toMatchObject({
    entries: [], total: 50, nextPage: null, lastPage: 1,
  })

  await db.update({ collection: 'users', id: owner.id, data: { active: false } })
  expect(await attendancePeople(manager)).toContainEqual({ id: owner.id, name: owner.name, active: false })
  expect(await attendancePeople(other)).toEqual([{ id: other.id, name: other.name, active: true }])
  expect((await outstanding(manager, 1, 'review', scope)).total).toBe(50)
  expect((await outstanding(manager, 1, 'active', scope)).lastPage).toBe(1)
}, 20_000)
