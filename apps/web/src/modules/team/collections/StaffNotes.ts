import { APIError, type Access, type CollectionConfig, type PayloadRequest, type Where } from 'payload'
import { tehranDate } from '@/lib/tehran'
import { instant } from '@/modules/shifts/time'
import type { StaffNote } from '@/payload-types'
import { allow, isStaff, nobody } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { validateNewTaskDeadline } from '../deadline'
import { isMarkWrite, writeOwnMark } from '../markAccess'
import { PEER_NOTES_PER_DAY, peerNotesOpen } from '../peerAccess'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX, TASK_POINTS_MAX, validTaskPoints } from '../limits'
import { PRIORITIES, URGENT_LABEL } from '../priority'
import { VOLUNTEER_TASK_LABEL } from '../taskLabels'

/**
 * «کارها و یادداشت‌ها»: what the manager leaves for the people behind the counter. A task is
 * ticked, a note is read; each goes to everyone or to chosen people, once or every day.
 * Whoever holds the «کارها» key writes, edits and sees them all; with «کارکنان» as well, they may
 * delete one for good. Everyone else reads what is addressed to them while it is up, and may leave a
 * note (never a task) for colleagues, see it and take it back (see ../peerAccess.ts).
 */
const readMine: Access = ({ req }) => {
  if (holds(req.user, 'tasks')) return true
  if (!isStaff({ req })) return false
  const me = req.user!.id
  const mine: Where = { or: [
    { and: [{ active: { equals: true } }, { or: [{ everyone: { equals: true } }, { people: { in: [me] } }] }] },
    // what they sent a colleague themselves, so they can see who read it and take it back
    { author: { equals: me } },
  ] }
  return mine
}

/** The «کارها» key writes anything; any colleague writes a note (the hook keeps it a note) while the section is on. */
const createAny: Access = (args) => Boolean(allow('tasks')(args)) || (Boolean(isStaff(args)) && peerNotesOpen())

/** The «کارها» key edits anything; a colleague only takes back (archives or restores) a note they sent. */
const updateMine: Access = (args) => {
  if (allow('tasks')(args)) return true
  if (!isStaff(args) || !peerNotesOpen()) return false
  const own: Where = { and: [{ author: { equals: args.req.user!.id } }, { kind: { equals: 'note' } }] }
  return own
}

/** Gone for good is a manager's call: the «کارها» key together with «کارکنان». */
const deleteForGood: Access = (args) => Boolean(allow('tasks')(args)) && Boolean(allow('staff')(args))

const idOf = (value: unknown): number | null =>
  typeof value === 'number' ? value : value && typeof value === 'object' && 'id' in value ? Number((value as { id: unknown }).id) : null

/**
 * The people a send or an edit goes to: active, never the author, and explicit ids («همه» is stored as everyone
 * active at that moment). A volunteer task needs at least two.
 */
async function recipients(req: PayloadRequest, author: number | null, everyone: boolean, people: unknown, mode: unknown) {
  const ids = [...new Set(((people ?? []) as unknown[]).map(idOf))] as (number | null)[]
  if (!everyone && (!ids.length || ids.some((id) => !Number.isSafeInteger(id) || id! < 1))) {
    throw new APIError('بگو برای چه کسی است.', 400, undefined, true)
  }
  const users = await req.payload.find({
    collection: 'users', req, depth: 0, limit: 0, pagination: false, overrideAccess: true,
    sort: ['name', 'id'], select: { name: true },
    where: { and: [
      { active: { not_equals: false } },
      ...(author ? [{ id: { not_equals: author } }] : []),
      ...(everyone ? [] : [{ id: { in: ids as number[] } }]),
    ] },
  })
  if (!everyone && users.docs.length !== ids.length) throw new APIError('یکی از افراد انتخابی در دسترس نیست.', 400, undefined, true)
  if (users.docs.length < (mode === 'race' ? 2 : 1)) {
    throw new APIError(mode === 'race' ? `برای ${VOLUNTEER_TASK_LABEL} دست‌کم دو نفر را انتخاب کن.` : 'بگو برای چه کسی است.', 400, undefined, true)
  }
  return everyone ? users.docs.map((person) => person.id) : ids as number[]
}

const sameIds = (a: unknown, b: unknown) => {
  const left = new Set(((a ?? []) as unknown[]).map(idOf)), right = new Set(((b ?? []) as unknown[]).map(idOf))
  return left.size === right.size && [...left].every((id) => right.has(id))
}

const unchanged = (value: unknown, before: unknown) => value === undefined || (value ?? null) === (before ?? null)

/**
 * An edit after sending. Wording, priority, points, recipients, completion mode, repeat and deadline can all
 * change; the kind (task or note) and the author never do. Points already earned stay as they were: a new
 * value counts from the next completion. Mode and repeat stay fixed once someone has completed the current
 * round, so nobody is credited twice for one round. A new deadline must still lie ahead.
 */
