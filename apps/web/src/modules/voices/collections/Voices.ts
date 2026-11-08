import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionBeforeChangeHook, CollectionConfig, FieldAccess, Where } from 'payload'
import { APIError } from 'payload'
import { AUDIO_MIME_TYPES, VOICE_MOODS, VOICE_THEMES } from '@abi/contracts/constants'
import { allow, allowField } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { auditHooks } from '@/modules/identity/collections/AuditLog'
import { revalidateSite } from '@/lib/revalidate'
import { MOOD_LABELS, THEME_LABELS, VOICE_STATUS, PUBLIC_STATUSES } from '../constants'

const privateField: FieldAccess = ({ req }) => holds(req.user, 'voices')

const moderationGuard: CollectionBeforeChangeHook = ({ data, originalDoc, req, operation }) => {
  const status = data.status ?? originalDoc?.status
  const consent = data.consentPublish ?? originalDoc?.consentPublish
  if ((PUBLIC_STATUSES as readonly string[]).includes(status) && !consent) {
    throw new APIError('این صدا بدون اجازه انتشار فرستاده شده و نمی‌تواند عمومی شود.', 400, undefined, true)
  }
  if (operation === 'update' && req.user && data.status && data.status !== originalDoc?.status) {
    data.moderatedAt = new Date().toISOString()
    data.moderatedBy = req.user.id
  }
  return data
}

const idOf = (v: unknown): number | null => (v && typeof v === 'object' ? Number((v as { id: unknown }).id) : v == null ? null : Number(v)) || null

/** The pinned photo is public exactly while its voice is (on the wall and with consent), unless staff have hidden it. */
const syncPhoto: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  const photo = idOf(doc.photo)
  const before = idOf(previousDoc?.photo)
  const isPublic = (PUBLIC_STATUSES as readonly string[]).includes(doc.status) && Boolean(doc.consentPublish) && doc.photoShown !== false
  if (before && before !== photo) {
    // a moderator took the photo off this voice: it goes with it
    await req.payload.delete({ collection: 'voice-photos', id: before, overrideAccess: true, req }).catch(() => undefined)
  }
  if (photo) {
    // No `context` here: Payload merges an operation's context into the shared `req`, so a
    // `disableRevalidate` set for the photo would also stop this voice's own revalidation below,
    // and a voice taken off the wall would stay on the site.
    await req.payload.update({ collection: 'voice-photos', id: photo, data: { public: isPublic }, overrideAccess: true, req }).catch(() => undefined)
  }
  return doc
}
const dropPhoto: CollectionAfterDeleteHook = async ({ doc, req }) => {
  const photo = idOf(doc.photo)
  if (photo) await req.payload.delete({ collection: 'voice-photos', id: photo, overrideAccess: true, req }).catch(() => undefined)
  return doc
}

const audit = auditHooks('voices', {
  fields: ['status'],
  label: (d) => `${String(d.title || d.displayName || 'بی‌نام')} #${String(d.id)}`,
})

/**
 * Voice stories. The audio file lives in object storage (never in Postgres);
 * this row holds moderation state + metadata. Public visitors can only ever see
 * rows that are approved/featured AND carry publication consent, and never the
 * private fields (notes, hashes, moderation trail).
 */
