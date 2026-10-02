import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
} from 'payload'
import { allow, nobody } from '../access'

/** Append-only record of sensitive staff actions (moderation, deletions, publishing). */
export const AuditLog: CollectionConfig = {
  slug: 'audit-log',
  labels: { singular: { fa: 'رویداد ممیزی', en: 'Audit entry' }, plural: { fa: 'گزارش ممیزی', en: 'Audit log' } },
  admin: {
    useAsTitle: 'summary',
    defaultColumns: ['createdAt', 'actorName', 'action', 'collectionSlug', 'summary'],
    group: { fa: 'دسترسی', en: 'Access' },
  },
  access: { read: allow('staff'), create: nobody, update: nobody, delete: nobody },
  timestamps: true,
  fields: [
    { name: 'action', type: 'text', required: true, index: true },
    { name: 'collectionSlug', type: 'text', required: true, index: true },
    { name: 'docId', type: 'text' },
    { name: 'summary', type: 'text' },
    { name: 'actorId', type: 'text' },
    { name: 'actorName', type: 'text' },
  ],
}

type AuditOptions = { fields?: string[]; label?: (doc: Record<string, unknown>) => string }

/** Factory for hooks that write to the audit log. Tracked fields produce "field: a → b" summaries. */
export function auditHooks(collection: string, opts: AuditOptions = {}) {
  const afterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
    if (!req.user) return doc // system/public writes are recorded by their own domain fields
    const changes =
      operation === 'update'
        ? (opts.fields ?? [])
            .filter((f) => JSON.stringify(previousDoc?.[f]) !== JSON.stringify(doc[f]))
            .map((f) => `${f}: ${String(previousDoc?.[f] ?? '∅')} → ${String(doc[f] ?? '∅')}`)
        : []
    if (operation === 'update' && opts.fields && changes.length === 0) return doc
    await req.payload.create({
      collection: 'audit-log',
      overrideAccess: true,
      req,
      data: {
        action: operation,
        collectionSlug: collection,
        docId: String(doc.id),
        summary: [opts.label?.(doc) ?? String(doc.id), ...changes].join(' · ').slice(0, 480),
        actorId: String(req.user.id),
        actorName: String((req.user as { name?: string }).name ?? req.user.email ?? ''),
      },
    })
    return doc
  }
  const afterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
    if (!req.user) return doc
    await req.payload.create({
      collection: 'audit-log',
      overrideAccess: true,
      req,
      data: {
        action: 'delete',
        collectionSlug: collection,
        docId: String(doc.id),
        summary: (opts.label?.(doc) ?? String(doc.id)).slice(0, 480),
        actorId: String(req.user.id),
        actorName: String((req.user as { name?: string }).name ?? req.user.email ?? ''),
      },
    })
    return doc
  }
  return { afterChange, afterDelete }
}
