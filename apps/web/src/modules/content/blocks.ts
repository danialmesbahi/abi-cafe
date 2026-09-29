import type { Block } from 'payload'

/** Rich-text blocks available inside journal articles. Rendered by modules/content/components/RichText. */

export const FigureBlock: Block = {
  slug: 'figure',
  labels: { singular: { fa: 'عکس', en: 'Figure' }, plural: { fa: 'عکس‌ها', en: 'Figures' } },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text', localized: true, label: { fa: 'زیرنویس', en: 'Caption' } },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'wide',
      options: [
        { value: 'inline', label: { fa: 'هم‌عرض متن', en: 'Inline' } },
        { value: 'wide', label: { fa: 'پهن', en: 'Wide' } },
        { value: 'full', label: { fa: 'تمام‌عرض', en: 'Full bleed' } },
        { value: 'margin', label: { fa: 'حاشیه (کنار متن)', en: 'Margin' } },
      ],
    },
  ],
}

export const GalleryBlock: Block = {
  slug: 'gallery',
  labels: { singular: { fa: 'گالری', en: 'Gallery' }, plural: { fa: 'گالری‌ها', en: 'Galleries' } },
  fields: [
    { name: 'title', type: 'text', localized: true, label: { fa: 'عنوان', en: 'Title' } },
    {
      name: 'images',
      type: 'array',
      minRows: 2,
      maxRows: 24,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', localized: true },
      ],
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'strip',
      options: [
        { value: 'strip', label: { fa: 'نوار افقی', en: 'Strip' } },
        { value: 'contact', label: { fa: 'برگهٔ کنتاکت (شبکه)', en: 'Contact sheet' } },
      ],
    },
  ],
}

export const EmbedBlock: Block = {
  slug: 'embed',
  labels: { singular: { fa: 'ویدیو / پست', en: 'Embed' }, plural: { fa: 'ویدیوها', en: 'Embeds' } },
  fields: [
    {
      name: 'url',
      type: 'text',
      required: true,
      label: { fa: 'نشانی (آپارات، یوتیوب، ویمئو یا اینستاگرام)', en: 'URL' },
      validate: (v: string | null | undefined) =>
        !v || /^https:\/\/(www\.)?(youtube\.com|youtu\.be|aparat\.com|vimeo\.com|instagram\.com)\//.test(v)
          ? true
          : 'فقط آپارات، یوتیوب، ویمئو یا اینستاگرام',
    },
    { name: 'caption', type: 'text', localized: true },
  ],
}

export const PullQuoteBlock: Block = {
  slug: 'pullQuote',
  labels: { singular: { fa: 'نقل‌قول برجسته', en: 'Pull quote' }, plural: { fa: 'نقل‌قول‌ها', en: 'Pull quotes' } },
  fields: [
    { name: 'quote', type: 'textarea', required: true, localized: true },
    { name: 'attribution', type: 'text', localized: true },
  ],
}

export const QABlock: Block = {
  slug: 'qa',
  labels: { singular: { fa: 'پرسش و پاسخ', en: 'Q&A' }, plural: { fa: 'پرسش و پاسخ', en: 'Q&A' } },
  fields: [
    {
      name: 'pairs',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'question', type: 'textarea', required: true, localized: true },
        { name: 'answer', type: 'textarea', required: true, localized: true },
      ],
    },
  ],
}

export const articleBlocks = [FigureBlock, GalleryBlock, EmbedBlock, PullQuoteBlock, QABlock]
