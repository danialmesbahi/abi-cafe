import { randomUUID } from 'node:crypto'
import { sql } from '@payloadcms/db-postgres'
import { createLocalReq } from 'payload'
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest'
import { getPayloadClient } from '@/lib/payload'
import { taskDeadlineState } from '@/modules/team/deadline'
import { markStaffNote } from '@/modules/team/mark'
import { getStaffTaskScore, getTasksBoard, notesForMe } from '@/modules/team/notes'
import { createNoteAction, deleteNoteAction, seenNotesAction, setNoteActiveAction, updateNoteAction, type NoteInput } from '@/modules/counter/rooms/tasks/actions'
import { createPeerNoteAction, setPeerNoteActiveAction } from '@/modules/counter/rooms/tasks/peerActions'
import { peerNoteDesk } from '@/modules/team/peerNotes'
import { actor } from '@/modules/counter/rooms/server'
import type { Staff } from '@/modules/counter/session'
import { up, down } from '@/migrations/20261202_123000_v39_competitive_tasks'
import { up as upDeadline, down as downDeadline } from '@/migrations/20261208_001000_v43_task_deadlines'
import { requireTestCluster } from './environment'

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('@/modules/counter/rooms/server', async (importOriginal) => ({
  ...await importOriginal<typeof import('@/modules/counter/rooms/server')>(), actor: vi.fn(),
}))

let db: Awaited<ReturnType<typeof getPayloadClient>>
let manager: Staff, first: Staff, second: Staff, outside: Staff

async function staff(name: string, keys: Staff['keysHeld'] = []): Promise<Staff> {
  const user = await db.create({
    collection: 'users', data: { name, email: randomUUID() + '@example.invalid', password: randomUUID(), keys },
  })
  return { ...user, keysHeld: keys }
}

beforeAll(async () => { requireTestCluster(); db = await getPayloadClient() })
beforeEach(async () => {
  const [m, a, b, c] = await Promise.all([
    staff('مدیر آزمون', ['tasks', 'staff']), staff('باران'), staff('پریا'), staff('دریا'),
  ])
  manager = m
  first = a
  second = b
  outside = c
  vi.mocked(actor).mockResolvedValue(manager)
})
afterEach(() => vi.useRealTimers())
afterAll(async () => { await db?.destroy() })

async function create(overrides: Partial<NoteInput> = {}) {
  const result = await createNoteAction({
    kind: 'task', text: 'کار آزمون', detail: '', everyone: false,
    people: [first.id, second.id], daily: false, ...overrides,
  })
  if (!result.ok) throw new Error(result.error)
  return result.id
}

it('credits exactly one simultaneous claimant and closes the race to the other person', async () => {
  const id = await create({ mode: 'race', points: 17 })
  expect((await notesForMe(outside)).some(n => n.id === id)).toBe(false)
  await expect(markStaffNote(outside, id, true)).rejects.toThrow()
  await expect(getTasksBoard(outside)).rejects.toThrow()
  await Promise.all([markStaffNote(first, id), markStaffNote(second, id)])
  const claims = await Promise.allSettled([first, second].map(p => markStaffNote(p, id, true)))
  expect(claims.filter(r => r.status === 'fulfilled')).toHaveLength(1)
  const [winner, loser] = claims[0]!.status === 'fulfilled' ? [first, second] : [second, first]
  await Promise.all([markStaffNote(winner, id, true), markStaffNote(winner, id, true)])
  await expect(markStaffNote(loser, id, true)).rejects.toThrow()
  await expect(markStaffNote(winner, id, false)).rejects.toThrow()
  const report = await getTasksBoard(manager)
  expect(report.marks.filter(m => m.note === id && m.doneAt).map(m => m.person)).toEqual([winner.id])
  expect(report.monthlyRanking).toContainEqual({ personId: winner.id, points: 17, completed: 1 })
  expect(report.monthlyRanking).toContainEqual({ personId: loser.id, points: 0, completed: 0 })
  expect((await notesForMe(loser)).find(n => n.id === id)).toMatchObject({ winnerId: winner.id, winnerName: winner.name, doneAt: null })
  expect(await getStaffTaskScore(winner)).toMatchObject({ totalPoints: 17, monthPoints: 17, monthCompleted: 1, recent: [{ points: 17, mode: 'race' }] })
  expect(await getStaffTaskScore(loser)).toEqual({ totalPoints: 0, monthPoints: 0, monthCompleted: 0, recent: [] })
})

