import type { Field, FieldHook } from 'payload'
import { slugify } from '@/lib/slugify'

const formatSlug =
  (fallback: string): FieldHook =>
  ({ value, data, originalDoc }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = data?.[fallback] ?? originalDoc?.[fallback]
    return typeof source === 'string' ? slugify(source) : value
  }

/** URL slug: auto-derived from `from` when left empty. Persian letters are allowed. */
export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  label: { fa: 'نامک (آدرس)', en: 'Slug' },
  admin: {
    position: 'sidebar',
    description: { fa: 'اگر خالی بماند از عنوان ساخته می‌شود. ترجیحاً انگلیسی و کوتاه.', en: 'Auto-generated from title when empty.' },
  },
  hooks: { beforeValidate: [formatSlug(from)] },
})
