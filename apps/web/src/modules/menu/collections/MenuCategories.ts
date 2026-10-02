import type { CollectionConfig } from 'payload'
import { allow } from '@/modules/identity/access'
import { revalidateSite } from '@/lib/revalidate'
import { slugField } from '@/lib/fields/slug'
import { EMBLEMS, INKS } from '../constants'

export const MenuCategories: CollectionConfig = {
  slug: 'menu-categories',
  labels: { singular: { fa: 'دسته منو', en: 'Menu category' }, plural: { fa: 'دسته‌های منو', en: 'Menu categories' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'visible', 'emblem'],
    group: { fa: 'منو', en: 'Menu' },
    description: { fa: 'ترتیب با عدد «ترتیب» تعیین می‌شود (کوچک‌تر = بالاتر).', en: 'Lower order appears first.' },
  },
  defaultSort: 'order',
  access: { read: () => true, create: allow('menu'), update: allow('menu'), delete: allow('menu') },
  hooks: {
    afterChange: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
    afterDelete: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'عنوان', en: 'Title' } },
    slugField('title'),
    {
      name: 'intro',
      type: 'textarea',
      localized: true,
      label: { fa: 'یک خط معرفی (اختیاری)', en: 'Intro line' },
      maxLength: 160,
    },
    {
      type: 'row',
      fields: [
        { name: 'order', type: 'number', defaultValue: 10, required: true, label: { fa: 'ترتیب', en: 'Order' } },
        { name: 'emblem', type: 'select', options: [...EMBLEMS], defaultValue: 'cup', label: { fa: 'نقش تمبر', en: 'Stamp emblem' } },
        { name: 'ink', type: 'select', options: [...INKS], defaultValue: 'clay', label: { fa: 'رنگ جوهر', en: 'Ink colour' } },
      ],
    },
    { name: 'visible', type: 'checkbox', defaultValue: true, label: { fa: 'در منو نمایش داده شود', en: 'Visible' } },
    {
      name: 'notes',
      type: 'array',
      label: { fa: 'کادرهای توضیح (مثل «سیروپ‌های انتخابی»)', en: 'Notes' },
      labels: { singular: { fa: 'کادر', en: 'Note' }, plural: { fa: 'کادرها', en: 'Notes' } },
      fields: [
        { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'عنوان', en: 'Title' } },
        { name: 'body', type: 'textarea', required: true, localized: true, label: { fa: 'متن', en: 'Body' } },
      ],
    },
  ],
}