it('credits individual recipients independently and counts a zero-point task but no note', async () => {
  const id = await create()
  await Promise.all([markStaffNote(first, id, true), markStaffNote(first, id, true), markStaffNote(second, id, true)])
  expect(await getStaffTaskScore(first)).toMatchObject({ totalPoints: 1, monthPoints: 1, monthCompleted: 1 })
  expect(await getStaffTaskScore(second)).toMatchObject({ totalPoints: 1, monthPoints: 1, monthCompleted: 1 })
  await markStaffNote(first, id, false)
  expect(await getStaffTaskScore(first)).toEqual({ totalPoints: 0, monthPoints: 0, monthCompleted: 0, recent: [] })
  await markStaffNote(first, id, true)
  const zero = await create({ points: 0 })
  const note = await create({ kind: 'note', points: 1000 })
  await markStaffNote(first, zero, true)
  await markStaffNote(first, note, true)
  expect((await notesForMe(first)).find(n => n.id === note)?.points).toBe(0)
  expect(await getStaffTaskScore(first)).toMatchObject({ totalPoints: 1, monthPoints: 1, monthCompleted: 2 })
  const max = await create({ points: 1000 })
  await markStaffNote(first, max, true)
  expect(await setNoteActiveAction(max, false)).toMatchObject({ ok: true })
  expect((await getStaffTaskScore(first)).totalPoints).toBe(1001)
  for (const points of [-1, 0.5, 1001]) {
    await expect(create({ points })).rejects.toThrow()
  }
})

it('opens a new daily race at Tehran midnight and ranks only this Persian month', async () => {
  const id = await create({ mode: 'race', points: 7, daily: true })
  // 30 Aban to 1 Azar 1405, while the UTC day and the Gregorian month stay the same.
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-21T20:29:59.999Z'))
  await markStaffNote(first, id, true)
  expect((await notesForMe(second)).find(n => n.id === id)?.winnerId).toBe(first.id)
  vi.setSystemTime(new Date('2026-11-21T20:30:00.000Z'))
  expect((await notesForMe(second)).find(n => n.id === id)?.winnerId).toBeNull()
  await expect(markStaffNote(second, id, true, '2026-11-21')).rejects.toThrow()
  await markStaffNote(second, id, true, '2026-11-22')
  expect(await getStaffTaskScore(first)).toMatchObject({ totalPoints: 7, monthPoints: 0, monthCompleted: 0 })
  expect(await getStaffTaskScore(second)).toMatchObject({ totalPoints: 7, monthPoints: 7, monthCompleted: 1 })
  const ranking = (await getTasksBoard(manager)).monthlyRanking!
  expect(ranking).toContainEqual({ personId: second.id, points: 7, completed: 1 })
  expect(ranking).toContainEqual({ personId: first.id, points: 0, completed: 0 })
  expect(ranking).toContainEqual({ personId: outside.id, points: 0, completed: 0 })
  expect(ranking.map(r => r.points)).toEqual(ranking.map(r => r.points).sort((a, b) => b - a))
})

