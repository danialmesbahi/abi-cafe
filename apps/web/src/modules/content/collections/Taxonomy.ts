import type { CollectionConfig } from 'payload'
import { allow } from '@/modules/identity/access'
import { slugField } from '@/lib/fields/slug'
import { revalidateSite } from '@/lib/revalidate'

const group = { fa: 'مجله', en: 'Journal' }

export const JournalCategories: CollectionConfig = {
  slug: 'journal-categories',
  labels: { singular: { fa: 'بخش مجله', en: 'Section' }, plural: { fa: 'بخش‌های مجله', en: 'Sections' } },
  admin: { useAsTitle: 'title', group },
  access: { read: () => true, create: allow('journal'), update: allow('journal'), delete: allow('journal') },
  hooks: { afterChange: [({ doc, req }) => (revalidateSite(['/journal'], req), doc)] },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'عنوان', en: 'Title' } },
    slugField('title'),
    { name: 'description', type: 'textarea', localized: true, label: { fa: 'توضیح', en: 'Description' } },
  ],
}

export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: { singular: { fa: 'برچسب', en: 'Tag' }, plural: { fa: 'برچسب‌ها', en: 'Tags' } },
  admin: { useAsTitle: 'title', group },
  access: { read: () => true, create: allow('journal'), update: allow('journal'), delete: allow('journal') },
  hooks: { afterChange: [({ doc, req }) => (revalidateSite(['/journal'], req), doc)] },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'عنوان', en: 'Title' } },
    slugField('title'),
  ],
}

export const Authors: CollectionConfig = {
  slug: 'authors',
  labels: { singular: { fa: 'نویسنده', en: 'Author' }, plural: { fa: 'نویسندگان', en: 'Authors' } },
  admin: { useAsTitle: 'name', group },
  access: { read: () => true, create: allow('journal'), update: allow('journal'), delete: allow('journal') },
  hooks: { afterChange: [({ doc, req }) => (revalidateSite(['/journal'], req), doc)] },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true, label: { fa: 'نام', en: 'Name' } },
    slugField('name'),
    { name: 'role', type: 'text', localized: true, label: { fa: 'نقش (مثلاً عکاس، هنرمند مهمان)', en: 'Role' } },
    { name: 'bio', type: 'textarea', localized: true, label: { fa: 'معرفی کوتاه', en: 'Bio' } },
    { name: 'avatar', type: 'upload', relationTo: 'media', label: { fa: 'تصویر', en: 'Avatar' } },
    {
      name: 'links',
      type: 'array',
      label: { fa: 'پیوندها', en: 'Links' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