async function editTask(data: Partial<StaffNote>, req: PayloadRequest, before: StaffNote | undefined, colleague: boolean) {
  if (!before) return data
  if (colleague) {
    const changed = (Object.keys(data) as (keyof StaffNote)[]).filter((key) =>
      !['active', 'updatedAt', 'createdAt', 'id', 'author', 'kind'].includes(key) && !unchanged(data[key], before[key]) &&
      !(key === 'people' && sameIds(data.people, before.people)))
    if (changed.length) throw new APIError('یادداشتی که فرستادی را فقط می‌توانی پس بگیری.', 403, undefined, true)
    return data
  }
  const pick = <K extends keyof StaffNote>(key: K) => (data[key] !== undefined ? data[key] : before[key]) as StaffNote[K]
  if (before.kind === 'note') {
    Object.assign(data, { mode: 'individual', points: 0, repeat: 'once' })
    if (before.dueDay || before.dueTime || data.dueDay || data.dueTime) Object.assign(data, { dueDay: null, dueTime: null })
  }
  const repeat = pick('repeat') ?? 'once'
  const orderChanged = !unchanged(data.mode, before.mode) || !unchanged(data.repeat, before.repeat)
  if (orderChanged && before.kind === 'task') {
    const done = await req.payload.find({
      collection: 'staff-note-marks', req, overrideAccess: true, depth: 0, limit: 1, pagination: false, select: { day: true },
      where: { and: [
        { note: { equals: before.id } },
        { day: { equals: before.repeat === 'daily' ? tehranDate() : 'once' } },
        { doneAt: { exists: true } },
      ] },
    })
    if (done.docs.length) throw new APIError('انجام این کار ثبت شده است؛ شیوه انجام و تکرارش دیگر عوض نمی‌شود.', 400, undefined, true)
  }
  if (before.kind === 'task' && (!unchanged(data.repeat, before.repeat) || !unchanged(data.dueDay, before.dueDay) || !unchanged(data.dueTime, before.dueTime))) {
    const deadline = validateNewTaskDeadline('task', repeat, { dueDay: pick('dueDay'), dueTime: pick('dueTime') }, Date.now())
    if (!deadline.ok) throw new APIError(deadline.error, 400, undefined, true)
    Object.assign(data, deadline.fields)
  }
  const audienceChanged = (data.people !== undefined && !sameIds(data.people, before.people)) || data.everyone === true
  if (audienceChanged || orderChanged) {
    data.people = await recipients(req, idOf(before.author), data.everyone === true,
      data.people !== undefined ? data.people : before.people, pick('mode'))
    data.everyone = false
  }
  return data
}

