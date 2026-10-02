import type { CollectionConfig, FieldHook } from 'payload'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { allow, publishedOrStaff } from '@/modules/identity/access'
import { auditHooks } from '@/modules/identity/collections/AuditLog'
import { slugField } from '@/lib/fields/slug'
import { revalidateSite } from '@/lib/revalidate'
import { readingMinutes } from '@/lib/persian'
import { articleBlocks } from '../blocks'
import { lexicalToPlainText } from '../lexical-text'

const computeReadingTime: FieldHook = ({ siblingData }) => {
  const text = lexicalToPlainText(siblingData?.content)
  return readingMinutes(text)
}

const audit = auditHooks('posts', { fields: ['_status'], label: (d) => String(d.title ?? d.id) })

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: { fa: 'نوشته', en: 'Post' }, plural: { fa: 'نوشته‌ها', en: 'Posts' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    group: { fa: 'مجله', en: 'Journal' },
    preview: (doc) => (doc?.slug ? `/journal/${doc.slug}` : null),
  },
  defaultSort: '-publishedAt',
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 30 },
  access: { read: publishedOrStaff, create: allow('journal'), update: allow('journal'), delete: allow('journal') },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
        return data
      },
    ],
    afterChange: [
      ({ doc, req }) => (revalidateSite(['/', '/journal', `/journal/${doc.slug}`], req), doc),
      audit.afterChange,
    ],
    afterDelete: [({ doc, req }) => (revalidateSite(['/', '/journal'], req), doc), audit.afterDelete],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { fa: 'متن', en: 'Content' },
          fields: [
            { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'عنوان', en: 'Title' } },
            {
              name: 'excerpt',
              type: 'textarea',
              localized: true,
              maxLength: 280,
              label: { fa: 'چکیده (زیرعنوان)', en: 'Standfirst' },
            },
            { name: 'cover', type: 'upload', relationTo: 'media', label: { fa: 'تصویر اصلی', en: 'Cover' } },
            {
              name: 'content',
              type: 'richText',
              localized: true,
              label: { fa: 'متن', en: 'Body' },
              editor: lexicalEditor({
                features: ({ defaultFeatures }) => [
                  ...defaultFeatures.filter((f) => !['upload', 'relationship'].includes(f.key)),
                  HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
                  BlocksFeature({ blocks: articleBlocks }),
                  FixedToolbarFeature(),
                ],
              }),
            },
          ],
        },
        {
          label: { fa: 'چیدمان و ارتباط', en: 'Layout & links' },
          fields: [
            {
              name: 'layout',
              type: 'select',
              defaultValue: 'essay',
              label: { fa: 'قالب مقاله', en: 'Article layout' },
              options: [
                { value: 'essay', label: { fa: 'جستار / داستان', en: 'Essay' } },
                { value: 'interview', label: { fa: 'گفت‌وگو', en: 'Interview' } },
                { value: 'photo', label: { fa: 'روایت تصویری', en: 'Photo story' } },
                { value: 'news', label: { fa: 'خبر کوتاه', en: 'News' } },
              ],
            },
            {
              name: 'relatedPosts',
              type: 'relationship',
              relationTo: 'posts',
              hasMany: true,
              maxRows: 3,
              label: { fa: 'نوشته‌های مرتبط (اختیاری؛ در غیر این صورت خودکار)', en: 'Related posts' },
              filterOptions: ({ id }) => ({ id: { not_equals: id } }),
            },
          ],
        },
      ],
    },
    slugField('title'),
    {
      name: 'publishedAt',
      type: 'date',
      index: true,
      label: { fa: 'تاریخ انتشار', en: 'Published at' },
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'journal-categories',
      index: true,
      label: { fa: 'بخش', en: 'Section' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'authors',
      type: 'relationship',
      relationTo: 'authors',
      hasMany: true,
      label: { fa: 'نویسندگان', en: 'Authors' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      label: { fa: 'برچسب‌ها', en: 'Tags' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'readingTime',
      type: 'number',
      label: { fa: 'زمان مطالعه (دقیقه)', en: 'Reading time' },
      admin: { position: 'sidebar', readOnly: true },
      hooks: { beforeChange: [computeReadingTime] },
    },
  ],
}
