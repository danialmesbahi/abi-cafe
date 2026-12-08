import { getPayload } from 'payload'
import config from '@payload-config'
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
  const manager = await person('task-manager', 'مدیر آزمون', 'مدیر', [], ['staff', 'tasks'])
  const first = await person('task-first', 'باران آزمون', 'باریستا', ['morning'])
  const second = await person('task-second', 'پریا آزمون', 'باریستا', ['morning', 'night'])
  await person('task-evening', 'شبنم آزمون', 'باریستا', ['evening'])
  const register = await person('task-register', 'امید آزمون', 'صندوق‌دار', ['morning'])
  await payload.create({ collection: 'staff-notes', user: manager, overrideAccess: false, data: {
    text: 'بازبینی آسیاب آزمون', kind: 'task', mode: 'race', repeat: 'once', points: 17, people: [first.id, second.id],
  } })
  for (const text of ['W'.repeat(72), 'W'.repeat(120), 'کنترل رسید آزمون']) {
    await payload.create({ collection: 'staff-notes', user: manager, overrideAccess: false, data: {
      text, kind: 'task', mode: 'individual', repeat: 'once', points: 3, people: [register.id],
    } })
  }
} finally { await payload.destroy() }
// The Payload CLI also exits explicitly after finishing its work.
process.exit(0)