it('keeps the original team roster and validates explicit recipients while preserving old dynamic sends', async () => {
  await db.update({ collection: 'users', id: first.id, data: { username: 'fixture-' + first.id } })
  const broadcast = await create({ everyone: true })
  const assigned = await create({ people: [first.id] })
  await db.db.drizzle.execute(sql`UPDATE staff_notes SET everyone = true WHERE id = ${assigned}`)
  const newHire = await staff('همکار تازه')
  const board = await getTasksBoard(manager)
  expect(board.people).toContainEqual(expect.objectContaining({ id: first.id, username: 'fixture-' + first.id }))
  const sent = board.notes.find((note) => note.id === broadcast)
  expect(sent).toMatchObject({ everyone: false, people: expect.arrayContaining([first.id, second.id, outside.id]) })
  expect(sent!.people).not.toContain(manager.id)
  expect(sent!.people).not.toContain(newHire.id)
  expect((await notesForMe(newHire)).map((note) => note.id)).toContain(assigned)
  expect((await notesForMe(newHire)).map((note) => note.id)).not.toContain(broadcast)
  await expect(create({ people: [first.id, manager.id] })).rejects.toThrow()
  await db.update({ collection: 'users', id: outside.id, data: { active: false } })
  await expect(create({ people: [outside.id] })).rejects.toThrow()
  const afterDeparture = await getTasksBoard(manager)
  expect(afterDeparture.people.find((person) => person.id === outside.id)).toBeUndefined()
  expect(afterDeparture.formerPeople).toContainEqual(expect.objectContaining({ id: outside.id, active: false }))
})

it('shows archived work and the selected daily occurrence using the Tehran day cutoff', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-21T20:25:00.000Z'))
  const daily = await create({ daily: true, mode: 'race', points: 5 })
  const once = await create({ points: 6 })
  await markStaffNote(first, daily, true, '2026-11-21')
  await markStaffNote(first, once, undefined, 'once')

  vi.setSystemTime(new Date('2026-11-21T20:35:00.000Z'))
  const newer = await create()
  await markStaffNote(second, daily, true, '2026-11-22')
  await markStaffNote(first, once, true, 'once')
  expect(await setNoteActiveAction(daily, false)).toMatchObject({ ok: true })

  const historic = await getTasksBoard(manager, '2026-11-21')
  expect(historic).toMatchObject({ day: '2026-11-21', today: '2026-11-22' })
  expect(historic.notes.find((note) => note.id === daily)).toMatchObject({ active: false, occurrence: '2026-11-21', winnerId: first.id })
  expect(historic.notes.some((note) => note.id === newer)).toBe(false)
  expect(historic.marks.find((mark) => mark.note === once)).toMatchObject({ person: first.id, day: 'once', seenAt: expect.any(String), doneAt: null })
  const current = await getTasksBoard(manager)
  expect(current.notes.find((note) => note.id === daily)).toMatchObject({ active: false, occurrence: '2026-11-22', winnerId: second.id })
  expect(current.marks.find((mark) => mark.note === once)?.doneAt).toEqual(expect.any(String))
  expect((await notesForMe(second)).some((note) => note.id === daily)).toBe(false)
  expect(await setNoteActiveAction(daily, true)).toMatchObject({ ok: true })
  expect((await notesForMe(second)).find((note) => note.id === daily)).toMatchObject({ active: true, winnerId: second.id })
  expect((await getTasksBoard(manager, '2026-11-31')).day).toBe('2026-11-22')
  expect((await getTasksBoard(manager, '2026-11-23')).day).toBe('2026-11-22')
})

it('retains a personal ledger with archived, zero and orphaned awards in completion order', async () => {
  const race = await create({ mode: 'race', text: 'قفسه', points: 7 })
  const zero = await create({ text: 'آماده‌سازی', points: 0 })
  const note = await create({ kind: 'note' })
  const other = await create({ people: [second.id], text: 'انجام همکار', points: 42 })
  const orphan = await create({ text: 'کار حذف‌شده', points: 5 })
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-21T20:00:00.000Z'))
  await markStaffNote(first, race, true)
  vi.setSystemTime(new Date('2026-11-21T20:01:00.000Z'))
  await markStaffNote(first, zero, true)
  vi.setSystemTime(new Date('2026-11-21T20:02:00.000Z'))
  await markStaffNote(first, orphan, true)
  await markStaffNote(first, note, true)
  await markStaffNote(second, other, true)
  const raceEdit: NoteInput = { kind: 'task', text: ' قفسه   بار ', detail: ' توضیح ', everyone: false, people: [first.id, second.id], daily: false, mode: 'race', points: 7 }
  expect(await updateNoteAction(race, raceEdit)).toMatchObject({ ok: true, note: { text: 'قفسه بار' } })
  expect((await getTasksBoard(manager)).notes.find((item) => item.id === race)).toMatchObject({
    text: 'قفسه بار', detail: 'توضیح', people: [first.id, second.id], points: 7, mode: 'race', winnerId: first.id,
  })
  expect(await setNoteActiveAction(race, false)).toMatchObject({ ok: true })
  expect(await updateNoteAction(race, { ...raceEdit, text: 'نباید ذخیره شود' })).toMatchObject({ ok: false })
  await db.delete({ collection: 'staff-notes', id: orphan })

  const score = await getStaffTaskScore(first)
  expect(score).toMatchObject({
    totalPoints: 12,
    monthCompleted: 3,
    recent: [
      { id: expect.any(Number), title: 'کار پیشین', points: 5, mode: 'individual', doneAt: '2026-11-21T20:02:00.000Z' },
      { id: expect.any(Number), title: 'آماده‌سازی', points: 0, mode: 'individual', doneAt: '2026-11-21T20:01:00.000Z' },
      { id: expect.any(Number), title: 'قفسه بار', points: 7, mode: 'race', doneAt: '2026-11-21T20:00:00.000Z' },
    ],
  })
  expect((await getStaffTaskScore(second)).recent).toMatchObject([{ title: 'انجام همکار', points: 42 }])
})