export const StaffNotes: CollectionConfig = {
  slug: 'staff-notes',
  labels: { singular: { fa: 'کار یا یادداشت', en: 'Staff note' }, plural: { fa: 'کارها و یادداشت‌ها', en: 'Staff notes' } },
  admin: {
    group: { fa: 'کارکنان', en: 'Staff' },
    useAsTitle: 'text',
    defaultColumns: ['text', 'kind', 'repeat', 'everyone', 'createdAt'],
    hidden: ({ user }) => !holds(user as never, 'tasks'),
  },
  access: {
    read: readMine,
    create: createAny,
    update: updateMine,
    delete: deleteForGood,
  },
  timestamps: true,
  hooks: {
    beforeChange: [
      async ({ data, req, operation, originalDoc }) => {
        // Local calls without a person (seed, tests) act for the house. A person without the «کارها» key only sends notes.
        const colleague = Boolean(req.user) && !holds(req.user, 'tasks')
        if (operation !== 'create') return editTask(data, req, originalDoc, colleague)
        if (req.user) data.author = req.user.id
        if (colleague) {
          if (data.kind !== 'note') throw new APIError('همکارها فقط یادداشت می‌فرستند.', 403, undefined, true)
          const since = new Date(instant(`${tehranDate()}T00:00`)).toISOString()
          const sent = await req.payload.count({
            collection: 'staff-notes', req, overrideAccess: true,
            where: { and: [{ author: { equals: req.user!.id } }, { createdAt: { greater_than_equal: since } }] },
          })
          if (sent.totalDocs >= PEER_NOTES_PER_DAY) throw new APIError('برای امروز یادداشت بس است؛ فردا دوباره بنویس.', 429, undefined, true)
        }
        if (data.kind === 'note') {
          data.mode = 'individual'
          data.points = 0
          data.repeat = 'once'
        }
        const deadline = validateNewTaskDeadline(data.kind ?? 'task', data.repeat ?? 'once', data, Date.now())
        if (!deadline.ok) throw new APIError(deadline.error, 400, undefined, true)
        Object.assign(data, deadline.fields)
        // Every new send keeps its original recipients. Older dynamic «همه» rows stay readable.
        data.people = await recipients(req, data.author ?? null, Boolean(data.everyone), data.people, data.mode)
        data.everyone = false
        return data
      },
    ],
  },
  fields: [
    {
      name: 'kind',
      access: { update: () => false },
      type: 'select',
      required: true,
      defaultValue: 'task',
      label: { fa: 'نوع', en: 'Kind' },
      options: [
        { value: 'task', label: { fa: 'کار (تیک می‌خورد)', en: 'Task' } },
        { value: 'note', label: { fa: 'یادداشت (خوانده می‌شود)', en: 'Note' } },
      ],
    },
    {
      name: 'mode', type: 'select', required: true, defaultValue: 'individual',
      label: { fa: 'شیوه انجام', en: 'Completion mode' },
      options: [{ value: 'individual', label: { fa: 'فردی', en: 'Individual' } }, { value: 'race', label: { fa: VOLUNTEER_TASK_LABEL, en: 'Volunteer task' } }],
    },
    {
      name: 'points', type: 'number', required: true, defaultValue: 1, min: 0, max: TASK_POINTS_MAX,
      label: { fa: 'امتیاز کار', en: 'Task points' },
      validate: (v: unknown) => validTaskPoints(v) || 'امتیاز باید عدد صحیح بین ۰ تا ۱۰۰۰ باشد.',
    },
    {
      name: 'priority', type: 'select', defaultValue: 'normal', index: true,
      label: { fa: 'اولویت', en: 'Priority' },
      options: PRIORITIES.map((value) => ({ value, label: value === 'urgent' ? { fa: URGENT_LABEL, en: 'Urgent' } : { fa: 'عادی', en: 'Normal' } })),
    },
    { name: 'text', type: 'text', required: true, maxLength: NOTE_TEXT_MAX, label: { fa: 'متن', en: 'Text' } },
    { name: 'detail', type: 'textarea', maxLength: NOTE_DETAIL_MAX, label: { fa: 'توضیح', en: 'Detail' } },
    { name: 'everyone', type: 'checkbox', defaultValue: false, index: true, label: { fa: 'برای همه', en: 'For everyone' } },
    { name: 'people', type: 'relationship', relationTo: 'users', hasMany: true, index: true, label: { fa: 'برای این افراد', en: 'For these people' } },
    {
      name: 'repeat',
      type: 'select',
      required: true,
      defaultValue: 'once',
      label: { fa: 'تکرار', en: 'Repeat' },
      options: [
        { value: 'once', label: { fa: 'یک بار', en: 'Once' } },
        { value: 'daily', label: { fa: 'هر روز (هر صبح دوباره باز می‌شود)', en: 'Every day' } },
      ],
    },
    {
      name: 'dueDay', type: 'text', maxLength: 10,
      label: { fa: 'روز مهلت', en: 'Due day' },
      admin: {
        condition: (_, fields) => fields.kind === 'task' && fields.repeat !== 'daily',
        description: { fa: 'تاریخ میلادی به شکل YYYY-MM-DD، به وقت تهران', en: 'Gregorian YYYY-MM-DD, Tehran local date' },
      },
    },
    {
      name: 'dueTime', type: 'text', maxLength: 5,
      label: { fa: 'ساعت مهلت', en: 'Due time' },
      admin: {
        condition: (_, fields) => fields.kind === 'task',
        description: { fa: 'ساعت تهران به شکل HH:mm', en: 'Tehran wall-clock time in HH:mm' },
      },
    },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true, label: { fa: 'روی صفحه‌ی افراد', en: 'Active' } },
    { name: 'author', access: { update: () => false }, type: 'relationship', relationTo: 'users', label: { fa: 'نوشته‌ی', en: 'Author' }, admin: { readOnly: true } },
  ],
}

/**
 * Who saw or did what: one mark per person and note (and per Tehran day, for a daily task).
 * People write only their own marks; the «کارها» key reads everyone's.
 */
const ownMarks: Access = ({ req }) => {
  if (holds(req.user, 'tasks')) return true
  if (!isStaff({ req })) return false
  return { person: { equals: req.user!.id } }
}

export const StaffNoteMarks: CollectionConfig = {
  slug: 'staff-note-marks',
  labels: { singular: { fa: 'دیدن و انجام', en: 'Note mark' }, plural: { fa: 'دیدن‌ها و انجام‌ها', en: 'Note marks' } },
  admin: { group: { fa: 'کارکنان', en: 'Staff' }, hidden: () => true },
  access: {
    read: ownMarks,
    create: isMarkWrite,
    update: writeOwnMark,
    delete: nobody,
  },
  indexes: [{ fields: ['note', 'person', 'day'], unique: true }],
  timestamps: true,
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        // a mark always belongs to whoever makes it
        if (operation === 'create' && req.user) data.person = req.user.id
        return data
      },
    ],
  },
  fields: [
    // not required in the database: removing a person or a note must not be blocked by its marks
    { name: 'note', type: 'relationship', relationTo: 'staff-notes', index: true },
    { name: 'person', type: 'relationship', relationTo: 'users', index: true },
    /** the Tehran day for a daily task («2026-10-13»), or «once» */
    { name: 'day', type: 'text', required: true, index: true },
    { name: 'seenAt', type: 'date' },
    { name: 'doneAt', type: 'date', index: true },
    // Null means no completed task (an unread/undone mark or a note). Zero is a real completed task.
    { name: 'awardedPoints', type: 'number', min: 0, max: TASK_POINTS_MAX, label: { fa: 'امتیاز ثبت‌شده', en: 'Awarded points' } },
    { name: 'raceSlot', type: 'text', unique: true, label: { fa: 'نوبت کار داوطلبانه', en: 'Volunteer task occurrence' } },
  ],
}
