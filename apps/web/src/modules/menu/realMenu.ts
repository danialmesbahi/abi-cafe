import fs from 'fs'
import path from 'path'
import type { Payload, PayloadRequest } from 'payload'
import { BEANS_SHELF, REAL_MENU, RETIRED, SYRUP } from './realMenu.data'

type Row = { id: number; [k: string]: unknown }
type ShelfDoc = { id: number; name?: string; options?: { label: string; extra?: number | null; outOn?: string | null }[] | null }

/**
 * Puts the café's real menu (realMenu.data.ts) on the site: categories and items by slug, with
 * names, descriptions, prices and versions. It never touches what the manager dresses an item in
 * (picture, taste, tags, status, specials) or a category's look and place; new ones get the data's.
 * An item without a picture gets its drawing (public/brand/items/<slug>.webp) once there is one.
 * Items no longer on the café's menu are hidden. Safe to run again: the second run changes nothing.
 * Used by the seed, `scripts/real-menu.ts` (a local database) and migration v25 (the server).
 */
export async function importRealMenu(payload: Payload, req?: Partial<PayloadRequest>): Promise<string[]> {
  const log: string[] = []
  const opts = { overrideAccess: true, depth: 0, req, context: { disableRevalidate: true } } as const
  const bySlug = async (collection: 'menu-categories' | 'menu-items', slug: string) =>
    (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, ...opts })).docs[0] as unknown as Row | undefined
  const shelf = async (name: string) => (await payload.find({ collection: 'menu-choices', where: { name: { equals: name } }, limit: 1, ...opts })).docs[0] as ShelfDoc | undefined

  // «سیروپ»: Restivo's flavours at its price; what ran out today stays out
  const syrup = await shelf(SYRUP.shelf)
  const outOn = new Map((syrup?.options ?? []).map((o) => [o.label, o.outOn ?? null]))
  const options = [{ label: SYRUP.none, extra: null }, ...SYRUP.flavours.map((label) => ({ label, extra: SYRUP.extra }))].map((o) => ({ ...o, outOn: outOn.get(o.label) ?? null }))
  if (syrup) await payload.update({ collection: 'menu-choices', id: syrup.id, data: { options }, ...opts })
  else await payload.create({ collection: 'menu-choices', data: { name: SYRUP.shelf, options, sortOrder: 30 }, ...opts })
  const beans = (await shelf(BEANS_SHELF))?.id

  // the drawings ship in public/: apps/web is the working directory of the seed and of `migrate`
  const artDir = [path.resolve(process.cwd(), 'public/brand/items'), path.resolve(process.cwd(), 'apps/web/public/brand/items')].find((d) => fs.existsSync(d))
  const drawn = async (item: Row, slug: string, title: string) => {
    const file = artDir && path.join(artDir, `${slug}.webp`)
    if (item.image || !file || !fs.existsSync(file)) return
    const alt = `تصویرسازی ${title}`
    const media = (await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1, ...opts })).docs[0] ?? (await payload.create({ collection: 'media', data: { alt, credit: 'کافه آبی' }, filePath: file, ...opts }))
    await payload.update({ collection: 'menu-items', id: item.id, data: { image: media.id }, ...opts })
    log.push(`drawing ${title}`)
  }

  for (const c of REAL_MENU) {
    let cat = await bySlug('menu-categories', c.slug)
    if (cat) {
      if (cat.title !== c.title) await payload.update({ collection: 'menu-categories', id: cat.id, data: { title: c.title }, ...opts })
    } else {
      cat = (await payload.create({
        collection: 'menu-categories',
        data: { slug: c.slug, title: c.title, intro: c.intro ?? '', emblem: c.emblem, ink: c.ink, order: c.order, visible: true, meal: c.meal ?? 'always', servedFrom: c.servedFrom, servedTo: c.servedTo },
        ...opts,
      })) as unknown as Row
      log.push(`category + ${c.title}`)
    }
    let sort = 10
    for (const it of c.items) {
      const data = {
        title: it.title,
        category: cat.id,
        description: it.description ?? '',
        price: it.price,
        variants: (it.variants ?? []).map(([label, price]) => ({ label, price })),
        sortOrder: sort,
        ...(it.latin ? { latinName: it.latin } : {}),
      }
      sort += 10
      const found = await bySlug('menu-items', it.slug)
      if (!found) {
        const made = (await payload.create({ collection: 'menu-items', data: { ...data, slug: it.slug, tags: it.tags ?? [], status: 'available' }, ...opts })) as unknown as Row
        log.push(`item + ${it.title}`)
        await drawn(made, it.slug, it.title)
        continue
      }
      await drawn(found, it.slug, it.title)
      // a coffee's bean lines are its versions now: the bean shelf would ask twice
      const choices = ((found.choices as number[] | null) ?? []).filter((id) => !(beans && it.variants?.length && id === beans))
      const same =
        found.title === data.title &&
        found.category === data.category &&
        (found.description ?? '') === data.description &&
        (found.price ?? null) === data.price &&
        found.sortOrder === data.sortOrder &&
        (!it.latin || found.latinName === it.latin) &&
        JSON.stringify(((found.variants as { label: string; price?: number | null }[] | null) ?? []).map((v) => [v.label, v.price ?? null])) === JSON.stringify(it.variants ?? []) &&
        choices.length === ((found.choices as number[] | null) ?? []).length
      if (same) continue
      await payload.update({ collection: 'menu-items', id: found.id, data: { ...data, choices }, ...opts })
      log.push(`item ~ ${it.title}`)
    }
  }

  for (const slug of RETIRED) {
    const found = await bySlug('menu-items', slug)
    if (found && found.status !== 'hidden') {
      await payload.update({ collection: 'menu-items', id: found.id, data: { status: 'hidden' }, ...opts })
      log.push(`item hidden ${found.title as string}`)
    }
  }
  return log
}