it('records the visible occurrences independently of archived, stale and unauthorized ones', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-21T20:35:00.000Z'))
  const archived = await create()
  const daily = await create({ daily: true })
  const once = await create()
  const others = await create({ people: [second.id] })
  expect(await setNoteActiveAction(archived, false)).toMatchObject({ ok: true })
  vi.mocked(actor).mockResolvedValue(first)
  expect(await seenNotesAction([
    { id: archived, occurrence: 'once' },
    { id: daily, occurrence: '2026-11-21' },
    { id: others, occurrence: 'once' },
    { id: once, occurrence: 'once' },
    { id: daily, occurrence: '2026-11-22' },
    { id: daily, occurrence: '2026-11-22' },
  ])).toEqual({ ok: true, seen: [once, daily] })
  const board = await getTasksBoard(manager)
  expect(board.marks.filter((mark) => [archived, others].includes(mark.note))).toHaveLength(0)
  expect(board.marks.filter((mark) => [once, daily].includes(mark.note))).toEqual(expect.arrayContaining([
    expect.objectContaining({ note: once, person: first.id, day: 'once', seenAt: expect.any(String) }),
    expect.objectContaining({ note: daily, person: first.id, day: '2026-11-22', seenAt: expect.any(String) }),
  ]))
  expect((await getTasksBoard(manager, '2026-11-21')).marks.some((mark) => mark.note === daily)).toBe(false)
})

it('caps recent awards without discarding the older points', async () => {
  const id = await create({ daily: true, points: 2, people: [first.id] })
  vi.useFakeTimers({ toFake: ['Date'] })
  for (let date = 1; date <= 13; date += 1) {
    vi.setSystemTime(new Date(Date.UTC(2026, 11, date, 8)))
    await markStaffNote(first, id, true)
  }
  const score = await getStaffTaskScore(first)
  expect(score.totalPoints).toBe(26)
  expect(score.recent).toHaveLength(12)
  expect(score.recent[0]?.doneAt).toBe('2026-12-13T08:00:00.000Z')
  expect(score.recent.at(-1)?.doneAt).toBe('2026-12-02T08:00:00.000Z')
})

