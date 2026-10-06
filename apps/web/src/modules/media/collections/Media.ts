import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'
import sharp from 'sharp'
import { allow, MEDIA_KEYS } from '@/modules/identity/access'

/** Tiny blurred placeholder so images fade in from their own colours instead of grey boxes. */
const blurPlaceholder: CollectionBeforeChangeHook = async ({ data, req }) => {
  const file = req.file
  if (!file?.data || !file.mimetype?.startsWith('image/')) return data
  try {
    const buf = await sharp(file.data).resize(16, 16, { fit: 'inside' }).webp({ quality: 40 }).toBuffer()
    data.blurDataURL = `data:image/webp;base64,${buf.toString('base64')}`
  } catch {
    // placeholder is a nicety; never block an upload because of it
  }
  return data
}

/** Images for menu, journal, homepage. Audio lives in the `voices` domain, not here. */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: { fa: 'تصویر', en: 'Image' }, plural: { fa: 'رسانه', en: 'Media' } },
  admin: { group: { fa: 'محتوا', en: 'Content' }, useAsTitle: 'alt' },
  access: { read: () => true, create: allow(...MEDIA_KEYS), update: allow(...MEDIA_KEYS), delete: allow(...MEDIA_KEYS) },
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    crop: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    imageSizes: [
      { name: 'thumb', width: 320, height: 320, fit: 'cover', formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'card', width: 800, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'wide', width: 1600, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'og', width: 1200, height: 630, fit: 'cover', formatOptions: { format: 'jpeg', options: { quality: 82 } } },
    ],
    adminThumbnail: 'thumb',
    // Pictures are read far more than they change: a day in the browser, then refreshed quietly
    // in the background, so a second visit to the menu does not ask for every drawing again.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800')
      return headers
    },
  },
  hooks: { beforeChange: [blurPlaceholder] },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      label: { fa: 'متن جایگزین (برای نابینایان و موتورهای جستجو)', en: 'Alt text' },
    },
    { name: 'caption', type: 'text', localized: true, label: { fa: 'زیرنویس', en: 'Caption' } },
    { name: 'credit', type: 'text', label: { fa: 'عکاس / هنرمند', en: 'Credit' } },
    { name: 'blurDataURL', type: 'text', admin: { hidden: true } },
  ],
}
