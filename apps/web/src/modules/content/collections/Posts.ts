import type { CollectionConfig, FieldHook } from 'payload'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { allow, allowField, publishedOrStaff } from '@/modules/identity/access'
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

const GUEST = {
  /** who wrote a guest's story, and the café's words back to them, are the journal room's own */
  access: { read: allowField('journal'), create: allowField('journal'), update: allowField('journal') },
}

const audit = auditHooks('posts', { fields: ['_status'], label: (d) => String(d.title ?? d.id) })

/** Addresses under /journal that belong to the journal itself, never to a story. */
const TAKEN = new Set(['page', 'category', 'author', 'tag', 'search', 'write', 'mine'])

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
        if (TAKEN.has(data.slug)) data.slug = `${data.slug}-abi`
        if (data._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
        // a guest's story that goes on the site has been accepted, whoever published it
        if (data._status === 'published' && data.guestState) data.guestState = 'accepted'
        return data
      },
    ],
    afterChange: [
      ({ doc, req }) => (revalidateSite(['/', '/journal', `/journal/${doc.slug}`], req), doc),
      audit.afterChange,
    ],
    // a story takes its guestbook and its likes with it
    beforeDelete: [
      async ({ id, req }) => {
        await req.payload.delete({ collection: 'journal-marks', where: { post: { equals: id } }, overrideAccess: true, req })
        await req.payload.delete({ collection: 'journal-notes', where: { post: { equals: id } }, overrideAccess: true, req })
      },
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
          label: { fa: 'برای جست‌وجو و پاسخ‌ها', en: 'For search and answers' },
          fields: [
            {
              name: 'keyPoints',
              type: 'array',
              maxRows: 5,
              label: { fa: 'در یک نگاه (نکته‌های اصلی)', en: 'Key points' },
              admin: { description: { fa: 'سه تا پنج جمله کامل و دقیق: جواب خواننده را همان بالا می‌دهد و موتورهای پاسخ همین‌ها را نقل می‌کنند.', en: 'Three to five complete sentences.' } },
              fields: [{ name: 'text', type: 'text', required: true, maxLength: 220, label: { fa: 'نکته', en: 'Point' } }],
            },
            {
              name: 'sources',
              type: 'array',
              maxRows: 12,
              label: { fa: 'منابع', en: 'Sources' },
              fields: [
                { name: 'title', type: 'text', required: true, maxLength: 160, label: { fa: 'نام منبع', en: 'Title' } },
                { name: 'url', type: 'text', maxLength: 500, label: { fa: 'نشانی', en: 'URL' } },
              ],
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
    {
      name: 'pinned',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      label: { fa: 'قاب بزرگ مجله', en: 'Lead story' },
      admin: { position: 'sidebar', description: { fa: 'بالای مجله، در قاب بزرگ. بدون آن تازه‌ترین نوشته آنجاست.', en: 'Leads the journal.' } },
    },
    {
      name: 'notesOpen',
      type: 'checkbox',
      defaultValue: true,
      label: { fa: 'دفتر یادبود باز است', en: 'Guestbook open' },
      admin: { position: 'sidebar' },
    },
    // a guest's own story (sent from /journal/write): a draft with its writer's card on it
    { name: 'member', type: 'relationship', relationTo: 'members', index: true, label: { fa: 'مهمان نویسنده', en: 'Guest writer' }, admin: { position: 'sidebar', readOnly: true }, ...GUEST },
    {
      name: 'guestState',
      type: 'select',
      index: true,
      label: { fa: 'نوشته مهمان', en: 'Guest story' },
      options: [
        { value: 'waiting', label: { fa: 'منتظر خواندن', en: 'Waiting' } },
        { value: 'returned', label: { fa: 'برگشته برای ویرایش', en: 'Returned' } },
        { value: 'accepted', label: { fa: 'پذیرفته', en: 'Accepted' } },
      ],
      admin: { position: 'sidebar', readOnly: true },
      ...GUEST,
    },
    { name: 'guestNote', type: 'textarea', maxLength: 500, label: { fa: 'پیام کافه به نویسنده مهمان', en: 'Note to the guest' }, admin: { position: 'sidebar' }, ...GUEST },
    { name: 'guestAt', type: 'date', label: { fa: 'زمان رسیدن', en: 'Sent at' }, admin: { position: 'sidebar', readOnly: true }, ...GUEST },
  ],
}
