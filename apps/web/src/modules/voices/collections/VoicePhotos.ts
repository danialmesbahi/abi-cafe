import type { CollectionConfig, Where } from 'payload'
import { PHOTO_MIME_TYPES } from '@abi/contracts/constants'
import { allow } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'

/**
 * The photo a guest may pin to their voice. It is a separate upload so its file is served
 * through Payload's access check: the public sees it only while its voice is on the wall
 * (`public`, kept in step by the voice's own hooks), never while the voice waits or after it
 * is set aside. The upload is re-encoded to WebP, so the original file (and its EXIF/GPS)
 * is never stored.
 */
export const VoicePhotos: CollectionConfig = {
  slug: 'voice-photos',
  labels: { singular: { fa: 'عکس صدا', en: 'Voice photo' }, plural: { fa: 'عکس صداها', en: 'Voice photos' } },
  admin: { group: { fa: 'نظرها', en: 'Feedback' }, hidden: ({ user }) => !holds(user as never, 'voices') },
  access: {
    read: ({ req }) => {
      if (holds(req.user, 'voices')) return true
      const onTheWall: Where = { public: { equals: true } }
      return onTheWall
    },
    create: () => false, // guests' photos arrive only through /api/public/voices
    update: allow('voices'),
    delete: allow('voices'),
  },
  upload: {
    mimeTypes: [...PHOTO_MIME_TYPES],
    formatOptions: { format: 'webp', options: { quality: 80 } },
    resizeOptions: { width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true },
    imageSizes: [{ name: 'frame', width: 720, height: 720, fit: 'inside', withoutEnlargement: true, formatOptions: { format: 'webp', options: { quality: 78 } } }],
    adminThumbnail: 'frame',
  },
  fields: [
    {
      name: 'public',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      label: { fa: 'روی دیوار دیده می‌شود', en: 'Visible on the wall' },
      admin: { readOnly: true, description: { fa: 'خودکار: فقط وقتی صدایش روی دیوار است.', en: 'Follows its voice.' } },
    },
  ],
}
