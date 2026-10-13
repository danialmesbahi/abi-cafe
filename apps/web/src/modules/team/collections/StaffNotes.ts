import type { Access, CollectionConfig, Where } from 'payload'
import { allow, isStaff } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX } from '../limits'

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
      ({ data, req, operation }) => {
        if (operation === 'create' && req.user) data.author = req.user.id
        if (data.everyone) data.people = []
        return data
      },
    ],
  },
  fields: [
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'task',
      label: { fa: 'نوع', en: 'Kind' },
      options: [
        { value: 'task', label: { fa: 'کار (تیک می‌خورد)', en: 'Task' } },
        { value: 'note', label: { fa: 'یادداشت (خوانده می‌شود)', en: 'Note' } },
      ],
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
    { name: 'active', type: 'checkbox', defaultValue: true, index: true, label: { fa: 'روی صفحه‌ی افراد', en: 'Active' } },
    { name: 'author', type: 'relationship', relationTo: 'users', label: { fa: 'نوشته‌ی', en: 'Author' }, admin: { readOnly: true } },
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
    create: isStaff,
    update: ownMarks,
    delete: allow('tasks'),
  },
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
    { name: 'doneAt', type: 'date' },
  ],
}
