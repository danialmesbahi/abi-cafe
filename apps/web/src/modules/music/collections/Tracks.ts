import type { CollectionConfig, Where } from 'payload'
import { AUDIO_MIME_TYPES } from '@abi/contracts/constants'
import { allow } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { revalidateSite } from '@/lib/revalidate'

export const SLEEVE_TONES = [
  { value: 'sky', label: 'آبی آسمانی' },
  { value: 'cream', label: 'کرم' },
  { value: 'navy', label: 'سرمه‌ای' },
  { value: 'red', label: 'قرمز' },
  { value: 'palm', label: 'سبز نخلی' },
  { value: 'sand', label: 'شنی' },
] as const

/**
 * Cafe Abi's own music: the records on the homepage gramophone.
 * The audio file lives in object storage; this row holds the sleeve and story.
 */
export const Tracks: CollectionConfig = {
  slug: 'tracks',
  labels: { singular: { fa: 'صفحه موسیقی', en: 'Track' }, plural: { fa: 'موسیقی آبی (گرامافون)', en: 'Tracks' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'artist', 'published', 'order'],
    group: { fa: 'سایت', en: 'Site' },
    description: {
      fa: 'هر صفحه روی گرامافون صفحه اول نمایش داده می‌شود. فایل صوتی (mp3، m4a، ogg، wav) و یک طرح جلد بگذارید.',
      en: 'Records on the homepage gramophone.',
    },
  },
  defaultSort: 'order',
  access: {
    read: ({ req }) => {
      if (holds(req.user, 'music')) return true
      const published: Where = { published: { equals: true } }
      return published
    },
    create: allow('music'),
    update: allow('music'),
    delete: allow('music'),
  },
  upload: {
    mimeTypes: [...AUDIO_MIME_TYPES, 'audio/m4a', 'video/webm', 'video/mp4'],
    filesRequiredOnCreate: true,
  },
  hooks: {
    afterChange: [({ doc, req }) => (revalidateSite(['/'], req), doc)],
    afterDelete: [({ doc, req }) => (revalidateSite(['/'], req), doc)],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'نام آهنگ', en: 'Title' } },
    { name: 'artist', type: 'text', localized: true, label: { fa: 'هنرمند', en: 'Artist' } },
    {
      name: 'note',
      type: 'textarea',
      localized: true,
      maxLength: 200,
      label: { fa: 'یک جمله درباره این آهنگ', en: 'Short note' },
    },
    { name: 'sleeve', type: 'upload', relationTo: 'media', label: { fa: 'طرح جلد صفحه', en: 'Sleeve art' } },
    {
      type: 'row',
      fields: [
        { name: 'tone', type: 'select', options: [...SLEEVE_TONES], defaultValue: 'sky', label: { fa: 'رنگ برچسب صفحه', en: 'Label tone' } },
        { name: 'order', type: 'number', defaultValue: 10, label: { fa: 'ترتیب', en: 'Order' } },
      ],
    },
    {
      name: 'duration',
      type: 'number',
      min: 0,
      label: { fa: 'مدت (ثانیه)', en: 'Length (seconds)' },
      admin: { readOnly: true, description: { fa: 'از خود فایل خوانده می‌شود.', en: 'Read from the file.' } },
    },
    { name: 'published', type: 'checkbox', defaultValue: true, label: { fa: 'روی گرامافون نمایش داده شود', en: 'Published' }, admin: { position: 'sidebar' } },
  ],
}