export const Voices: CollectionConfig = {
  slug: 'voices',
  labels: { singular: { fa: 'صدا', en: 'Voice' }, plural: { fa: 'صداها', en: 'Voices' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'mood', 'theme', 'durationMs', 'consentPublish', 'createdAt'],
    group: { fa: 'نظرها', en: 'Feedback' },
    listSearchableFields: ['title', 'displayName', 'curatorCaption'],
    description: {
      fa: 'هیچ صدایی خودکار منتشر نمی‌شود. فقط صداهای «تأیید شده» یا «برگزیده» که اجازه انتشار دارند در سایت دیده می‌شوند.',
      en: 'Nothing is published automatically.',
    },
  },
  defaultSort: '-createdAt',
  access: {
    read: ({ req }) => {
      if (holds(req.user, 'voices')) return true
      const publicOnly: Where = { and: [{ status: { in: [...PUBLIC_STATUSES] } }, { consentPublish: { equals: true } }] }
      return publicOnly
    },
    create: () => false, // public uploads go through /api/public/voices
    update: allow('voices'),
    delete: allow('staff'),
  },
  upload: {
    // Payload re-sniffs content: audio-only WebM/MP4 recordings are detected as their
    // container type (video/webm, video/mp4). The public route has already verified the
    // audio container by magic bytes, so container-level types are accepted here.
    mimeTypes: [...AUDIO_MIME_TYPES, 'audio/m4a', 'video/webm', 'video/mp4'],
    filesRequiredOnCreate: true,
  },
  hooks: {
    beforeChange: [moderationGuard],
    afterChange: [syncPhoto, ({ doc, req }) => (revalidateSite(['/', '/voices'], req), doc), audit.afterChange],
    afterDelete: [dropPhoto, ({ doc, req }) => (revalidateSite(['/', '/voices'], req), doc), audit.afterDelete],
  },
  fields: [
    {
      name: 'moderation',
      type: 'ui',
      admin: { components: { Field: '/modules/voices/admin/ModerationPanel#ModerationPanel' } },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: VOICE_STATUS.map((s) => ({ value: s.value, label: { fa: s.fa, en: s.en } })),
      label: { fa: 'وضعیت', en: 'Status' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'consentPublish',
      type: 'checkbox',
      defaultValue: false,
      label: { fa: 'فرستنده اجازه انتشار داده است', en: 'Publication consent' },
      admin: { position: 'sidebar', readOnly: true },
      access: { update: () => false },
    },
    { name: 'title', type: 'text', maxLength: 80, label: { fa: 'عنوان', en: 'Title' } },
    { name: 'displayName', type: 'text', maxLength: 40, label: { fa: 'نام (به انتخاب فرستنده)', en: 'Display name' } },
    {
      type: 'row',
      fields: [
        {
          name: 'mood',
          type: 'select',
          required: true,
          options: VOICE_MOODS.map((m) => ({ value: m, label: MOOD_LABELS[m] })),
          label: { fa: 'حال', en: 'Mood' },
        },
        {
          name: 'theme',
          type: 'select',
          required: true,
          index: true,
          options: VOICE_THEMES.map((t) => ({ value: t, label: THEME_LABELS[t] })),
          label: { fa: 'موضوع', en: 'Theme' },
        },
      ],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'voice-photos',
      label: { fa: 'عکسی که مهمان کنار صدایش گذاشته', en: 'Guest photo' },
      admin: { description: { fa: 'اگر عکس مناسب نیست، «نمایش عکس» را خاموش کن؛ عکس و صدا سر جایشان می‌مانند.', en: 'Hide it if unsuitable; the photo and the voice stay.' } },
    },
    {
      name: 'photoShown',
      type: 'checkbox',
      defaultValue: true,
      label: { fa: 'نمایش عکس روی سایت', en: 'Show the photo on the site' },
      admin: { description: { fa: 'خاموش: عکس فقط برای کارکنان دیده می‌شود و روی برچسب نوار و دیوار صداها نمی‌آید.', en: 'Off: only staff see the photo.' } },
    },
    {
      name: 'curatorCaption',
      type: 'textarea',
      maxLength: 240,
      label: { fa: 'یادداشت کیوریتور (عمومی)', en: 'Curator caption (public)' },
      admin: { description: { fa: 'یک جمله کوتاه که کنار صدا نمایش داده می‌شود.', en: 'Shown next to the voice.' } },
    },
    { name: 'durationMs', type: 'number', required: true, label: { fa: 'مدت (میلی‌ثانیه)', en: 'Duration (ms)' }, admin: { readOnly: true } },
    { name: 'peaks', type: 'json', required: true, admin: { hidden: true } },
    { name: 'source', type: 'select', defaultValue: 'web', options: ['web', 'upload', 'survey'], admin: { readOnly: true, position: 'sidebar' } },
    {
      name: 'survey',
      type: 'relationship',
      relationTo: 'surveys',
      admin: { readOnly: true, position: 'sidebar' },
      access: { read: privateField },
    },
    {
      name: 'moderatorNotes',
      type: 'textarea',
      label: { fa: 'یادداشت داخلی (خصوصی)', en: 'Internal notes' },
      access: { read: privateField },
    },
    {
      name: 'moderatedBy',
      type: 'relationship',
      relationTo: 'users',
      admin: { readOnly: true, position: 'sidebar' },
      access: { read: privateField },
    },
    { name: 'moderatedAt', type: 'date', admin: { readOnly: true, position: 'sidebar' }, access: { read: privateField } },
    // whose card left it, if any: only the card's own page and the staff ever follow this
    { name: 'member', type: 'relationship', relationTo: 'members', index: true, admin: { hidden: true }, access: { read: allowField('voices', 'staff'), create: () => false, update: () => false } },
    { name: 'ipHash', type: 'text', index: true, admin: { hidden: true }, access: { read: () => false } },
  ],
}
