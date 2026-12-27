import type { CollectionConfig } from 'payload'
import { allow, allowField, nobody } from '@/modules/identity/access'
import { CALL_REASON_KEYS } from '../limits'

/**
 * «صدا زدن»: a guest at a table calls the counter (modules/tables/calls.ts). Calls are written
 * only by the server's own routes and actions; a call is over by age, never by a cron.
 */
export const TableCalls: CollectionConfig = {
  slug: 'table-calls',
  labels: { singular: { fa: 'صدا زدن', en: 'Table call' }, plural: { fa: 'صدا زدن‌ها', en: 'Table calls' } },
  admin: { group: { fa: 'آمار', en: 'Insights' }, hidden: true },
  access: { read: allow('tables', 'reports'), create: nobody, update: nobody, delete: nobody },
  timestamps: true,
  fields: [
    { name: 'table', type: 'relationship', relationTo: 'cafe-tables', required: true, index: true },
    { name: 'tableName', type: 'text', required: true },
    { name: 'reason', type: 'select', required: true, options: CALL_REASON_KEYS },
    { name: 'status', type: 'select', required: true, index: true, defaultValue: 'open', options: ['open', 'coming', 'canceled'] },
    // who is calling: always, but for an urgent call, which asks nobody to sign in
    { name: 'member', type: 'relationship', relationTo: 'members', index: true, admin: { hidden: true }, access: { read: allowField('tables', 'staff'), create: () => false, update: () => false } },
    { name: 'ackedBy', type: 'relationship', relationTo: 'users' },
    { name: 'ackedName', type: 'text' },
    { name: 'ackedAt', type: 'date' },
  ],
}

/** Who answers each reason: one row per reason, set in «میزها و QR». */
export const CallDuties: CollectionConfig = {
  slug: 'call-duties',
  labels: { singular: { fa: 'مسئول صدا زدن', en: 'Call duty' }, plural: { fa: 'مسئولان صدا زدن', en: 'Call duties' } },
  admin: { group: { fa: 'آمار', en: 'Insights' }, hidden: true },
  access: { read: allow('tables'), create: allow('tables'), update: allow('tables'), delete: nobody },
  fields: [
    { name: 'reason', type: 'select', required: true, unique: true, options: CALL_REASON_KEYS },
    { name: 'staff', type: 'relationship', relationTo: 'users', hasMany: true },
  ],
}
