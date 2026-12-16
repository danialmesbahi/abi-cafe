import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { addMonths, fromJalali, toJalali } from '@/lib/jalali'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { TAG_FACE } from '@/modules/counter/components/KeyArt'
import { photoOf, type Staff } from '@/modules/counter/session'
import { pausedKeys } from '@/modules/engine/state'
import { holds } from '@/modules/identity/keys'
import { instant, moveDay, validDay } from '@/modules/shifts/time'
import type { StaffNote, StaffNoteMark } from '@/payload-types'
import { taskDeadlineCutoff } from './deadline'
import type { Priority } from './priority'
import { readTaskSchedule } from './readTaskSchedule'
import type { TaskShiftRoster } from './taskSchedule'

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
  priority?: Priority
  mode?: 'individual' | 'race'
  points?: number
  winnerId?: number | null
  winnerName?: string | null
  winnerDoneAt?: string | null
  occurrence?: string
  active?: boolean
  dueDay?: string | null
  dueTime?: string | null
  deadlineAt?: number | null
}
export interface PersonVM {
  id: number
  name: string
  username?: string | null
  title: string
  ink: string
  photo: string | null
  active?: boolean
}
export interface MarkVM {
  note: number
  person: number
  seenAt: string | null
  doneAt: string | null
  day?: string
}
export interface TasksBoard {
  notes: NoteVM[]
  people: PersonVM[]
  marks: MarkVM[]
  day?: string
  today?: string
  asOf?: number
  serverNow?: number
  formerPeople?: PersonVM[]
  monthlyRanking?: { personId: number; points: number; completed: number }[]
  /** Every point ever earned, for the all-time leaderboard (archived and deleted tasks included). */
  allTimeRanking?: { personId: number; points: number; completed: number }[]
  schedule?: TaskShiftRoster
  todaySchedule?: TaskShiftRoster
}
export interface ForMeItem extends NoteVM {
  seenAt: string | null
  doneAt: string | null
}

const idOf = (value: number | { id: number } | null | undefined) => typeof value === 'number' ? value : value?.id ?? null
export const dayFor = (daily: boolean, today = tehranDate()) => daily ? today : 'once'
const present = (id: number | null): id is number => id !== null

