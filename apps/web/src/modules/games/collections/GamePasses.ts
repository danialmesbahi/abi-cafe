import type { CollectionConfig } from 'payload'
import { NAME_MAX } from '@abi/contracts/games'
import { allow, allowField } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'

/**
 * «بلیت بازی»: one pass, one person, 24 hours in the games section. The counter makes them
 * (room «بلیت بازی»); a guest's phone claims one with its code. Only the code's HMAC is looked
 * up; the code itself is kept sealed only until someone uses it (so the counter can show it
 * again), then forgotten.
 */
export const GamePasses: CollectionConfig = {
  slug: 'game-passes',
  labels: { singular: { fa: 'بلیت بازی', en: 'Game pass' }, plural: { fa: 'بلیت‌های بازی', en: 'Game passes' } },
  admin: {
    group: { fa: 'نظرها', en: 'Feedback' },
    useAsTitle: 'guestName',
    defaultColumns: ['createdAt', 'status', 'guestName', 'expiresAt'],
    hidden: ({ user }) => !holds(user as never, 'games'),
  },
  access: {
    read: allow('games'),
    create: allow('games'),
    update: allow('games'),
    delete: allow('staff'),
  },
  timestamps: true,
  fields: [
    { name: 'codeHash', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'codeSealed', type: 'text', admin: { hidden: true } },
    { name: 'batch', type: 'text', index: true, label: { fa: 'میز', en: 'Batch' }, admin: { readOnly: true } },
    { name: 'seat', type: 'number', label: { fa: 'نفر', en: 'Seat' }, admin: { readOnly: true } },
    { name: 'issuedBy', type: 'relationship', relationTo: 'users', label: { fa: 'صادر کرده', en: 'Issued by' }, admin: { readOnly: true } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      label: { fa: 'وضعیت', en: 'Status' },
      options: [
        { value: 'new', label: { fa: 'منتظر اسکن', en: 'Unused' } },
        { value: 'active', label: { fa: 'فعال', en: 'Active' } },
        { value: 'revoked', label: { fa: 'باطل', en: 'Revoked' } },
      ],
    },
    { name: 'activatedAt', type: 'date', label: { fa: 'اولین ورود', en: 'First used' }, admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'expiresAt', type: 'date', required: true, index: true, label: { fa: 'اعتبار تا', en: 'Valid until' }, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'deviceHash', type: 'text', admin: { hidden: true } },
    { name: 'member', type: 'relationship', relationTo: 'members', index: true, admin: { hidden: true }, access: { read: allowField('games', 'staff'), create: () => false, update: () => false } },
    { name: 'guestName', type: 'text', maxLength: NAME_MAX, label: { fa: 'اسم مهمان', en: 'Guest name' } },
    { name: 'avatar', type: 'text', label: { fa: 'نوشیدنی مهمان', en: 'Avatar' }, admin: { readOnly: true } },
  ],
}
