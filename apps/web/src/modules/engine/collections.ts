import type { CollectionConfig, GlobalConfig } from 'payload'
import { DEFAULT_MODES } from './sections'

/**
 * «موتورخانه»: the developer's switches and its log. Nobody reaches either through Payload (REST,
 * the raw panel, staff keys): every rule is `false`. Only ./server.ts reads and writes them, with
 * `overrideAccess`, after checking the owner, the second code and the panel's own session.
 */
const closed = { read: () => false, create: () => false, update: () => false, delete: () => false }

export const EngineRoom: GlobalConfig = {
  slug: 'engine-room',
  label: { fa: 'موتورخانه', en: 'Engine room' },
  admin: { hidden: true },
  access: { read: () => false, update: () => false },
  fields: [
    { name: 'modes', type: 'json', defaultValue: DEFAULT_MODES },
    // the last second-code step used, so a code is good once (no replay)
    { name: 'lastStep', type: 'number', defaultValue: 0 },
    // wrong codes in a row, and the lock they set
    { name: 'fails', type: 'number', defaultValue: 0 },
    { name: 'lockedUntil', type: 'date' },
  ],
}

export const EngineLog: CollectionConfig = {
  slug: 'engine-log',
  labels: { singular: { fa: 'دفتر موتورخانه', en: 'Engine log' }, plural: { fa: 'دفتر موتورخانه', en: 'Engine log' } },
  admin: { hidden: true },
  access: closed,
  timestamps: true,
  fields: [
    { name: 'event', type: 'select', required: true, index: true, options: ['enter', 'fail', 'locked', 'switch', 'leave'] },
    { name: 'who', type: 'text' },
    { name: 'section', type: 'text' },
    { name: 'side', type: 'text' },
    { name: 'before', type: 'text' },
    { name: 'after', type: 'text' },
    { name: 'device', type: 'text' },
  ],
}
