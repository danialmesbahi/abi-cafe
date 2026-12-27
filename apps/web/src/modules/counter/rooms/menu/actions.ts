'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { getPayloadClient } from '@/lib/payload'
import { holds } from '@/modules/identity/keys'
import { DIET_TAGS, EMBLEMS, HOUR_RE, INGREDIENTS, INKS, MEALS } from '@/modules/menu/constants'
import { FOLLOW_INK, SKIN_VALUES } from '@/modules/menu/skins'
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
  choices: z.array(z.number().int()).max(6),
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
  cardSkin: z.enum(SKIN_VALUES).or(z.literal('')).default(''),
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

/**
 * Create or change one item. A new item takes its first prices here; after that the numbers
 * belong to the «قیمت‌ها» room, so a change made here keeps the prices on file (a desk opened
 * before a price changed never writes the old number back).
 */
export async function saveItemAction(id: number | null, input: ItemDraftInput): Promise<Done<{ id: number; variants: string[] }>> {
  try {
    const me = await actor('menu')
    const parsed = ItemDraft.safeParse(input)
    if (!parsed.success) return { ok: false, error: first(parsed.error) }
    const d = parsed.data
    const payload = await getPayloadClient()
    const canPrices = id === null
    const kept = new Map<string, number | null>()
    if (id !== null) {
      const cur = await payload.findByID({ collection: 'menu-items', id, depth: 0, user: me, overrideAccess: false })
      for (const v of cur.variants ?? []) if (v.id) kept.set(v.id, v.price ?? null)
    }
    const data = {
      title: d.title,
      latinName: d.latinName || null,
      description: d.description || null,
      category: d.category,
      priceNote: d.priceNote || null,
      choices: d.choices,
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
      cardSkin: d.cardSkin || null,
      seasonal: d.seasonal,
      seasonStart: d.seasonal ? d.seasonStart : null,
      seasonEnd: d.seasonal ? d.seasonEnd : null,
      seasonLabel: d.seasonal ? d.seasonLabel || null : null,
      seasonNote: d.seasonal ? d.seasonNote || null : null,
      ...(canPrices ? { price: d.price } : {}),
      variants: d.variants.map((v) => {
        const old = v.id && !v.id.startsWith('new') ? v.id : null
        return { ...(old ? { id: old } : {}), label: v.label, price: canPrices ? v.price : old ? (kept.get(old) ?? null) : null }
      }),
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
    // the variants' real ids: a save that follows at once must still find their prices
    return { ok: true, id: doc.id, variants: (doc.variants ?? []).map((v) => v.id ?? '') }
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
  cardSkin: z.enum(SKIN_VALUES).or(z.literal(FOLLOW_INK)).default(FOLLOW_INK),
  visible: z.boolean(),
  notes: z.array(z.object({ title: z.string().trim().min(1, 'عنوان کادر را بنویس.').max(60), body: z.string().trim().min(1, 'متن کادر را بنویس.').max(300) })).max(4),
  meal: z.enum(MEALS.map((m) => m.value) as [string, ...string[]]).default('always'),
  servedFrom: z.string().trim().regex(HOUR_RE, 'ساعت شروع را درست بنویس.').or(z.literal('')).default(''),
  servedTo: z.string().trim().regex(HOUR_RE, 'ساعت پایان را درست بنویس.').or(z.literal('')).default(''),
}).refine((d) => d.meal === 'always' || (d.servedFrom && d.servedTo), { message: 'برای این وعده ساعت شروع و پایان را بنویس.' })
export type CategoryDraftInput = z.input<typeof CategoryDraft>

export async function saveCategoryAction(id: number | null, input: CategoryDraftInput): Promise<Done<{ id: number }>> {
  try {
    const me = await actor('menu')
    const parsed = CategoryDraft.safeParse(input)
    if (!parsed.success) return { ok: false, error: first(parsed.error) }
    const d = parsed.data
    const payload = await getPayloadClient()
    const kitchen = d.meal !== 'always'
    const data = { title: d.title, intro: d.intro || null, emblem: d.emblem, ink: d.ink, cardSkin: d.cardSkin, visible: d.visible, notes: d.notes, meal: d.meal, servedFrom: kitchen ? d.servedFrom : null, servedTo: kitchen ? d.servedTo : null } as never
    let doc
    if (id === null) {
      const last = await payload.find({ collection: 'menu-categories', sort: '-order', limit: 1, depth: 0, overrideAccess: true })
      doc = await payload.create({ collection: 'menu-categories', data: { ...(data as object), order: (last.docs[0]?.order ?? 0) + 10 } as never, user: me, overrideAccess: false })
      await logRoom('menu', `دسته‌ی تازه: ${d.title}`, me)
    } else {
      doc = await payload.update({ collection: 'menu-categories', id, data, user: me, overrideAccess: false })
    }
    // A meal has one set of hours: the other categories of the same meal follow.
    if (kitchen) {
      const same = await payload.find({ collection: 'menu-categories', where: { meal: { equals: d.meal }, id: { not_equals: doc.id } }, limit: 100, depth: 0, user: me, overrideAccess: false })
      for (const c of same.docs) {
        const cc = c as { servedFrom?: string | null; servedTo?: string | null }
        if (cc.servedFrom === d.servedFrom && cc.servedTo === d.servedTo) continue
        await payload.update({ collection: 'menu-categories', id: c.id, data: { servedFrom: d.servedFrom, servedTo: d.servedTo } as never, user: me, overrideAccess: false })
      }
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

const ShelfDraft = z.object({
  name: z.string().trim().min(1, 'نام قفسه را بنویس.').max(30),
  options: z
    .array(z.object({ id: z.string().optional(), label: z.string().trim().min(1, 'نام هر گزینه را بنویس.').max(30), extra: z.number().int().min(-100_000_000).max(100_000_000).nullable(), outOn: z.string().max(10).optional() }))
    .min(2, 'یک قفسه دست‌کم دو گزینه دارد.')
    .max(8),
})
export type ShelfDraftInput = z.input<typeof ShelfDraft>

/** «قفسه انتخاب‌ها»: a shelf of choices many drinks share. What an option changes in the price travels only with the prices key. */
export async function saveShelfAction(id: number | null, input: ShelfDraftInput): Promise<Done<{ id: number; options: { id: string; label: string; extra: number | null; outOn: string }[] }>> {
  try {
    const me = await actor('menu')
    const parsed = ShelfDraft.safeParse(input)
    if (!parsed.success) return { ok: false, error: first(parsed.error) }
    const d = parsed.data
    const payload = await getPayloadClient()
    const canPrices = holds(me, 'prices') || id === null
    const data = {
      name: d.name,
      options: d.options.map((o) => ({ ...(o.id && !o.id.startsWith('new') ? { id: o.id } : {}), label: o.label, outOn: o.outOn || null, ...(canPrices ? { extra: o.extra } : {}) })),
    }
    let doc
    if (id === null) {
      const last = await payload.find({ collection: 'menu-choices', sort: '-sortOrder', limit: 1, depth: 0, overrideAccess: true })
      doc = await payload.create({ collection: 'menu-choices', data: { ...data, sortOrder: (last.docs[0]?.sortOrder ?? 0) + 10 } as never, user: me, overrideAccess: false })
      await logRoom('menu', `قفسه‌ی انتخاب تازه: ${d.name}`, me)
    } else {
      doc = await payload.update({ collection: 'menu-choices', id, data: data as never, user: me, overrideAccess: false })
    }
    revalidatePath('/counter/menu')
    return { ok: true, id: doc.id, options: (doc.options ?? []).map((o, n) => ({ id: o.id ?? `o${n}`, label: o.label, extra: o.extra ?? null, outOn: o.outOn ?? '' })) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function deleteShelfAction(id: number): Promise<Done> {
  try {
    const me = await actor('menu')
    const payload = await getPayloadClient()
    const doc = await payload.delete({ collection: 'menu-choices', id, user: me, overrideAccess: false })
    await logRoom('menu', `قفسه‌ی انتخاب حذف شد: ${doc.name}`, me)
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

const Flags = z
  .object({ status: z.enum(['available', 'hidden']), isRecommended: z.boolean(), isNew: z.boolean() })
  .partial()
  .refine((d) => Object.keys(d).length > 0, 'چیزی برای عوض کردن نیست.')

/**
 * One switch on a row of the menu room: on the menu or hidden, the barista's pick, new. Only
 * these fields are written, so a quick switch never carries an old copy of the rest of the item.
 */
export async function setItemFlagsAction(id: number, input: z.input<typeof Flags>): Promise<Done> {
  try {
    const me = await actor('menu')
    const parsed = Flags.safeParse(input)
    if (!parsed.success) return { ok: false, error: first(parsed.error) }
    const payload = await getPayloadClient()
    await payload.update({ collection: 'menu-items', id, data: parsed.data, user: me, overrideAccess: false })
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

const Taste = z.object({ strength: z.number().int().min(0).max(10), sweetness: z.number().int().min(0).max(10) }).nullable()

/** A place on the flavour map (or none): strength and sweetness, each 0 to 10. */
export async function setTasteAction(id: number, taste: z.input<typeof Taste>): Promise<Done> {
  try {
    const me = await actor('menu')
    const parsed = Taste.safeParse(taste)
    if (!parsed.success) return { ok: false, error: 'جای روی نقشه درست نیست.' }
    const payload = await getPayloadClient()
    await payload.update({ collection: 'menu-items', id, data: { strength: parsed.data?.strength ?? null, sweetness: parsed.data?.sweetness ?? null }, user: me, overrideAccess: false })
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A category shown to guests or put away, without opening it. */
export async function setCategoryVisibleAction(id: number, visible: boolean): Promise<Done> {
  try {
    const me = await actor('menu')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'menu-categories', id, data: { visible }, user: me, overrideAccess: false })
    revalidatePath('/counter/menu')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/**
 * The menu's signboard, from the menu room: whether prices show, the line about their unit and
 * the note for what is not on the menu. The same fields as «تنظیمات»'s signboard, under its key.
 */
export async function saveMenuSignAction(input: { showPrices: boolean; priceUnitNote: string; offMenuNote: string }): Promise<Done> {
  try {
    const me = await actor('settings')
    const payload = await getPayloadClient()
    await payload.updateGlobal({
      slug: 'site-settings',
      data: { showPrices: Boolean(input.showPrices), priceUnitNote: input.priceUnitNote.trim().slice(0, 80), offMenuNote: input.offMenuNote.trim().slice(0, 600) },
      user: me,
      overrideAccess: false,
    })
    await logRoom('settings', 'تابلوی منو به‌روز شد', me)
    revalidatePath('/counter/menu')
    revalidatePath('/counter/settings')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
