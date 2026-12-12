import { randomUUID } from 'node:crypto'
import { sql } from '@payloadcms/db-postgres'
import { createLocalReq } from 'payload'
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest'
import { getPayloadClient } from '@/lib/payload'
import { markStaffNote } from '@/modules/team/mark'
import { getStaffTaskScore, getTasksBoard, notesForMe } from '@/modules/team/notes'
import { createNoteAction, setNoteActiveAction, type NoteInput } from '@/modules/counter/rooms/tasks/actions'
import { actor } from '@/modules/counter/rooms/server'
import type { Staff } from '@/modules/counter/session'
import { up, down } from '@/migrations/20261202_123000_v39_competitive_tasks'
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
  expect(await getStaffTaskScore(winner)).toEqual({ totalPoints: 17, monthPoints: 17, monthCompleted: 1 })
  expect(await getStaffTaskScore(loser)).toEqual({ totalPoints: 0, monthPoints: 0, monthCompleted: 0 })
})

it('credits individual recipients independently and counts a zero-point task but no note', async () => {
  const id = await create()
  await Promise.all([markStaffNote(first, id, true), markStaffNote(first, id, true), markStaffNote(second, id, true)])
  expect(await getStaffTaskScore(first)).toEqual({ totalPoints: 1, monthPoints: 1, monthCompleted: 1 })
  expect(await getStaffTaskScore(second)).toEqual({ totalPoints: 1, monthPoints: 1, monthCompleted: 1 })
  await markStaffNote(first, id, false)
  expect(await getStaffTaskScore(first)).toEqual({ totalPoints: 0, monthPoints: 0, monthCompleted: 0 })
  await markStaffNote(first, id, true)
  const zero = await create({ points: 0 })
  const note = await create({ kind: 'note', points: 1000 })
  await markStaffNote(first, zero, true)
  await markStaffNote(first, note, true)
  expect((await notesForMe(first)).find(n => n.id === note)?.points).toBe(0)
  expect(await getStaffTaskScore(first)).toEqual({ totalPoints: 1, monthPoints: 1, monthCompleted: 2 })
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
  expect(await getStaffTaskScore(first)).toEqual({ totalPoints: 7, monthPoints: 0, monthCompleted: 0 })
  expect(await getStaffTaskScore(second)).toEqual({ totalPoints: 7, monthPoints: 7, monthCompleted: 1 })
  const ranking = (await getTasksBoard(manager)).monthlyRanking!
  expect(ranking).toContainEqual({ personId: second.id, points: 7, completed: 1 })
  expect(ranking).toContainEqual({ personId: first.id, points: 0, completed: 0 })
  expect(ranking).toContainEqual({ personId: outside.id, points: 0, completed: 0 })
  expect(ranking.map(r => r.points)).toEqual(ranking.map(r => r.points).sort((a, b) => b - a))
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
