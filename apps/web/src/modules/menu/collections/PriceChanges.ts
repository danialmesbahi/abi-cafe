import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'
import { allow, nobody } from '@/modules/identity/access'

/**
 * «دفتر قیمت‌ها»: every price that ever changed, by whom and when. Written only by the menu's
 * own hook (whatever room or panel the change came from); nobody edits or deletes history.
 */
export const PriceChanges: CollectionConfig = {
  slug: 'price-changes',
  labels: { singular: { fa: 'تغییر قیمت', en: 'Price change' }, plural: { fa: 'دفتر قیمت‌ها', en: 'Price history' } },
  admin: {
    useAsTitle: 'itemTitle',
    defaultColumns: ['createdAt', 'itemTitle', 'variant', 'from', 'to', 'byName'],
    group: { fa: 'منو', en: 'Menu' },
  },
  defaultSort: '-createdAt',
  access: { read: allow('prices', 'menu'), create: nobody, update: nobody, delete: nobody },
  timestamps: true,
  fields: [
    { name: 'item', type: 'relationship', relationTo: 'menu-items', index: true, label: { fa: 'آیتم', en: 'Item' } },
    { name: 'itemTitle', type: 'text', required: true, label: { fa: 'نام آیتم', en: 'Item' } },
    { name: 'variant', type: 'text', label: { fa: 'نسخه', en: 'Variant' } },
    { name: 'from', type: 'number', label: { fa: 'قیمت قبلی', en: 'From' } },
    { name: 'to', type: 'number', label: { fa: 'قیمت تازه', en: 'To' } },
    { name: 'by', type: 'relationship', relationTo: 'users', label: { fa: 'چه کسی', en: 'By' } },
    { name: 'byName', type: 'text', label: { fa: 'نام', en: 'Name' } },
  ],
}

type Priced = { id: number; title?: string; price?: number | null; variants?: { id?: string | null; label?: string; price?: number | null }[] | null }

/** MenuItems afterChange: write one line per price that moved (the item's own and each variant's). */
export const recordPriceChanges: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update' || !previousDoc) return doc
  const now = doc as Priced
  const was = previousDoc as Priced
  const rows: { variant?: string; from: number | null; to: number | null }[] = []
  if ((was.price ?? null) !== (now.price ?? null)) rows.push({ from: was.price ?? null, to: now.price ?? null })
  const before = new Map((was.variants ?? []).map((v) => [v.id ?? v.label, v]))
  for (const v of now.variants ?? []) {
    const old = before.get(v.id ?? v.label)
    if (old && (old.price ?? null) !== (v.price ?? null)) rows.push({ variant: v.label, from: old.price ?? null, to: v.price ?? null })
  }
  const who = req.user as { id: number; name?: string } | null
  for (const r of rows) {
    await req.payload.create({
      collection: 'price-changes',
      overrideAccess: true,
      req,
      data: { item: now.id, itemTitle: now.title ?? String(now.id), variant: r.variant, from: r.from, to: r.to, by: who?.id, byName: who?.name ?? '' },
    })
  }
  return doc
}
