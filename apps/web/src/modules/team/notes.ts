import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { TAG_FACE } from '@/modules/counter/components/KeyArt'
import { photoOf, type Staff } from '@/modules/counter/session'
import type { StaffNote } from '@/payload-types'

/** «کارها و یادداشت‌ها» read for the counter: the manager's room and each person's «برای تو». */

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
}
export interface PersonVM {
  id: number
  name: string
  title: string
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
}
/** One line in someone's «برای تو». */
export interface ForMeItem extends NoteVM {
  seenAt: string | null
  doneAt: string | null
}

const idOf = (v: unknown): number | null => (typeof v === 'number' ? v : v && typeof v === 'object' && 'id' in v ? Number((v as { id: number }).id) : null)
/** the mark's day: today's for a daily task, «once» for everything else */
export const dayFor = (daily: boolean) => (daily ? tehranDate() : 'once')

function toVM(n: StaffNote, names: Map<number, string>): NoteVM {
  const authorId = idOf(n.author)
  return {
    id: n.id,
    kind: n.kind,
    text: n.text,
    detail: n.detail ?? '',
    everyone: Boolean(n.everyone),
    people: (n.people ?? []).map(idOf).filter((x): x is number => x !== null),
    daily: n.repeat === 'daily',
    author: authorId ? (names.get(authorId) ?? '') : '',
    authorId,
    createdAt: n.createdAt,
  }
}

/** Names only, for «از …» lines: read past the users' own rule (people see only their own row). */
async function namesOf(ids: number[]): Promise<Map<number, string>> {
  if (!ids.length) return new Map()
  const payload = await getPayloadClient()
  const r = await payload.find({ collection: 'users', where: { id: { in: ids } }, depth: 0, limit: ids.length, pagination: false, overrideAccess: true, select: { name: true } })
  return new Map(r.docs.map((u) => [u.id, u.name]))
}

/** The manager's room: every note that is up, the people they can go to, and who saw or did what. */
export async function getTasksBoard(staff: Staff): Promise<TasksBoard> {
  const payload = await getPayloadClient()
  const [notes, users] = await Promise.all([
    payload.find({ collection: 'staff-notes', where: { active: { equals: true } }, sort: '-createdAt', depth: 0, limit: 200, pagination: false, user: staff, overrideAccess: false }),
    // the room is behind the «کارها» key (checked by the page and every action); names and faces only
    payload.find({
      collection: 'users',
      where: { active: { not_equals: false } },
      sort: 'name',
      depth: 1,
      limit: 200,
      pagination: false,
      overrideAccess: true,
      select: { name: true, title: true, tagInk: true, photo: true },
    }),
  ])
  const ids = notes.docs.map((n) => n.id)
  const marks = ids.length
    ? await payload.find({
        collection: 'staff-note-marks',
        where: { and: [{ note: { in: ids } }, { day: { in: [tehranDate(), 'once'] } }] },
        depth: 0,
        limit: 5000,
        pagination: false,
        user: staff,
        overrideAccess: false,
      })
    : { docs: [] }
  const names = new Map(users.docs.map((u) => [u.id, u.name]))
  const people = await Promise.all(
    users.docs.map(async (u) => ({ id: u.id, name: u.name, title: u.title ?? '', ink: TAG_FACE[u.tagInk ?? 'sky'] ?? TAG_FACE.sky!, photo: await photoOf(u) })),
  )
  const daily = new Map(notes.docs.map((n) => [n.id, n.repeat === 'daily']))
  return {
    notes: notes.docs.map((n) => toVM(n, names)),
    people,
    // a daily task counts today's marks only; anything else, its one mark
    marks: marks.docs
      .filter((m) => (daily.get(idOf(m.note)!) ? m.day === tehranDate() : m.day === 'once'))
      .map((m) => ({ note: idOf(m.note)!, person: idOf(m.person)!, seenAt: m.seenAt ?? null, doneAt: m.doneAt ?? null })),
  }
}

/** «برای تو»: what is addressed to this person and still open (a daily task: open again each morning). */
export async function notesForMe(staff: Staff): Promise<ForMeItem[]> {
  const payload = await getPayloadClient()
  const notes = await payload.find({
    collection: 'staff-notes',
    where: { and: [{ active: { equals: true } }, { or: [{ everyone: { equals: true } }, { people: { in: [staff.id] } }] }] },
    sort: '-createdAt',
    depth: 0,
    limit: 100,
    pagination: false,
    user: staff,
    overrideAccess: false,
  })
  const mine = notes.docs.filter((n) => idOf(n.author) !== staff.id)
  if (!mine.length) return []
  const marks = await payload.find({
    collection: 'staff-note-marks',
    where: { and: [{ person: { equals: staff.id } }, { note: { in: mine.map((n) => n.id) } }, { day: { in: [tehranDate(), 'once'] } }] },
    depth: 0,
    limit: 500,
    pagination: false,
    user: staff,
    overrideAccess: false,
  })
  const markOf = new Map(marks.docs.map((m) => [`${idOf(m.note)}:${m.day}`, m]))
  const names = await namesOf([...new Set(mine.map((n) => idOf(n.author)).filter((x): x is number => x !== null))])
  const today = tehranDate()
  return mine.flatMap((n) => {
    const vm = toVM(n, names)
    const m = markOf.get(`${n.id}:${vm.daily ? today : 'once'}`)
    const doneAt = m?.doneAt ?? null
    // done once is done: it leaves the list (a daily task stays, ticked, until tomorrow)
    if (doneAt && !vm.daily && tehranDate(new Date(doneAt)) !== today) return []
    return [{ ...vm, seenAt: m?.seenAt ?? null, doneAt }]
  })
}
