'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, logRoom, say, type Done } from '../server'

const MAX = 100_000_000
const clean = (v: number | null): number | null => (v === null || Number.isNaN(v) ? null : Math.min(MAX, Math.max(0, Math.round(v))))

/**
 * A new price for one item (and its variants). Only prices travel: names and labels are read
 * back from the item itself, so a cashier's key can never rename anything on the way.
 */
export async function setPriceAction(id: number, price: number | null, variants: { id: string; price: number | null }[]): Promise<Done> {
  try {
    const me = await actor('prices', 'menu')
    const payload = await getPayloadClient()
    const item = await payload.findByID({ collection: 'menu-items', id, depth: 0, user: me, overrideAccess: false, select: { title: true, variants: true } })
    const next = new Map(variants.map((v) => [v.id, clean(v.price)]))
    await payload.update({
      collection: 'menu-items',
      id,
      data: {
        price: clean(price),
        variants: (item.variants ?? []).map((v) => ({ ...v, price: v.id && next.has(v.id) ? next.get(v.id)! : v.price })),
      },
      user: me,
      overrideAccess: false,
    })
    revalidatePath('/counter/prices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The new price after a percentage, rounded to a friendly step (every thousand, five thousand…). */
function adjust(p: number | null | undefined, percent: number, step: number): number | null {
  if (p === null || p === undefined) return null
  return clean(Math.round((p * (1 + percent / 100)) / step) * step)
}

/** Raise (or lower) a whole category, or the whole menu, at once. */
export async function bulkPriceAction(input: { categoryId: number | null; percent: number; step: number }): Promise<Done<{ changed: number }>> {
  try {
    const me = await actor('prices', 'menu')
    const percent = Math.max(-50, Math.min(200, Number(input.percent) || 0))
    const step = [500, 1000, 5000, 10000].includes(input.step) ? input.step : 1000
    if (!percent) return { ok: false, error: 'درصد تغییر را بنویس.' }
    const payload = await getPayloadClient()
    const items = await payload.find({
      collection: 'menu-items',
      where: input.categoryId ? { category: { equals: input.categoryId } } : {},
      limit: 500,
      depth: 0,
      pagination: false,
      user: me,
      overrideAccess: false,
      select: { title: true, price: true, variants: true },
    })
    let changed = 0
    for (const i of items.docs) {
      const price = adjust(i.price, percent, step)
      const variants = (i.variants ?? []).map((v) => ({ ...v, price: adjust(v.price, percent, step) }))
      if (price === (i.price ?? null) && variants.every((v, n) => v.price === (i.variants?.[n]?.price ?? null))) continue
      await payload.update({ collection: 'menu-items', id: i.id, data: { price, variants }, user: me, overrideAccess: false })
      changed++
    }
    await logRoom('prices', `تغییر گروهی ${percent > 0 ? '+' : ''}${percent}٪ (گرد به ${step}) روی ${changed} آیتم`, me)
    revalidatePath('/counter/prices')
    return { ok: true, changed }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/**
 * What each option of a shelf changes in the price («شیر بادام» +۲۰٬۰۰۰، «۳۰/۷۰» −۱۰٬۰۰۰).
 * Only the numbers travel; the options' names are read back from the shelf itself.
 */
export async function setShelfPricesAction(id: number, extras: { id: string; extra: number | null }[]): Promise<Done> {
  try {
    const me = await actor('prices', 'menu')
    const payload = await getPayloadClient()
    const shelf = await payload.findByID({ collection: 'menu-choices', id, depth: 0, user: me, overrideAccess: false })
    const delta = (v: number | null) => (v === null || Number.isNaN(v) || v === 0 ? null : Math.max(-MAX, Math.min(MAX, Math.round(v))))
    const next = new Map(extras.map((e) => [e.id, delta(e.extra)]))
    await payload.update({
      collection: 'menu-choices',
      id,
      data: { options: (shelf.options ?? []).map((o) => ({ ...o, extra: o.id && next.has(o.id) ? next.get(o.id)! : o.extra })) },
      user: me,
      overrideAccess: false,
    })
    await logRoom('prices', `فرق قیمت‌های «${shelf.name}» عوض شد`, me)
    revalidatePath('/counter/prices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