it('validates deadline creation and keeps the original cutoff through edits, archive and restore', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-08T05:00:00.000Z'))
  const base: NoteInput = {
    kind: 'task', text: 'تحویل پیشخوان', detail: '', everyone: false,
    people: [first.id, second.id], daily: false,
  }
  const dueDay = '2026-12-08'
  expect(await createNoteAction({ ...base, dueDay, dueTime: '08:30' })).toMatchObject({ ok: false, error: 'مهلت باید در آینده باشد.' })
  expect(await createNoteAction({ ...base, dueTime: '08:31' })).toMatchObject({ ok: false })
  expect(await createNoteAction({ ...base, daily: true, dueDay, dueTime: '08:31' })).toMatchObject({ ok: false })
  expect(await createNoteAction({ ...base, kind: 'note', dueDay })).toMatchObject({ ok: false, error: 'یادداشت مهلت ندارد.' })
  await expect(db.create({
    collection: 'staff-notes', user: manager, overrideAccess: false,
    data: { kind: 'note', mode: 'individual', points: 0, text: 'یادداشت آزمون', repeat: 'once', people: [first.id], dueDay },
  })).rejects.toThrow('یادداشت مهلت ندارد.')

  const result = await createNoteAction({ ...base, dueDay, dueTime: '15:30', mode: 'race', points: 7 })
  expect(result).toMatchObject({ ok: true, deadlineAt: Date.parse('2026-12-08T12:00:00.000Z') })
  if (!result.ok) throw Error(result.error)
  const id = result.id
  await expect(db.update({ collection: 'staff-notes', id, data: { dueTime: '08:00' } })).rejects.toThrow('مهلت باید در آینده باشد.')
  expect(await updateNoteAction(id, { ...base, text: 'تحویل دفتر پیشخوان', dueDay, dueTime: '15:30', mode: 'race', points: 7 })).toMatchObject({ ok: true })
  expect((await notesForMe(first)).find((item) => item.id === id)).toMatchObject({ dueDay, dueTime: '15:30', deadlineAt: result.deadlineAt })
  expect((await notesForMe(outside)).some((item) => item.id === id)).toBe(false)
  expect(await setNoteActiveAction(id, false)).toMatchObject({ ok: true })
  expect(await setNoteActiveAction(id, true)).toMatchObject({ ok: true })

  vi.setSystemTime(new Date('2026-12-08T12:00:00.000Z'))
  const open = await getTasksBoard(manager)
  expect(taskDeadlineState(result.deadlineAt, open.asOf!)).toBe('overdue')
  await markStaffNote(first, id, true, 'once')
  await expect(markStaffNote(second, id, true, 'once')).rejects.toThrow()
  const race = (await notesForMe(second)).find((item) => item.id === id)
  expect(race).toMatchObject({ winnerId: first.id, winnerDoneAt: '2026-12-08T12:00:00.000Z', deadlineAt: result.deadlineAt })
  expect(taskDeadlineState(result.deadlineAt, open.asOf!, race?.winnerDoneAt)).toBe('late')
  expect(await getStaffTaskScore(first)).toMatchObject({ totalPoints: 7, recent: [{ points: 7, mode: 'race' }] })
})

it('skips the elapsed first daily deadline and projects old rounds at their Tehran day cutoff', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-08T05:15:00.000Z'))
  const daily = await create({ daily: true, dueTime: '08:30' })
  const closing = await create({ dueDay: '2026-12-08' })
  expect((await notesForMe(first)).find((item) => item.id === daily)).toMatchObject({ dueTime: '08:30', deadlineAt: null })

  vi.setSystemTime(new Date('2026-12-08T20:30:00.000Z'))
  const now = await getTasksBoard(manager)
  expect(now).toMatchObject({ day: '2026-12-09', asOf: Date.parse('2026-12-08T20:30:00.000Z') })
  expect(now.notes.find((item) => item.id === daily)).toMatchObject({ deadlineAt: Date.parse('2026-12-09T05:00:00.000Z') })
  const historic = await getTasksBoard(manager, '2026-12-08')
  expect(historic.notes.find((item) => item.id === daily)).toMatchObject({ deadlineAt: null })
  const cutoff = historic.notes.find((item) => item.id === closing)?.deadlineAt ?? null
  expect(cutoff).toBe(historic.asOf)
  expect(taskDeadlineState(cutoff, historic.asOf!)).toBe('overdue')
})

it('migrates deadlines without rewriting pre-existing jobs or awards', async () => {
  const schema = db.db.drizzle
  const args = { db: schema, payload: db, req: await createLocalReq({}, db) }
  const id = await create({ text: 'کار قدیمی', points: 3, people: [first.id] })
  await markStaffNote(first, id, true, 'once')
  await downDeadline(args)
  await upDeadline(args)
  expect((await getTasksBoard(manager)).notes.find((note) => note.id === id)).toMatchObject({
    text: 'کار قدیمی', mode: 'individual', points: 3, dueDay: null, dueTime: null, deadlineAt: null,
  })
  expect(await getStaffTaskScore(first)).toMatchObject({ totalPoints: 3 })
})

