import type { CollectionConfig } from 'payload'
import { ANALYTICS_EVENTS } from '@abi/contracts/constants'
import { allow, nobody } from '@/modules/identity/access'

/**
 * First-party, cookieless product analytics. No IPs, no user agents, no persistent ids:
 * only an event name, a path, a per-tab random session id and a coarse device class.
 * Old rows are purged by the `purgeAnalytics` job.
 */
export const AnalyticsEvents: CollectionConfig = {
  slug: 'analytics-events',
  labels: { singular: { fa: 'رویداد', en: 'Event' }, plural: { fa: 'رویدادهای آماری', en: 'Analytics events' } },
  admin: {
    group: { fa: 'آمار', en: 'Insights' },
    defaultColumns: ['name', 'path', 'source', 'device', 'createdAt'],
    useAsTitle: 'name',
  },
  access: { read: allow('reports'), create: nobody, update: nobody, delete: allow('staff') },
  fields: [
    { name: 'name', type: 'select', options: [...ANALYTICS_EVENTS], required: true, index: true },
    { name: 'path', type: 'text', required: true, index: true },
    { name: 'sid', type: 'text', index: true },
    { name: 'source', type: 'text', index: true },
    { name: 'ref', type: 'text' },
    { name: 'device', type: 'select', options: ['mobile', 'tablet', 'desktop'] },
    { name: 'props', type: 'json' },
  ],
}
