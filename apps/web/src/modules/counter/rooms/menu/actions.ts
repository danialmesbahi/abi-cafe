'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { getPayloadClient } from '@/lib/payload'
import { holds } from '@/modules/identity/keys'
import { DIET_TAGS, EMBLEMS, INGREDIENTS, INKS } from '@/modules/menu/constants'
import { actor, logRoom, say, type Done } from '../server'

const money = z.number().int().min(0).max(100_000_000).nullable()
const ItemDraft = z.object({
  title: z.string().trim().min(1, 'نام را بنویس.').max(80),
  latinName: z.string().trim().max(80),
  description: z.string().trim().max(400),
  category: z.number().int(),
  price: money,
  priceNote: z.string().trim().max(60),
  variants: z.array(z.object({ id: z.string().optional(), label: z.string().trim().min(1, 'نام هر نسخه را بنویس.').max(40), price: money })).max(8),
  ingredients: z.array(z.string().trim().min(1).max(40)).max(12),
  image: z.number().int().nullable(),
  strength: z.number().int().min(0).max(10).nullable(),
  sweetness: z.number().int().min(0).max(10).nullable(),
  layers: z.array(z.object({ ingredient: z.enum(INGREDIENTS.map((i) => i.value) as [string, ...string[]]), share: z.number().int().min(1).max(100) })).max(6),
  status: z.enum(['available', 'soldOut', 'hidden']),
  isSpecial: z.boolean(),
  isRecommended: z.boolean(),
  isNew: z.boolean(),
  specialNote: z.string().trim().max(90),
  tags: z.array(z.enum(DIET_TAGS.map((t) => t.value) as [string, ...string[]])),
  seasonal: z.boolean(),
  seasonStart: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
  seasonEnd: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
  seasonLabel: z.string().trim().max(40),
  seasonNote: z.string().trim().max(160),
})
  .refine((d) => !d.seasonal || (d.seasonStart && d.seasonEnd), 'برای آیتم فصلی، ماهش را انتخاب کن.')
  .refine((d) => !d.seasonal || d.seasonEnd >= d.seasonStart, 'روز آخر پیش از روز اول است.')
export type ItemDraftInput = z.input<typeof ItemDraft>

const first = (e: z.ZodError) => e.issues[0]?.message ?? 'چیزی درست نوشته نشده.'