it('migrates an old task and duplicate marks without awarding retroactive points', async () => {
  const schema = db.db.drizzle
  const args = { db: schema, payload: db, req: await createLocalReq({}, db) }
  await down(args)
  const inserted = await schema.execute<{ id: number }>(sql`INSERT INTO staff_notes (text) VALUES ('قدیمی') RETURNING id`)
  const id = inserted.rows[0]!.id
  await schema.execute(sql`INSERT INTO staff_note_marks (note_id, person_id, day, seen_at, done_at, updated_at)
    VALUES (${id}, ${first.id}, 'once', '2026-11-01T01:00Z', null, '2026-11-01T01:00Z'),
           (${id}, ${first.id}, 'once', '2026-11-01T02:00Z', '2026-11-01T02:00Z', '2026-11-01T02:00Z')`)
  await up(args)
  const { rows } = await schema.execute(sql`SELECT mode, points::int, awarded_points::int,
    seen_at = '2026-11-01T01:00Z'::timestamptz AS retained_seen,
    done_at = '2026-11-01T02:00Z'::timestamptz AS retained_done
    FROM staff_notes JOIN staff_note_marks ON note_id = staff_notes.id WHERE note_id = ${id}`)
  expect(rows).toEqual([{ mode: 'individual', points: 0, awarded_points: 0, retained_seen: true, retained_done: true }])
})

it('edits every field of a sent task but its kind, and keeps earned points and completed rounds', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-08T05:00:00.000Z'))
  const base: NoteInput = { kind: 'task', text: 'جارو', detail: '', everyone: false, people: [first.id], daily: false, points: 3 }
  const id = await create(base)
  const edited = await updateNoteAction(id, {
    ...base, text: 'جارو و تی', detail: 'پیش از باز کردن', priority: 'urgent', points: 9, mode: 'race',
    people: [first.id, second.id], daily: true, dueTime: '10:00',
  })
  expect(edited).toMatchObject({ ok: true, note: { text: 'جارو و تی', priority: 'urgent', points: 9, mode: 'race', daily: true, dueDay: null, dueTime: '10:00' } })
  expect((await notesForMe(second)).some((item) => item.id === id)).toBe(true)
  expect(await updateNoteAction(id, { ...base, kind: 'note' })).toMatchObject({ ok: false, error: 'نوع کار پس از ارسال عوض نمی‌شود.' })
  expect(await updateNoteAction(id, { ...base, mode: 'race', people: [first.id], daily: true })).toMatchObject({ ok: false })
  await markStaffNote(second, id, true, '2026-12-08')
  // the round is done: the wording and points change, the mode and repeat do not
  expect(await updateNoteAction(id, { ...base, mode: 'race', people: [first.id, second.id], daily: true, points: 4 })).toMatchObject({ ok: true })
  expect(await updateNoteAction(id, { ...base, mode: 'individual', people: [first.id, second.id], daily: true })).toMatchObject({ ok: false })
  expect(await updateNoteAction(id, { ...base, mode: 'race', people: [first.id, second.id], daily: false })).toMatchObject({ ok: false })
  expect(await getStaffTaskScore(second)).toMatchObject({ totalPoints: 9 })
  // removed people stop seeing it, their points stay
  expect(await updateNoteAction(id, { ...base, mode: 'race', people: [first.id, outside.id], daily: true, points: 4 })).toMatchObject({ ok: true })
  expect((await notesForMe(second)).some((item) => item.id === id)).toBe(false)
  expect((await notesForMe(outside)).some((item) => item.id === id)).toBe(true)
  expect(await getStaffTaskScore(second)).toMatchObject({ totalPoints: 9 })
  // a past deadline is refused only when it changes
  const once = await create({ ...base, dueDay: '2026-12-08', dueTime: '12:00' })
  vi.setSystemTime(new Date('2026-12-08T10:00:00.000Z'))
  expect(await updateNoteAction(once, { ...base, text: 'دیر شد', dueDay: '2026-12-08', dueTime: '12:00' })).toMatchObject({ ok: true })
  expect(await updateNoteAction(once, { ...base, dueDay: '2026-12-08', dueTime: '13:00' })).toMatchObject({ ok: false, error: 'مهلت باید در آینده باشد.' })
  expect(await updateNoteAction(once, { ...base, dueDay: '2026-12-09', dueTime: null })).toMatchObject({ ok: true, note: { dueDay: '2026-12-09', dueTime: null } })
})

