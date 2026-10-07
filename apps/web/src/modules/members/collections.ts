import type { CollectionConfig } from 'payload'
import { PHOTO_MIME_TYPES } from '@abi/contracts/constants'
import { NAME_MAX } from '@abi/contracts/games'
import { cleanFa } from '@/lib/persian'
import { allow } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'

/**
 * «کارت آبی»: guests' own cards, kept apart from the staff's `users`. A guest never signs in to
 * Payload: the site's routes (`app/api/public/members/*`) sign them in with a code by SMS and an
 * httpOnly cookie of their own (see ./server.ts). Staff read and edit cards only through these
 * collections' rules.
 */
const group = { fa: 'مهمان‌ها', en: 'Guests' }
const hidden = ({ user }: { user: unknown }) => !holds(user as never, 'staff')

export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: { fa: 'کارت آبی', en: 'Member' }, plural: { fa: 'کارت‌های آبی', en: 'Members' } },
  admin: { group, useAsTitle: 'name', defaultColumns: ['name', 'phoneMasked', 'status', 'lastSeenAt', 'createdAt'], hidden },
  access: { read: allow('staff'), create: () => false, update: allow('staff'), delete: allow('staff') },
  timestamps: true,
  fields: [
    // the number is only ever looked up by its HMAC, and kept sealed (AES-GCM) for the staff's book
    { name: 'phoneKey', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'phoneSealed', type: 'text', required: true, admin: { hidden: true } },
    { name: 'phoneMasked', type: 'text', label: { fa: 'شماره', en: 'Phone' }, admin: { readOnly: true } },
    {
      name: 'name',
      type: 'text',
      maxLength: NAME_MAX,
      label: { fa: 'اسم', en: 'Name' },
      hooks: { beforeChange: [({ value }) => (typeof value === 'string' ? cleanFa(value) : value)] },
    },
    { name: 'avatar', type: 'text', defaultValue: 'cappuccino', label: { fa: 'نوشیدنی', en: 'Drink' } },
    { name: 'photo', type: 'upload', relationTo: 'member-photos', label: { fa: 'عکس', en: 'Photo' } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      index: true,
      label: { fa: 'وضعیت', en: 'Status' },
      options: [
        { value: 'active', label: { fa: 'فعال', en: 'Active' } },
        { value: 'blocked', label: { fa: 'مسدود', en: 'Blocked' } },
      ],
    },
    { name: 'consentAt', type: 'date', label: { fa: 'پذیرش حریم خصوصی', en: 'Consent' }, admin: { readOnly: true } },
    { name: 'consentVersion', type: 'text', admin: { readOnly: true } },
    { name: 'marketingOptIn', type: 'checkbox', defaultValue: false, label: { fa: 'پیامک خبری می‌خواهد', en: 'Marketing SMS' }, admin: { readOnly: true } },
    { name: 'lastSeenAt', type: 'date', index: true, label: { fa: 'آخرین بازدید', en: 'Last seen' }, admin: { readOnly: true } },
    { name: 'staffNote', type: 'textarea', maxLength: 500, label: { fa: 'یادداشت کارکنان', en: 'Staff note' } },
  ],
}

export const MemberSessions: CollectionConfig = {
  slug: 'member-sessions',
  labels: { singular: { fa: 'ورود کارت', en: 'Member session' }, plural: { fa: 'ورودهای کارت', en: 'Member sessions' } },
  admin: { group, hidden: true },
  access: { read: allow('staff'), create: () => false, update: () => false, delete: allow('staff') },
  timestamps: true,
  fields: [
    { name: 'member', type: 'relationship', relationTo: 'members', required: true, index: true },
    { name: 'secretHash', type: 'text', required: true },
    { name: 'expiresAt', type: 'date', required: true, index: true },
    { name: 'lastSeenAt', type: 'date' },
    { name: 'device', type: 'text', maxLength: 80 },
  ],
}

/** One code sent by SMS. Only its HMAC is kept, and only for a day (for the daily limit). */
export const MemberCodes: CollectionConfig = {
  slug: 'member-codes',
  labels: { singular: { fa: 'کد ورود', en: 'Sign-in code' }, plural: { fa: 'کدهای ورود', en: 'Sign-in codes' } },
  admin: { group, hidden: true },
  access: { read: allow('staff'), create: () => false, update: () => false, delete: allow('staff') },
  timestamps: true,
  fields: [
    { name: 'phoneKey', type: 'text', required: true, index: true },
    { name: 'codeHash', type: 'text', required: true },
    { name: 'expiresAt', type: 'date', required: true },
    { name: 'tries', type: 'number', defaultValue: 0 },
    { name: 'used', type: 'checkbox', defaultValue: false },
  ],
}

/**
 * The face on a card. Shown with the guest's name wherever it appears, with no review (the
 * manager's choice); staff can remove it from the card. Re-encoded to WebP, so the original
 * file and its EXIF/GPS are never stored.
 */
export const MemberPhotos: CollectionConfig = {
  slug: 'member-photos',
  labels: { singular: { fa: 'عکس کارت', en: 'Member photo' }, plural: { fa: 'عکس کارت‌ها', en: 'Member photos' } },
  admin: { group, hidden },
  access: { read: () => true, create: () => false, update: allow('staff'), delete: allow('staff') },
  upload: {
    mimeTypes: [...PHOTO_MIME_TYPES],
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 640, height: 640, fit: 'cover', withoutEnlargement: true },
    imageSizes: [{ name: 'face', width: 160, height: 160, fit: 'cover', formatOptions: { format: 'webp', options: { quality: 80 } } }],
    adminThumbnail: 'face',
  },
  fields: [],
}

export const memberCollections = [Members, MemberSessions, MemberCodes, MemberPhotos]
