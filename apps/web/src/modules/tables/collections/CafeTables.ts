import type { CollectionConfig } from 'payload'
import { APIError } from 'payload'
import { cleanFa } from '@/lib/persian'
import { allow, nobody } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { forgetTableCodes } from '../cache'
import { TABLE_NAME_MAX, TABLE_STATES } from '../limits'

/**
 * «میزها و QR»: one row per printed table card. The card's QR leads to /m/<code>; the code is
 * drawn once and never changes, so a printed card keeps working through renames. A table can be
 * switched off for a while (the menu still opens, unattributed) or blocked for good: a blocked
 * table never comes back, and its row stays (never deleted) so its code is never drawn again.
 */
export const CafeTables: CollectionConfig = {
  slug: 'cafe-tables',
  labels: { singular: { fa: 'میز', en: 'Table' }, plural: { fa: 'میزها و QR', en: 'Tables' } },
  admin: {
    group: { fa: 'آمار', en: 'Insights' },
    useAsTitle: 'name',
    defaultColumns: ['name', 'code', 'status', 'createdAt'],
    hidden: ({ user }) => !holds(user as never, 'tables'),
  },
  access: {
    read: allow('tables', 'reports'),
    create: allow('tables'),
    update: allow('tables'),
    delete: nobody,
  },
  timestamps: true,
  hooks: {
    beforeChange: [
      ({ data, originalDoc, operation }) => {
        if (typeof data.name === 'string') data.name = cleanFa(data.name).trim()
        if (operation === 'update' && originalDoc) {
          if (data.code && data.code !== originalDoc.code) throw new APIError('کد QR یک میز عوض نمی‌شود.', 400, undefined, true)
          if (originalDoc.status === 'blocked' && data.status && data.status !== 'blocked') throw new APIError('میز مسدود دیگر باز نمی‌شود. برایش میز تازه بساز.', 400, undefined, true)
          if (data.status === 'blocked' && originalDoc.status !== 'blocked') data.blockedAt = new Date().toISOString()
        }
        return data
      },
    ],
    afterChange: [() => forgetTableCodes()],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: TABLE_NAME_MAX, label: { fa: 'نام یا شماره میز', en: 'Name' } },
    { name: 'code', type: 'text', required: true, unique: true, index: true, label: { fa: 'کد QR', en: 'Code' }, admin: { readOnly: true } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      index: true,
      label: { fa: 'وضعیت', en: 'Status' },
      options: [
        { value: TABLE_STATES[0], label: { fa: 'روشن', en: 'Active' } },
        { value: TABLE_STATES[1], label: { fa: 'موقتاً خاموش', en: 'Paused' } },
        { value: TABLE_STATES[2], label: { fa: 'مسدود برای همیشه', en: 'Blocked' } },
      ],
    },
    { name: 'blockedAt', type: 'date', label: { fa: 'مسدود شده در', en: 'Blocked at' }, admin: { readOnly: true } },
  ],
}
