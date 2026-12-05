import type { Access, CollectionConfig, Field } from 'payload'
import { holds } from '@/modules/identity/keys'
import { scheduleRequest } from '../access'

const manager: Access = ({ req }) => scheduleRequest(req) && holds(req.user, 'staff')
const selfOrManager: Access = ({ req }) => scheduleRequest(req, true) &&
  (holds(req.user, 'staff') || { person: { equals: req.user!.id } })
const changeEntry: Access = ({ req, data }) => {
  if (!scheduleRequest(req)) return false
  if (holds(req.user, 'staff')) return true
  // The employee clock can only close or set aside their own open entry.
  if (!data || data.person !== undefined || data.history !== undefined || data.arrival !== undefined ||
      data.start !== undefined || !['approved', 'pending'].includes(data.status)) return false
  return { person: { equals: req.user!.id }, status: { equals: 'open' } }
}
const person = (): Field => ({ name: 'person', type: 'relationship', relationTo: 'users', index: true, label: 'عضو' })
const revision = (): Field => ({ name: 'revision', type: 'number', required: true, defaultValue: 1, min: 1, label: 'نسخه' })
const verdicts = ['inside', 'outside', 'uncertain', 'unavailable', 'unconfigured']

export const AttendanceEntries: CollectionConfig = {
  slug: 'attendance-entries', labels: { singular: 'نوبت حضور', plural: 'نوبت‌های حضور' },
  admin: { hidden: true }, lockDocuments: false,
  access: { read: selfOrManager, create: ({ req, data }) => scheduleRequest(req) && data?.person === req.user!.id &&
      data?.status === 'open' && !data.end && !data.departure && !data.history,
    update: changeEntry, delete: () => false },
  indexes: [{ fields: ['person', 'start'] }, { fields: ['person', 'status'] }],
  fields: [person(), revision(),
    { name: 'start', type: 'date', required: true, index: true, label: 'ورود' },
    { name: 'end', type: 'date', index: true, label: 'خروج' },
    { name: 'status', type: 'select', options: ['open', 'pending', 'approved', 'void'], required: true, label: 'وضعیت' },
    { name: 'arrival', type: 'select', options: verdicts, required: true, label: 'نتیجه مکان ورود' },
    { name: 'departure', type: 'select', options: verdicts, label: 'نتیجه مکان خروج' },
    { name: 'history', type: 'json', label: 'سابقه تصمیم مدیر' },
  ],
}
export const DutyPlans: CollectionConfig = {
  slug: 'attendance-plans', labels: { singular: 'موظفی', plural: 'موظفی‌های تاریخ‌دار' },
  admin: { hidden: true }, lockDocuments: false,
  access: { read: selfOrManager, create: manager, update: manager, delete: () => false },
  indexes: [{ fields: ['person', 'effective'], unique: true }],
  fields: [person(), revision(),
    { name: 'effective', type: 'text', required: true, index: true, label: 'روز اثر' },
    { name: 'dailyMinutes', type: 'number', min: 0, max: 1440, required: true, label: 'دقیقه موظفی روزانه' },
    { name: 'weekMask', type: 'number', min: 0, max: 127, required: true, label: 'روزهای کاری' },
  ],
}
export const AttendanceSites: CollectionConfig = {
  slug: 'attendance-sites', labels: { singular: 'محل ثبت حضور', plural: 'تنظیم محل ثبت حضور' },
  admin: { hidden: true }, lockDocuments: false,
  access: { read: ({ req }) => scheduleRequest(req, true), create: manager, update: manager, delete: () => false },
  fields: [revision(),
    { name: 'code', type: 'text', required: true, unique: true, label: 'شناسه محل' },
    { name: 'fence', type: 'json', label: 'مرکز و شعاع محل کافه' },
  ],
}
