import { getPayload } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import config from '@payload-config'
import { tehranDate } from '@/lib/tehran'
import { moveDay } from '@/modules/shifts/time'
import { requireTestCluster } from './environment'
import type { User } from '@/payload-types'

requireTestCluster()
const payload = await getPayload({ config })
try {
  async function person(username: string, name: string, title: string, taskShifts: User['taskShifts'], keys: User['keys'] = []) {
    return payload.create({ collection: 'users', data: {
      username, email: username + '@example.invalid', password: process.env.ABI_TASK_QA_PASSWORD!,
      name, title, taskShifts, keys,
    } })
  }
  const manager = await person('task-manager', 'مدیر آزمون', 'مدیر', [], ['staff', 'tasks', 'shifts'])
  const first = await person('task-first', 'باران آزمون', 'باریستا', ['night'])
  const second = await person('task-second', 'پریا آزمون', 'باریستا', [])
  const evening = await person('task-evening', 'شبنم آزمون', 'باریستا', ['morning'])
  const register = await person('task-register', 'امید آزمون', 'صندوق‌دار', ['morning'])
  await payload.create({ collection: 'staff-notes', user: manager, overrideAccess: false, data: {
    text: 'بازبینی آسیاب آزمون', kind: 'task', mode: 'race', repeat: 'once', points: 17, people: [first.id, second.id],
  } })
  for (const text of ['W'.repeat(72), 'W'.repeat(120), 'کنترل رسید آزمون']) {
    await payload.create({ collection: 'staff-notes', user: manager, overrideAccess: false, data: {
      text, kind: 'task', mode: 'individual', repeat: 'once', points: 3, people: [register.id],
    } })
  }
  const today = tehranDate()
  const previousDay = moveDay(today, -1)
  const tomorrow = moveDay(today, 1)
  const createShift = (person: number, start: string, end: string, cancelled = false) => payload.create({
    collection: 'staff-shifts', data: { person, start, end, segments: [{ start, end }], revision: 1, cancelled },
  })
  for (const person of [first, second, register]) await createShift(person.id, today + 'T08:00', today + 'T13:00')
  await createShift(evening.id, today + 'T14:00', today + 'T19:00')
  await createShift(evening.id, today + 'T08:00', today + 'T13:00', true)
  await createShift(first.id, today + 'T22:00', tomorrow + 'T02:00')
  const handoff = await payload.create({
    collection: 'staff-notes', user: manager, overrideAccess: false, data: {
      text: 'تطبیق رسید پیش از تحویل', kind: 'task', mode: 'individual', repeat: 'once',
      points: 2, people: [evening.id], dueDay: today, dueTime: null,
    },
  })
  await payload.db.drizzle.execute(sql`
    UPDATE staff_notes SET due_day = ${previousDay}, created_at = ${previousDay + 'T05:00:00Z'}
    WHERE id = ${handoff.id}`)
} finally { await payload.destroy() }
// The Payload CLI also exits explicitly after finishing its work.
process.exit(0)