/** Create or change one item. Prices travel only for someone holding the prices key. */
export async function saveItemAction(id: number | null, input: ItemDraftInput): Promise<Done<{ id: number }>> {
  try {
    const me = await actor('menu')
    const parsed = ItemDraft.safeParse(input)
    if (!parsed.success) return { ok: false, error: first(parsed.error) }
    const d = parsed.data
    const payload = await getPayloadClient()
    const canPrices = holds(me, 'prices') || id === null
    const data = {
      title: d.title,
      latinName: d.latinName || null,
      description: d.description || null,
      category: d.category,
      priceNote: d.priceNote || null,
      ingredients: d.ingredients.map((name) => ({ name })),
      image: d.image,
      strength: d.strength,
      sweetness: d.sweetness,
      layers: d.layers,
      status: d.status,
      isSpecial: d.isSpecial,
      isRecommended: d.isRecommended,
      isNew: d.isNew,
      specialNote: d.specialNote || null,
      tags: d.tags,
      seasonal: d.seasonal,
      seasonStart: d.seasonal ? d.seasonStart : null,
      seasonEnd: d.seasonal ? d.seasonEnd : null,
      seasonLabel: d.seasonal ? d.seasonLabel || null : null,
      seasonNote: d.seasonal ? d.seasonNote || null : null,
      ...(canPrices ? { price: d.price } : {}),
      variants: d.variants.map((v) => ({ ...(v.id && !v.id.startsWith('new') ? { id: v.id } : {}), label: v.label, ...(canPrices ? { price: v.price } : {}) })),
    }
    let doc
    if (id === null) {
      const last = await payload.find({ collection: 'menu-items', where: { category: { equals: d.category } }, sort: '-sortOrder', limit: 1, depth: 0, overrideAccess: true })
      doc = await payload.create({ collection: 'menu-items', data: { ...data, sortOrder: (last.docs[0]?.sortOrder ?? 0) + 10 } as never, user: me, overrideAccess: false })
      await logRoom('menu', `آیتم تازه: ${d.title}`, me)
    } else {
      doc = await payload.update({ collection: 'menu-items', id, data: data as never, user: me, overrideAccess: false })
    }
    revalidatePath('/counter/menu')
    return { ok: true, id: doc.id }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function deleteItemAction(id: number): Promise<Done> {
  try {
    const me = await actor('menu')
    const payload = await getPayloadClient()
    const doc = await payload.delete({ collection: 'menu-items', id, user: me, overrideAccess: false })
    await logRoom('menu', `آیتم حذف شد: ${doc.title}`, me)
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The order of items inside a category, as the staff laid them out. */
export async function reorderItemsAction(ids: number[]): Promise<Done> {
  try {
    const me = await actor('menu')
    const payload = await getPayloadClient()
    for (const [n, id] of ids.entries()) {
      await payload.update({ collection: 'menu-items', id, data: { sortOrder: (n + 1) * 10 }, user: me, overrideAccess: false, context: { disableRevalidate: n < ids.length - 1 } })
    }
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

const CategoryDraft = z.object({
  title: z.string().trim().min(1, 'نام دسته را بنویس.').max(60),
  intro: z.string().trim().max(160),
  emblem: z.enum(EMBLEMS.map((e) => e.value) as [string, ...string[]]),
  ink: z.enum(INKS.map((i) => i.value) as [string, ...string[]]),
  visible: z.boolean(),
  notes: z.array(z.object({ title: z.string().trim().min(1, 'عنوان کادر را بنویس.').max(60), body: z.string().trim().min(1, 'متن کادر را بنویس.').max(300) })).max(4),
})
export type CategoryDraftInput = z.input<typeof CategoryDraft>

export async function saveCategoryAction(id: number | null, input: CategoryDraftInput): Promise<Done<{ id: number }>> {
  try {
    const me = await actor('menu')
    const parsed = CategoryDraft.safeParse(input)
    if (!parsed.success) return { ok: false, error: first(parsed.error) }
    const d = parsed.data
    const payload = await getPayloadClient()
    const data = { title: d.title, intro: d.intro || null, emblem: d.emblem, ink: d.ink, visible: d.visible, notes: d.notes } as never
    let doc
    if (id === null) {
      const last = await payload.find({ collection: 'menu-categories', sort: '-order', limit: 1, depth: 0, overrideAccess: true })
      doc = await payload.create({ collection: 'menu-categories', data: { ...(data as object), order: (last.docs[0]?.order ?? 0) + 10 } as never, user: me, overrideAccess: false })
      await logRoom('menu', `دسته‌ی تازه: ${d.title}`, me)
    } else {
      doc = await payload.update({ collection: 'menu-categories', id, data, user: me, overrideAccess: false })
    }
    revalidatePath('/counter/menu')
    return { ok: true, id: doc.id }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function deleteCategoryAction(id: number): Promise<Done> {
  try {
    const me = await actor('menu')
    const payload = await getPayloadClient()
    const inside = await payload.count({ collection: 'menu-items', where: { category: { equals: id } }, overrideAccess: true })
    if (inside.totalDocs) return { ok: false, error: 'اول آیتم‌های این دسته را جابه‌جا یا حذف کن.' }
    const doc = await payload.delete({ collection: 'menu-categories', id, user: me, overrideAccess: false })
    await logRoom('menu', `دسته حذف شد: ${doc.title}`, me)
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function reorderCategoriesAction(ids: number[]): Promise<Done> {
  try {
    const me = await actor('menu')
    const payload = await getPayloadClient()
    for (const [n, id] of ids.entries()) {
      await payload.update({ collection: 'menu-categories', id, data: { order: (n + 1) * 10 }, user: me, overrideAccess: false, context: { disableRevalidate: n < ids.length - 1 } })
    }
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
