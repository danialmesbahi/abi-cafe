import type { Access, CollectionBeforeChangeHook, CollectionConfig } from 'payload'
import { allowField, isStaff } from '../access'
import { holds } from '../keys'

/**
 * A staff member's own photo (their face on «پشت پیشخوان»: the side panel, the top bar, «من»).
 * Seen only behind the counter: the file is served through Payload's access check, to signed-in
 * staff. Re-encoded to a square WebP (1080px: sharp enough to open large and zoom into on a phone,
 * with a 160px face for lists), so the original file (and its EXIF/GPS) is never kept.
 */
const ownerOrKeeper: Access = ({ req }) => {
  if (holds(req.user, 'staff')) return true
  if (!req.user) return false
  return { owner: { equals: req.user.id } }
}

const stampOwner: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && req.user) data.owner = req.user.id
  return data
}

export const StaffPhotos: CollectionConfig = {
  slug: 'staff-photos',
  labels: { singular: { fa: 'عکس کارمند', en: 'Staff photo' }, plural: { fa: 'عکس کارکنان', en: 'Staff photos' } },
  admin: { group: { fa: 'خانه', en: 'House' }, hidden: ({ user }) => !holds(user as never, 'staff') },
  access: { read: isStaff, create: isStaff, update: ownerOrKeeper, delete: ownerOrKeeper },
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 1080, height: 1080, fit: 'cover', position: 'attention', withoutEnlargement: true },
    imageSizes: [{ name: 'face', width: 160, height: 160, fit: 'cover', position: 'attention', formatOptions: { format: 'webp', options: { quality: 80 } } }],
    adminThumbnail: 'face',
  },
  hooks: { beforeChange: [stampOwner] },
  fields: [
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      index: true,
      label: { fa: 'صاحب عکس', en: 'Owner' },
      admin: { readOnly: true },
      // set from the uploader on create (hook above); afterwards only the key keeper may change it
      access: { update: allowField('staff') },
    },
  ],
}
