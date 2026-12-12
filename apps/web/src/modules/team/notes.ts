import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { addMonths, fromJalali, toJalali } from '@/lib/jalali'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { TAG_FACE } from '@/modules/counter/components/KeyArt'
import { photoOf, type Staff } from '@/modules/counter/session'
import { pausedKeys } from '@/modules/engine/state'
import { holds } from '@/modules/identity/keys'
import type { StaffNote, StaffNoteMark } from '@/payload-types'

export type NoteKind = 'task' | 'note'
export interface NoteVM {
  id: number
  kind: NoteKind
  text: string
  detail: string
  everyone: boolean
  people: number[]
  daily: boolean
  author: string
  authorId: number | null
  createdAt: string
  mode?: 'individual' | 'race'
  points?: number
  winnerId?: number | null
  winnerName?: string | null
  occurrence?: string
}
export interface PersonVM {
  id: number
  name: string
  title: string
  shifts?: string[]
  ink: string
  photo: string | null
}
export interface MarkVM {
  note: number
  person: number
  seenAt: string | null
  doneAt: string | null
}
export interface TasksBoard {
  notes: NoteVM[]
  people: PersonVM[]
  marks: MarkVM[]
  monthlyRanking?: { personId: number; points: number; completed: number }[]
  canManageShifts?: boolean
}
export interface ForMeItem extends NoteVM {
  seenAt: string | null
  doneAt: string | null
}

const idOf = (value: number | { id: number } | null | undefined) => typeof value === 'number' ? value : value?.id ?? null
export const dayFor = (daily: boolean, today = tehranDate()) => daily ? today : 'once'
const present = (id: number | null): id is number => id !== null

function toVM(n: StaffNote, names: Map<number, string>, today: string, winner?: Pick<StaffNoteMark, 'person'>): NoteVM {
  const authorId = idOf(n.author)
  const winnerId = idOf(winner?.person)
  return {
    id: n.id, kind: n.kind, text: n.text, detail: n.detail ?? '', everyone: Boolean(n.everyone),
    people: (n.people ?? []).map(idOf).filter(present),
    daily: n.repeat === 'daily', occurrence: dayFor(n.repeat === 'daily', today),
    author: authorId ? names.get(authorId) ?? '' : '', authorId, createdAt: n.createdAt,
    mode: n.mode ?? 'individual', points: n.kind === 'task' ? n.points ?? 0 : 0,
    winnerId, winnerName: winner ? names.get(winnerId!) ?? 'همکار پیشین' : null,
  }
}

/** Names only, for authors and winners of notes this person can see. */
async function namesOf(ids: (number | null)[]) {
  const wanted = [...new Set(ids.filter(present))]
  if (!wanted.length) return new Map<number, string>()
  const payload = await getPayloadClient()
  const r = await payload.find({
    collection: 'users', where: { id: { in: wanted } }, depth: 0, limit: 0, pagination: false,
    overrideAccess: true, select: { name: true },
  })
  return new Map(r.docs.map((u) => [u.id, u.name]))
}

/** Both views count by the time a task was completed in Tehran, including archived tasks. */
function completedThisMonth(today: string) {
  const { jy, jm } = toJalali(today)
  const first = fromJalali({ jy, jm, jd: 1 })
  const next = fromJalali({ ...addMonths(jy, jm, 1), jd: 1 })
  return sql`done_at >= (${first}::date::timestamp AT TIME ZONE 'Asia/Tehran')
         AND done_at < (${next}::date::timestamp AT TIME ZONE 'Asia/Tehran')`
}

export async function getStaffTaskScore(staff: Staff) {
  const payload = await getPayloadClient()
  const month = completedThisMonth(tehranDate())
  const { rows: [score] } = await payload.db.drizzle.execute(sql`
    SELECT coalesce(sum(awarded_points), 0) AS total,
           coalesce(sum(awarded_points) FILTER (WHERE ${month}), 0) AS points,
           count(*) FILTER (WHERE ${month}) AS completed
    FROM staff_note_marks WHERE person_id = ${staff.id} AND awarded_points IS NOT NULL AND done_at IS NOT NULL`)
  return { totalPoints: Number(score.total), monthPoints: Number(score.points), monthCompleted: Number(score.completed) }
}

