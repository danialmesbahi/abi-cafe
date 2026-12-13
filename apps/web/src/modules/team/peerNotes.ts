import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { TAG_FACE } from '@/modules/counter/components/KeyArt'
import { photoOf, type Staff } from '@/modules/counter/session'
import type { PersonVM } from './notes'
import { peerNotesOpen } from './peerAccess'
import type { Priority } from './priority'
import { readRoster } from './readTaskSchedule'
import type { TaskShiftRoster } from './taskSchedule'

/** A note this person sent a colleague, with how many of its recipients have read it. */
export interface SentNoteVM {
  id: number
  text: string
  detail: string
  priority: Priority
  createdAt: string
  active: boolean
  to: number
  read: number
  names: string[]
}

export interface PeerNoteDesk {
  people: PersonVM[]
  schedule: TaskShiftRoster
  sent: SentNoteVM[]
  /** how far back «یادداشت‌هایی که فرستادی» reaches */
  sentDays: number
}

const SENT_DAYS = 30
const SENT_MAX = 40
const idOf = (value: number | { id: number } | null | undefined) => typeof value === 'number' ? value : value?.id ?? null

/**
 * «یادداشت برای همکار» (`/counter/notes`): everyone active (but this person) to address, today's roster for the
 * role and shift filters, and the notes this person sent in the last week with their read count.
 * Null while the «کارها و یادداشت‌ها» section is not fully on.
 */
export async function peerNoteDesk(staff: Staff): Promise<PeerNoteDesk | null> {
  if (!peerNotesOpen() || staff.active === false) return null
  const payload = await getPayloadClient()
  const since = new Date(Date.now() - SENT_DAYS * 86_400_000).toISOString()
  const [users, mine] = await Promise.all([
    payload.find({
      collection: 'users', where: { and: [{ active: { not_equals: false } }, { id: { not_equals: staff.id } }] },
      sort: 'name', depth: 1, limit: 0, pagination: false, overrideAccess: true,
      select: { name: true, username: true, title: true, tagInk: true, photo: true },
    }),
    payload.find({
      collection: 'staff-notes', user: staff, overrideAccess: false, depth: 0, limit: SENT_MAX, pagination: false,
      sort: ['-createdAt', '-id'],
      where: { and: [{ author: { equals: staff.id } }, { kind: { equals: 'note' } }, { createdAt: { greater_than_equal: since } }] },
    }),
  ])
  const people = await Promise.all(users.docs.map(async (u) => ({
    id: u.id, name: u.name, username: u.username ?? null, title: u.title ?? '',
    ink: TAG_FACE[u.tagInk ?? 'sky'] ?? TAG_FACE.sky!, photo: await photoOf(u),
  })))
  const names = new Map(people.map((p) => [p.id, p.name]))
  // Only counts of the author's own notes; the marks themselves stay with their owners.
  const marks = mine.docs.length ? (await payload.find({
    collection: 'staff-note-marks', overrideAccess: true, depth: 0, limit: 0, pagination: false,
    where: { and: [{ note: { in: mine.docs.map((n) => n.id) } }, { doneAt: { exists: true } }] },
    select: { note: true, person: true },
  })).docs : []
  const sent = mine.docs.map((n) => {
    const to = (n.people ?? []).map(idOf).filter((id): id is number => id !== null)
    return {
      id: n.id, text: n.text, detail: n.detail ?? '', priority: n.priority === 'urgent' ? 'urgent' as const : 'normal' as const,
      createdAt: n.createdAt, active: Boolean(n.active), to: to.length,
      read: new Set(marks.filter((m) => idOf(m.note) === n.id && to.includes(idOf(m.person)!)).map((m) => idOf(m.person))).size,
      names: to.map((id) => names.get(id)).filter((name): name is string => Boolean(name)),
    }
  })
  return { people, schedule: await readRoster(payload, tehranDate(), people.map(({ id }) => id)), sent, sentDays: SENT_DAYS }
}