it('deletes for good only for a manager, and the points earned stay in the all-time table', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-10-10T08:00:00.000Z'))
  const old = await create({ points: 5, people: [first.id] })
  await markStaffNote(first, old, true)
  vi.setSystemTime(new Date('2026-12-08T08:00:00.000Z'))
  const id = await create({ points: 2, people: [first.id] })
  await markStaffNote(first, id, true)
  const tasksOnly = await staff('سرشیفت', ['tasks'])
  vi.mocked(actor).mockResolvedValue(tasksOnly)
  expect(await deleteNoteAction(id)).toMatchObject({ ok: false })
  await expect(db.delete({ collection: 'staff-notes', id, user: tasksOnly, overrideAccess: false })).rejects.toThrow()
  vi.mocked(actor).mockResolvedValue(manager)
  expect(await deleteNoteAction(id)).toEqual({ ok: true })
  const board = await getTasksBoard(manager)
  expect(board.notes.some((note) => note.id === id)).toBe(false)
  expect(board.monthlyRanking).toContainEqual({ personId: first.id, points: 2, completed: 1 })
  expect(board.allTimeRanking).toContainEqual({ personId: first.id, points: 7, completed: 2 })
  expect(board.allTimeRanking).toContainEqual({ personId: second.id, points: 0, completed: 0 })
})

it('lets any colleague leave a note, never a task, see who read it and take it back', async () => {
  vi.mocked(actor).mockResolvedValue(first)
  await expect(db.create({
    collection: 'staff-notes', user: first, overrideAccess: false,
    data: { kind: 'task', mode: 'individual', points: 5, text: 'کار دزدکی', repeat: 'once', people: [second.id] },
  })).rejects.toThrow('همکارها فقط یادداشت می‌فرستند.')
  const sent = await createPeerNoteAction({ text: ' شیر  سویا ته یخچال ', detail: '', priority: 'urgent', everyone: false, people: [second.id, outside.id] })
  expect(sent).toMatchObject({ ok: true })
  if (!sent.ok) throw new Error(sent.error)
  const note = (await notesForMe(second)).find((item) => item.id === sent.id)
  expect(note).toMatchObject({ kind: 'note', text: 'شیر سویا ته یخچال', priority: 'urgent', points: 0, author: first.name })
  expect((await notesForMe(manager)).some((item) => item.id === sent.id)).toBe(false)
  await markStaffNote(second, sent.id, true)
  expect((await peerNoteDesk(first))?.sent).toMatchObject([{ id: sent.id, to: 2, read: 1, active: true }])
  // nobody else edits or takes back what a colleague sent; the author may only take it back
  vi.mocked(actor).mockResolvedValue(second)
  expect(await setPeerNoteActiveAction(sent.id, false)).toMatchObject({ ok: false })
  await expect(db.update({ collection: 'staff-notes', id: sent.id, user: first, overrideAccess: false, data: { text: 'عوض شد' } })).rejects.toThrow()
  vi.mocked(actor).mockResolvedValue(first)
  expect(await setPeerNoteActiveAction(sent.id, false)).toEqual({ ok: true })
  expect((await notesForMe(outside)).some((item) => item.id === sent.id)).toBe(false)
  expect(await setPeerNoteActiveAction(sent.id, true)).toEqual({ ok: true })
  expect((await notesForMe(outside)).some((item) => item.id === sent.id)).toBe(true)
  // the manager still sees it on the board
  expect((await getTasksBoard(manager)).notes.find((item) => item.id === sent.id)).toMatchObject({ authorId: first.id, kind: 'note' })
})