export async function getTasksBoard(staff: Staff): Promise<TasksBoard> {
  if (!holds(staff, 'tasks') || pausedKeys().has('tasks')) throw new Error('این کار در دسترسی تو نیست.')
  const payload = await getPayloadClient()
  const today = tehranDate()
  const [notes, users, scores] = await Promise.all([
    payload.find({ collection: 'staff-notes', where: { active: { equals: true } }, sort: '-createdAt', depth: 0, limit: 0, pagination: false, user: staff, overrideAccess: false }),
    payload.find({
      collection: 'users', where: { active: { not_equals: false } }, sort: 'name', depth: 1,
      limit: 0, pagination: false, overrideAccess: true,
      select: { name: true, title: true, taskShifts: true, tagInk: true, photo: true },
    }),
    payload.db.drizzle.execute(sql`SELECT person_id, sum(awarded_points) AS points, count(*) AS completed
      FROM staff_note_marks WHERE ${completedThisMonth(today)} AND awarded_points IS NOT NULL GROUP BY person_id`),
  ])
  const days = new Map(notes.docs.map((n) => [n.id, dayFor(n.repeat === 'daily', today)]))
  const marks = days.size ? (await payload.find({
    collection: 'staff-note-marks', where: { and: [{ note: { in: [...days.keys()] } }, { day: { in: [today, 'once'] } }] },
    depth: 0, limit: 0, pagination: false, user: staff, overrideAccess: false,
  })).docs.filter((m) => days.get(idOf(m.note)!) === m.day) : []
  const winners = new Map(marks.filter((m) => m.raceSlot).map((m) => [idOf(m.note), m]))
  const names = new Map(users.docs.map((u) => [u.id, u.name]))
  const authorsAndWinners = [...notes.docs.map((n) => idOf(n.author)), ...[...winners.values()].map((m) => idOf(m.person))]
  for (const [id, name] of await namesOf(authorsAndWinners.filter((id) => id !== null && !names.has(id)))) names.set(id, name)
  const people = await Promise.all(users.docs.map(async (u) => ({
    id: u.id, name: u.name, title: u.title ?? '', shifts: u.taskShifts ?? [],
    ink: TAG_FACE[u.tagInk ?? 'sky'] ?? TAG_FACE.sky!, photo: await photoOf(u),
  })))
  const byPerson = new Map(scores.rows.map((r) => [Number(r.person_id), r]))
  return {
    notes: notes.docs.map((n) => toVM(n, names, today, winners.get(n.id))),
    people,
    marks: marks.filter((m) => present(idOf(m.person))).map((m) => ({
      note: idOf(m.note)!, person: idOf(m.person)!, seenAt: m.seenAt ?? null, doneAt: m.doneAt ?? null,
    })),
    monthlyRanking: people.map(({ id }) => {
      const row = byPerson.get(id)
      return { personId: id, points: Number(row?.points ?? 0), completed: Number(row?.completed ?? 0) }
    }).sort((a, b) => b.points - a.points),
    canManageShifts: holds(staff, 'staff') && !pausedKeys().has('staff'),
  }
}

/** «برای تو»: only addressed, active notes. Winner details are scoped to those race occurrences. */
export async function notesForMe(staff: Staff): Promise<ForMeItem[]> {
  const payload = await getPayloadClient()
  const today = tehranDate()
  const notes = await payload.find({
    collection: 'staff-notes',
    where: { and: [{ active: { equals: true } }, { or: [{ everyone: { equals: true } }, { people: { in: [staff.id] } }] }] },
    sort: '-createdAt', depth: 0, limit: 0, pagination: false, user: staff, overrideAccess: false,
  })
  const mine = notes.docs.filter((n) => idOf(n.author) !== staff.id)
  if (!mine.length) return []
  const slots = mine.filter((n) => n.mode === 'race').map((n) => `${n.id}:${dayFor(n.repeat === 'daily', today)}`)
  const [marks, winners] = await Promise.all([
    payload.find({
      collection: 'staff-note-marks',
      where: { and: [{ person: { equals: staff.id } }, { note: { in: mine.map((n) => n.id) } }, { day: { in: [today, 'once'] } }] },
      depth: 0, limit: 0, pagination: false, user: staff, overrideAccess: false,
    }),
    slots.length ? payload.find({
      collection: 'staff-note-marks', where: { raceSlot: { in: slots } }, depth: 0, limit: 0, pagination: false,
      overrideAccess: true, select: { note: true, person: true, doneAt: true },
    }) : { docs: [] },
  ])
  const markOf = new Map(marks.docs.map((m) => [`${idOf(m.note)}:${m.day}`, m]))
  const winnerOf = new Map(winners.docs.map((m) => [idOf(m.note), m]))
  const names = await namesOf([...mine.map((n) => idOf(n.author)), ...winners.docs.map((m) => idOf(m.person))])
  return mine.flatMap((n) => {
    const winner = winnerOf.get(n.id)
    const vm = toVM(n, names, today, winner)
    const mark = markOf.get(`${n.id}:${vm.occurrence}`)
    const closedAt = winner?.doneAt ?? mark?.doneAt
    if (closedAt && !vm.daily && tehranDate(new Date(closedAt)) !== today) return []
    return [{ ...vm, seenAt: mark?.seenAt ?? null, doneAt: mark?.doneAt ?? null }]
  })
}
