import type { CollectionBeforeChangeHook, CollectionConfig, PayloadRequest } from 'payload'
import { JOURNAL_LIMITS } from '@abi/contracts/constants'
import { allow, nobody } from '@/modules/identity/access'
import { auditHooks } from '@/modules/identity/collections/AuditLog'
import { revalidateSite } from '@/lib/revalidate'

const group = { fa: 'مجله', en: 'Journal' }
const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : (v as number | null | undefined))

/** Who decided on a note, and when; a note written by staff is the café's own and needs no reading. */
const stamp: CollectionBeforeChangeHook = ({ data, originalDoc, req, operation }) => {
  if (!req.user) return data
  if (operation === 'create') data = { ...data, byCafe: true, status: 'approved', member: null }
  if (data.status && data.status !== originalDoc?.status) {
    data.moderatedAt = new Date().toISOString()
    data.moderatedBy = req.user.id
  }
  return data
}

/** The story's page is made again when what it shows of its guestbook moved. */
async function refresh(postId: unknown, req: PayloadRequest) {
  const id = idOf(postId)
  if (!id) return
  const post = await req.payload.findByID({ collection: 'posts', id, depth: 0, overrideAccess: true, req, select: { slug: true, _status: true } }).catch(() => null)
  if (post?.slug && post._status === 'published') revalidateSite([`/journal/${post.slug}`], req)
}

const audit = auditHooks('journal-notes', { fields: ['status'], label: (d) => `یادداشت #${String(d.id)}` })

/**
 * «دفتر یادبود»: the notes guests leave under a story, and the answers to them. Every guest's note
 * waits for a person at the counter before anyone else reads it. The name and the face beside a
 * note are the ones on the guest's card now, never a copy; tearing the card up leaves the note
 * without a name.
 */
export const JournalNotes: CollectionConfig = {
  slug: 'journal-notes',
  labels: { singular: { fa: 'یادداشت مهمان', en: 'Guestbook note' }, plural: { fa: 'دفتر یادبود', en: 'Guestbook' } },
  admin: { useAsTitle: 'body', defaultColumns: ['body', 'status', 'post', 'createdAt'], group },
  defaultSort: '-createdAt',
  access: { read: allow('journal'), create: allow('journal'), update: allow('journal'), delete: allow('journal') },
  hooks: {
    beforeChange: [stamp],
    afterChange: [
      async ({ doc, previousDoc, req }) => {
        if (doc.status === 'approved' || previousDoc?.status === 'approved') await refresh(doc.post, req)
        return doc
      },
      audit.afterChange,
    ],
    // an answer goes with the note it answers
    beforeDelete: [
      async ({ id, req }) => {
        await req.payload.delete({ collection: 'journal-notes', where: { parent: { equals: id } }, overrideAccess: true, req })
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        if (doc.status === 'approved') await refresh(doc.post, req)
        return doc
      },
      audit.afterDelete,
    ],
  },
  fields: [
    { name: 'body', type: 'textarea', required: true, maxLength: JOURNAL_LIMITS.noteMax, label: { fa: 'یادداشت', en: 'Note' } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      label: { fa: 'وضعیت', en: 'Status' },
      options: [
        { value: 'pending', label: { fa: 'منتظر خواندن', en: 'Waiting' } },
        { value: 'approved', label: { fa: 'در دفتر', en: 'In the book' } },
        { value: 'rejected', label: { fa: 'کنار گذاشته', en: 'Set aside' } },
      ],
    },
    { name: 'post', type: 'relationship', relationTo: 'posts', index: true, label: { fa: 'نوشته', en: 'Story' } },
    { name: 'parent', type: 'relationship', relationTo: 'journal-notes', index: true, label: { fa: 'در جواب', en: 'In reply to' } },
    { name: 'member', type: 'relationship', relationTo: 'members', index: true, label: { fa: 'مهمان', en: 'Guest' }, admin: { readOnly: true } },
    { name: 'byCafe', type: 'checkbox', defaultValue: false, label: { fa: 'از طرف کافه', en: 'From the café' }, admin: { readOnly: true } },
    { name: 'moderatedBy', type: 'relationship', relationTo: 'users', label: { fa: 'خوانده شده توسط', en: 'Read by' }, admin: { readOnly: true } },
    { name: 'moderatedAt', type: 'date', admin: { readOnly: true } },
    { name: 'ipHash', type: 'text', index: true, admin: { hidden: true }, access: { read: () => false } },
  ],
}

/** A guest's saffron dot on a story («به دلم نشست») and the stories kept on their shelf: one of each kind a guest. */
export const JournalMarks: CollectionConfig = {
  slug: 'journal-marks',
  labels: { singular: { fa: 'نشان مهمان', en: 'Mark' }, plural: { fa: 'نشان‌های مهمان‌ها', en: 'Marks' } },
  admin: { group, defaultColumns: ['kind', 'post', 'createdAt'] },
  access: { read: allow('journal'), create: nobody, update: nobody, delete: nobody },
  indexes: [{ fields: ['member', 'post', 'kind'], unique: true }],
  fields: [
    {
      name: 'kind',
      type: 'select',
      required: true,
      index: true,
      options: [
        { value: 'like', label: { fa: 'به دلم نشست', en: 'Like' } },
        { value: 'save', label: { fa: 'نگه‌داشته', en: 'Saved' } },
      ],
    },
    { name: 'post', type: 'relationship', relationTo: 'posts', index: true },
    { name: 'member', type: 'relationship', relationTo: 'members', index: true },
  ],
}
