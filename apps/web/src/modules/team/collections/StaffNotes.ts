import { APIError, type Access, type CollectionConfig, type Where } from 'payload'
import { allow, isStaff, nobody } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { validateNewTaskDeadline } from '../deadline'
import { isMarkWrite, writeOwnMark } from '../markAccess'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX, TASK_POINTS_MAX, validTaskPoints } from '../limits'
import { PRIORITIES, URGENT_LABEL } from '../priority'
import { VOLUNTEER_TASK_LABEL } from '../taskLabels'

/**
 * «کارها و یادداشت‌ها»: what the manager leaves for the people behind the counter. A task is
 * ticked, a note is read; each goes to everyone or to chosen people, once or every day.
 * Whoever holds the «کارها» key writes and sees them all; everyone else reads only what is
 * addressed to them, and only while it is up.
 */
const readMine: Access = ({ req }) => {
  if (holds(req.user, 'tasks')) return true
  if (!isStaff({ req })) return false
  const mine: Where = { and: [{ active: { equals: true } }, { or: [{ everyone: { equals: true } }, { people: { in: [req.user!.id] } }] }] }
  return mine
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
    create: allow('tasks'),
    update: allow('tasks'),
    delete: allow('tasks'),
  },
  timestamps: true,
  hooks: {
    beforeChange: [
      async ({ data, req, operation, originalDoc }) => {
        if (operation !== 'create') {
          if (['dueDay', 'dueTime'].some((key) => data[key] !== undefined && (data[key] ?? null) !== (originalDoc?.[key] ?? null))) {
            throw new APIError('مهلت کار پس از ارسال عوض نمی‌شود.', 400, undefined, true)
          }
          return data
        }
        if (req.user) data.author = req.user.id
        if (data.kind === 'note') {
          data.mode = 'individual'
          data.points = 0
          data.repeat = 'once'
        }
        const deadline = validateNewTaskDeadline(data.kind ?? 'task', data.repeat ?? 'once', data, Date.now())
        if (!deadline.ok) throw new APIError(deadline.error, 400, undefined, true)
        Object.assign(data, deadline.fields)
        // Every new send keeps its original recipients. Older dynamic «همه» rows stay readable.
        const ids = [...new Set((data.people ?? []) as number[])]
        if (!data.everyone && (!ids.length || ids.some((id) => !Number.isSafeInteger(id) || id < 1))) {
          throw new APIError('بگو برای چه کسی است.', 400)
        }
        const users = await req.payload.find({
          collection: 'users', req, depth: 0, limit: 0, pagination: false, overrideAccess: true,
          sort: ['name', 'id'], select: { name: true },
          where: { and: [
            { active: { not_equals: false } },
            ...(data.author ? [{ id: { not_equals: data.author } }] : []),
            ...(data.everyone ? [] : [{ id: { in: ids } }]),
          ] },
        })
        if (!data.everyone && users.docs.length !== ids.length) throw new APIError('یکی از افراد انتخابی در دسترس نیست.', 400)
        if (users.docs.length < (data.mode === 'race' ? 2 : 1)) {
          throw new APIError(data.mode === 'race' ? `برای ${VOLUNTEER_TASK_LABEL} دست‌کم دو نفر را انتخاب کن.` : 'بگو برای چه کسی است.', 400)
        }
        data.people = data.everyone ? users.docs.map((person) => person.id) : ids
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
      name: 'mode', type: 'select', required: true, defaultValue: 'individual', access: { update: () => false },
      label: { fa: 'شیوه انجام', en: 'Completion mode' },
      options: [{ value: 'individual', label: { fa: 'فردی', en: 'Individual' } }, { value: 'race', label: { fa: VOLUNTEER_TASK_LABEL, en: 'Volunteer task' } }],
    },
    {
      name: 'points', type: 'number', required: true, defaultValue: 1, min: 0, max: TASK_POINTS_MAX,
      label: { fa: 'امتیاز کار', en: 'Task points' }, access: { update: () => false },
      validate: (v: unknown) => validTaskPoints(v) || 'امتیاز باید عدد صحیح بین ۰ تا ۱۰۰۰ باشد.',
    },
    {
      name: 'priority', type: 'select', defaultValue: 'normal', index: true,
      label: { fa: 'اولویت', en: 'Priority' },
      options: PRIORITIES.map((value) => ({ value, label: value === 'urgent' ? { fa: URGENT_LABEL, en: 'Urgent' } : { fa: 'عادی', en: 'Normal' } })),
    },
    { name: 'text', type: 'text', required: true, maxLength: NOTE_TEXT_MAX, label: { fa: 'متن', en: 'Text' } },
    { name: 'detail', type: 'textarea', maxLength: NOTE_DETAIL_MAX, label: { fa: 'توضیح', en: 'Detail' } },
    { name: 'everyone', access: { update: () => false }, type: 'checkbox', defaultValue: false, index: true, label: { fa: 'برای همه', en: 'For everyone' } },
    { name: 'people', access: { update: () => false }, type: 'relationship', relationTo: 'users', hasMany: true, index: true, label: { fa: 'برای این افراد', en: 'For these people' } },
    {
      name: 'repeat',
      access: { update: () => false },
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
      name: 'dueDay', type: 'text', maxLength: 10, access: { update: () => false },
      label: { fa: 'روز مهلت', en: 'Due day' },
      admin: {
        condition: (_, fields) => fields.kind === 'task' && fields.repeat !== 'daily',
        description: { fa: 'تاریخ میلادی به شکل YYYY-MM-DD، به وقت تهران', en: 'Gregorian YYYY-MM-DD, Tehran local date' },
      },
    },
    {
      name: 'dueTime', type: 'text', maxLength: 5, access: { update: () => false },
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
