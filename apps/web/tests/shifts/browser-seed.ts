import { getPayload } from 'payload'
import config from '@payload-config'
import { KEY_NAMES } from '@/modules/identity/keys'
import { tehranDate } from '@/lib/tehran'
import { periodDays } from '@/modules/shifts/time'
import { requireShiftTestDatabase } from './environment'

requireShiftTestDatabase()
const password = process.env.ABI_SHIFT_TEST_PASSWORD
if (!password) throw Error('Test password required')
const payload = await getPayload({ config })
try {
  for (const [username, name, keys] of [
    ['shift-planner', 'برنامه‌ریز آزمایشی', ['shifts']], ['shift-member', 'همکار آزمایشی', []],
    ['shift-keeper', 'مدیر آزمایشی', KEY_NAMES], ['shift-register', 'صندوق آزمایشی', ['clock-code']],
    ['shift-handoff', 'همکار گردش شیفت', []],
  ] as const) {
    const existing = await payload.find({ collection: 'users', limit: 1, where: {username: {equals: username}} })
    const user = existing.docs[0] ?? await payload.create({ collection: 'users', data: {
      username, name, title: username === 'shift-member' ? 'باریستا' : username === 'shift-handoff' ? 'گردش شیفت' : 'مدیر',
      email: username + '@example.invalid', password, keys: [...keys],
    } })
    if (username !== 'shift-planner' && username !== 'shift-member') continue
    // Only the disposable preview has fixtures. Dates follow the current Tehran week.
    const days = periodDays(tehranDate(), 'week')
    const schedule = username === 'shift-planner' ? [0, 2, 5] : [1, 3, 4]
    for (const [i, index] of schedule.entries()) {
      const date = days[index]
      const segments = [{start:date + 'T08:10', end:date + 'T12:35'}]
      if (i === 1) segments.push({start:date + 'T16:20', end:date + 'T20:05'})
      const present = await payload.count({collection:'staff-shifts', where:{and:[
        {person:{equals:user.id}}, {start:{equals:segments[0].start}},
      ]}})
      if (!present.totalDocs) await payload.create({collection:'staff-shifts', data:{
        person:user.id, revision:1, start:segments[0].start, end:segments.at(-1)!.end, segments, cancelled:false,
      }})
    }
  }
} finally { await payload.destroy() }
process.exit(0)