function toVM(n: StaffNote, names: Map<number, string>, day: string, winner?: Pick<StaffNoteMark, 'person' | 'doneAt'>): NoteVM {
  const authorId = idOf(n.author)
  const winnerId = idOf(winner?.person)
  return {
    id: n.id, kind: n.kind, text: n.text, detail: n.detail ?? '', everyone: Boolean(n.everyone),
    people: (n.people ?? []).map(idOf).filter(present),
    daily: n.repeat === 'daily', occurrence: dayFor(n.repeat === 'daily', day), active: Boolean(n.active),
    author: authorId ? names.get(authorId) ?? '' : '', authorId, createdAt: n.createdAt,
    priority: n.priority === 'urgent' ? 'urgent' : 'normal',
    mode: n.mode ?? 'individual', points: n.kind === 'task' ? n.points ?? 0 : 0,
    winnerId, winnerName: winner ? names.get(winnerId!) ?? 'همکار پیشین' : null,
    winnerDoneAt: winner?.doneAt ?? null,
    dueDay: n.kind === 'task' ? n.dueDay ?? null : null,
    dueTime: n.kind === 'task' ? n.dueTime ?? null : null,
    deadlineAt: n.kind === 'task' ? taskDeadlineCutoff(n.repeat, n, { day, createdAt: n.createdAt }) : null,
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

export async function getStaffTaskScore(staff: Pick<Staff, 'id'>) {
  const payload = await getPayloadClient()
  const month = completedThisMonth(tehranDate())
  const { rows: [score] } = await payload.db.drizzle.execute<{
    total: string
    points: string
    completed: string
    recent: {
      id: number
      title: string | null
      done_at: string
      points: number
      mode: 'individual' | 'race'
    }[]
  }>(sql`
    WITH completed AS (
      SELECT id, note_id, done_at, awarded_points, race_slot FROM staff_note_marks
      WHERE person_id = ${staff.id} AND awarded_points IS NOT NULL AND done_at IS NOT NULL
    ), recent AS (
      SELECT c.id, n.text AS title, c.done_at, c.awarded_points AS points,
             CASE WHEN c.race_slot IS NULL THEN 'individual' ELSE 'race' END AS mode
      FROM completed c LEFT JOIN staff_notes n ON n.id = c.note_id
      ORDER BY c.done_at DESC, c.id DESC LIMIT 12
    )
    SELECT coalesce(sum(awarded_points), 0) AS total,
           coalesce(sum(awarded_points) FILTER (WHERE ${month}), 0) AS points,
           count(*) FILTER (WHERE ${month}) AS completed,
           (SELECT coalesce(json_agg(recent ORDER BY recent.done_at DESC, recent.id DESC), '[]'::json) FROM recent) AS recent
    FROM completed`)
  return {
    totalPoints: Number(score.total), monthPoints: Number(score.points), monthCompleted: Number(score.completed),
    recent: score.recent.map((award) => ({
      id: award.id, title: award.title ?? 'کار پیشین', doneAt: new Date(award.done_at).toISOString(),
      points: award.points, mode: award.mode,
    })),
  }
}

export async function getTasksBoard(staff: Staff, requestedDay?: string): Promise<TasksBoard> {
  if (!holds(staff, 'tasks') || pausedKeys().has('tasks')) throw new Error('این کار در دسترسی تو نیست.')
  const payload = await getPayloadClient()
  const now = new Date()
  const today = tehranDate(now)
  const day = validDay(requestedDay) && requestedDay <= today ? requestedDay : today
  const until = day === today ? undefined : new Date(instant(`${moveDay(day, 1)}T00:00`))
  const inDayHistory = (at: string | null | undefined) => at && (!until || Date.parse(at) < until.valueOf()) ? at : null
  const [notes, users, scores, allTime] = await Promise.all([
    payload.find({
      collection: 'staff-notes', where: until ? { createdAt: { less_than: until.toISOString() } } : undefined,
      sort: ['-createdAt', '-id'], depth: 0, limit: 0, pagination: false, user: staff, overrideAccess: false,
    }),
    payload.find({
      collection: 'users', where: { active: { not_equals: false } }, sort: 'name', depth: 1,
      limit: 0, pagination: false, overrideAccess: true,
      select: { name: true, username: true, title: true, tagInk: true, photo: true },
    }),
    payload.db.drizzle.execute(sql`SELECT person_id, sum(awarded_points) AS points, count(*) AS completed
      FROM staff_note_marks WHERE ${completedThisMonth(today)} AND awarded_points IS NOT NULL GROUP BY person_id`),
    payload.db.drizzle.execute(sql`SELECT person_id, sum(awarded_points) AS points, count(*) AS completed
      FROM staff_note_marks WHERE awarded_points IS NOT NULL AND done_at IS NOT NULL GROUP BY person_id`),
  ])
  const days = new Map(notes.docs.map((n) => [n.id, dayFor(n.repeat === 'daily', day)]))
  const marks = days.size ? (await payload.find({
    collection: 'staff-note-marks', where: { and: [{ note: { in: [...days.keys()] } }, { day: { in: [day, 'once'] } }] },
    depth: 0, limit: 0, pagination: false, user: staff, overrideAccess: false,
  })).docs.filter((m) => days.get(idOf(m.note)!) === m.day && (inDayHistory(m.seenAt) || inDayHistory(m.doneAt))) : []
  const winners = new Map(marks.filter((m) => m.raceSlot && inDayHistory(m.doneAt)).map((m) => [idOf(m.note), m]))
  const names = new Map(users.docs.map((u) => [u.id, u.name]))
  const formerIds = [...new Set(notes.docs.flatMap((n) => (n.people ?? []).map(idOf)).filter(present).filter((id) => !names.has(id)))]
  const former = formerIds.length ? (await payload.find({
    collection: 'users', where: { id: { in: formerIds } }, sort: 'name', depth: 0,
    limit: 0, pagination: false, overrideAccess: true, select: { name: true, title: true, tagInk: true },
  })).docs : []
  for (const u of former) names.set(u.id, u.name)
  const authorsAndWinners = [...notes.docs.map((n) => idOf(n.author)), ...[...winners.values()].map((m) => idOf(m.person))]
  for (const [id, name] of await namesOf(authorsAndWinners.filter((id) => id !== null && !names.has(id)))) names.set(id, name)
  const people = await Promise.all(users.docs.map(async (u) => ({
    id: u.id, name: u.name, username: u.username ?? null, title: u.title ?? '',
    ink: TAG_FACE[u.tagInk ?? 'sky'] ?? TAG_FACE.sky!, photo: await photoOf(u),
  })))
  const rankingOf = (rows: Record<string, unknown>[]) => {
    const byPerson = new Map(rows.map((r) => [Number(r.person_id), r]))
    return people.map(({ id }) => {
      const row = byPerson.get(id)
      return { personId: id, points: Number(row?.points ?? 0), completed: Number(row?.completed ?? 0) }
    }).sort((a, b) => b.points - a.points)
  }
  const activeIds = people.map(({ id }) => id)
  const [schedule, todaySchedule] = await Promise.all([
    readTaskSchedule(payload, staff, day, day === today ? activeIds : [...activeIds, ...formerIds]),
    day === today ? undefined : readTaskSchedule(payload, staff, today, activeIds),
  ])
  return {
    notes: notes.docs.map((n) => toVM(n, names, day, winners.get(n.id))),
    day, today, asOf: until?.getTime() ?? now.getTime(), serverNow: now.getTime(), people,
    formerPeople: former.map((u) => ({
      id: u.id, name: u.name, title: u.title ?? '',
      ink: TAG_FACE[u.tagInk ?? 'sky'] ?? TAG_FACE.sky!, photo: null, active: false,
    })),
    marks: marks.filter((m) => present(idOf(m.person))).map((m) => ({
      note: idOf(m.note)!, person: idOf(m.person)!, day: m.day,
      seenAt: inDayHistory(m.seenAt), doneAt: inDayHistory(m.doneAt),
    })),
    monthlyRanking: rankingOf(scores.rows), allTimeRanking: rankingOf(allTime.rows),
    schedule, todaySchedule: todaySchedule ?? schedule,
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
