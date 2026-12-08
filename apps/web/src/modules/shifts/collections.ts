import type { CollectionConfig, Field } from 'payload'
import { SHIFT_REASON_MAX, SHIFT_SEGMENTS_MAX } from './contract'
import { absenceRead, canManageShifts, scheduleRequest, createAbsence, editOwnAbsence, updateAbsence, manageSchedule, scheduleRead } from './access'

const common = (): Field[] => [
  // Nullable FK for compatibility with removal of a former staff account.
  { name: 'person', type: 'relationship', relationTo: 'users', index: true, label: 'عضو' },
  { name: 'revision', type: 'number', required: true, min: 1, defaultValue: 1, label: 'نسخه' },
  { name: 'start', type: 'text', required: true, index: true, label: 'آغاز به وقت تهران' },
  { name: 'end', type: 'text', required: true, index: true, label: 'پایان به وقت تهران' },
]
export const StaffShifts: CollectionConfig = {
  slug: 'staff-shifts', labels: { singular: 'شیفت', plural: 'شیفت‌ها' },
  admin: { hidden: true }, lockDocuments: false,
  access: { read: scheduleRead, create: manageSchedule, update: manageSchedule, delete: manageSchedule },
  indexes: [{ fields: ['person', 'start'] }],
  fields: [
    ...common(),
    { name: 'series', type: 'text', index: true, maxLength: 36, label: 'گروه تکرار' },
    { name: 'seriesBaseline', type: 'textarea', maxLength: 10_000, label: 'بازه پیش‌فرض تکرار' },
    { name: 'cancelled', type: 'checkbox', defaultValue: false, required: true, label: 'لغو شده' },
    {
      name: 'segments', type: 'array', required: true, minRows: 1, maxRows: SHIFT_SEGMENTS_MAX, label: 'بازه‌های کار',
      fields: [
        { name: 'start', type: 'text', required: true, label: 'آغاز' },
        { name: 'end', type: 'text', required: true, label: 'پایان' },
      ],
    },
  ],
}
export const StaffAbsences: CollectionConfig = {
  slug: 'staff-absences', labels: { singular: 'عدم حضور', plural: 'بازه‌های عدم حضور' },
  admin: { hidden: true }, lockDocuments: false,
  access: {
    read: absenceRead, create: createAbsence,
    update: updateAbsence, delete: editOwnAbsence,
  },
  indexes: [{ fields: ['person', 'start'] }],
  fields: [...common(),
    { name: 'series', type: 'text', index: true, maxLength: 36, label: 'گروه تکرار' },
    { name: 'seriesException', type: 'checkbox', defaultValue: false, required: true, label: 'استثنای تکرار' },
    { name: 'cancelled', type: 'checkbox', defaultValue: false, required: true, label: 'لغو شده' },
    { name: 'reason', type: 'textarea', maxLength: SHIFT_REASON_MAX, required: true, label: 'دلیل عدم حضور' },
    { name: 'rejected', type: 'checkbox', required: true, defaultValue: false, label: 'رد شده' },
    { name: 'decision', type: 'json', label: 'تصمیم ثبت‌شده مدیر' },
  ],
}

export const ShiftCoverage: CollectionConfig = {
  slug: 'shift-coverage', labels: { singular: 'نیروی لازم', plural: 'نیروی لازم کافه' },
  admin: { hidden: true }, lockDocuments: false,
  access: { read: ({ req }) => scheduleRequest(req, true) && canManageShifts(req.user!),
    create: manageSchedule, update: manageSchedule, delete: manageSchedule },
  fields: [
    { name: 'signature', type: 'text', unique: true, required: true },
    { name: 'role', type: 'text', required: true, maxLength: 60 },
    { name: 'from', type: 'text', required: true }, { name: 'until', type: 'text', required: true },
    { name: 'weekdays', type: 'number', required: true, min: 1, max: 127 },
    { name: 'count', type: 'number', required: true, min: 1, max: 99 },
  ],
}
