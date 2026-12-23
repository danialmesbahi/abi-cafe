import fs from 'fs'
import path from 'path'
import type { Payload, PayloadRequest } from 'payload'
import { REAL_MENU, SYRUP, TASTE } from './realMenu.data'
import type { DietTag } from './constants'

type Row = { id: number; [k: string]: unknown }
type ShelfDoc = { id: number; name?: string; options?: { label: string; extra?: number | null; outOn?: string | null }[] | null }

/**
 * Makes the site's menu exactly the café's real menu (realMenu.data.ts, from its Restivo page):
 * categories and items by slug with names, descriptions, prices and versions; the «سیروپ» shelf;
 * and nothing else (Dani, 2026-10-29): every other item, category and shelf of choices is deleted,
 * and seasons, specials and ingredient lists that are not the café's are cleared.
 * A category keeps the manager's look and place (its name and hours are the café's), an item its picture, tags and status; new ones get
 * the data's. An item without a picture gets its drawing (public/brand/items/<slug>.webp) once there
 * is one, and taste and cup layers only where it has none. Safe to run again: the second run changes nothing.
 * Used by the seed, `scripts/real-menu.ts` (a local database) and migration v25 (the server).
 */
/** A new drink without a temperature of its own is served the way its bar serves. */
const withTemp = (tags: DietTag[], temp?: 'hot' | 'cold'): DietTag[] => (!temp || tags.includes('hot') || tags.includes('cold') ? tags : [temp, ...tags])

export async function importRealMenu(payload: Payload, req?: Partial<PayloadRequest>): Promise<string[]> {
  const log: string[] = []
  // a fresh context per operation: the storage plugin writes per-upload flags into it (skipCloudStorage)
  const opts = () => ({ overrideAccess: true, depth: 0, req, context: { disableRevalidate: true } }) as const
  const all = async (collection: 'menu-categories' | 'menu-items' | 'menu-choices') => (await payload.find({ collection, limit: 1000, pagination: false, ...opts() })).docs as unknown as Row[]

  // «سیروپ»: Restivo's flavours at its price; what ran out today stays out
  const shelves = (await all('menu-choices')) as unknown as ShelfDoc[]
  let syrup = shelves.find((sh) => sh.name === SYRUP.shelf)
  const outOn = new Map((syrup?.options ?? []).map((o) => [o.label, o.outOn ?? null]))
  const options = [{ label: SYRUP.none, extra: null }, ...SYRUP.flavours.map((label) => ({ label, extra: SYRUP.extra }))].map((o) => ({ ...o, outOn: outOn.get(o.label) ?? null }))
  const sameOptions = JSON.stringify((syrup?.options ?? []).map((o) => [o.label, o.extra ?? null, o.outOn ?? null])) === JSON.stringify(options.map((o) => [o.label, o.extra, o.outOn]))
  if (!syrup) syrup = (await payload.create({ collection: 'menu-choices', data: { name: SYRUP.shelf, options, sortOrder: 10 }, ...opts() })) as unknown as ShelfDoc
  else if (!sameOptions) await payload.update({ collection: 'menu-choices', id: syrup.id, data: { options }, ...opts() })

  // the drawings ship in public/: apps/web is the working directory of the seed and of `migrate`
  const artDir = [path.resolve(process.cwd(), 'public/brand/items'), path.resolve(process.cwd(), 'apps/web/public/brand/items')].find((d) => fs.existsSync(d))
  const drawn = async (item: Row, slug: string, title: string) => {
    const file = artDir && path.join(artDir, `${slug}.webp`)
    if (item.image || !file || !fs.existsSync(file)) return
    const alt = `تصویرسازی ${title}`
    const media = (await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1, ...opts() })).docs[0] ?? (await payload.create({ collection: 'media', data: { alt, credit: 'کافه آبی' }, filePath: file, ...opts() }))
    await payload.update({ collection: 'menu-items', id: item.id, data: { image: media.id }, ...opts() })
    log.push(`drawing ${title}`)
  }

  const cats = new Map((await all('menu-categories')).map((c) => [c.slug as string, c]))
  const items = new Map((await all('menu-items')).map((i) => [i.slug as string, i]))
  const keep = new Set<string>()

  for (const c of REAL_MENU) {
    let cat = cats.get(c.slug)
    if (cat) {
      // its name and when it is served are the café's; its look and place are the manager's
      const when = { meal: c.meal ?? 'always', servedFrom: c.servedFrom ?? null, servedTo: c.servedTo ?? null }
      if (cat.title !== c.title || (cat.meal ?? 'always') !== when.meal || (cat.servedFrom ?? null) !== when.servedFrom || (cat.servedTo ?? null) !== when.servedTo) {
        await payload.update({ collection: 'menu-categories', id: cat.id, data: { title: c.title, ...when }, ...opts() })
        log.push(`category ~ ${c.title}`)
      }
    } else {
      cat = (await payload.create({
        collection: 'menu-categories',
        data: { slug: c.slug, title: c.title, intro: c.intro ?? '', emblem: c.emblem, ink: c.ink, order: c.order, visible: true, meal: c.meal ?? 'always', servedFrom: c.servedFrom, servedTo: c.servedTo },
        ...opts(),
      })) as unknown as Row
      log.push(`category + ${c.title}`)
    }
    let sort = 10
    for (const it of c.items) {
      keep.add(it.slug)
      const taste = TASTE[it.slug]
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
      const found = items.get(it.slug)
      if (!found) {
        const made = (await payload.create({
          collection: 'menu-items',
          data: { ...data, slug: it.slug, tags: withTemp(it.tags ?? [], c.temp), status: 'available', choices: [], strength: taste?.t[0] ?? null, sweetness: taste?.t[1] ?? null, layers: (taste?.l ?? []).map(([ingredient, share]) => ({ ingredient, share })) },
          ...opts(),
        })) as unknown as Row
        log.push(`item + ${it.title}`)
        await drawn(made, it.slug, it.title)
        continue
      }
      // the café's only shelf is the syrup; nothing seasonal, special or listed that the café did not write
      const had = (found.choices as number[] | null) ?? []
      const choices = had.filter((id) => id === syrup!.id)
      const extra = {
        ...(choices.length !== had.length ? { choices } : {}),
        ...(found.seasonal ? { seasonal: false } : {}),
        ...(found.isSpecial || found.isRecommended || found.isNew || found.specialNote ? { isSpecial: false, isRecommended: false, isNew: false, specialNote: '' } : {}),
        ...((found.ingredients as unknown[] | null)?.length ? { ingredients: [] } : {}),
        ...(taste && found.strength == null ? { strength: taste.t[0], sweetness: taste.t[1], layers: (taste.l ?? []).map(([ingredient, share]) => ({ ingredient, share })) } : {}),
      }
      const same =
        found.title === data.title &&
        found.category === data.category &&
        (found.description ?? '') === data.description &&
        (found.price ?? null) === data.price &&
        found.sortOrder === data.sortOrder &&
        (!it.latin || found.latinName === it.latin) &&
        JSON.stringify(((found.variants as { label: string; price?: number | null }[] | null) ?? []).map((v) => [v.label, v.price ?? null])) === JSON.stringify(it.variants ?? [])
      if (!same || Object.keys(extra).length) {
        await payload.update({ collection: 'menu-items', id: found.id, data: { ...data, ...extra }, ...opts() })
        log.push(`item ~ ${it.title}`)
      }
      await drawn(found, it.slug, it.title)
    }
  }

  // nothing else: what the café does not serve leaves the menu, its rooms and its shelves
  for (const [slug, it] of items) {
    if (keep.has(slug)) continue
    await payload.delete({ collection: 'menu-items', id: it.id, ...opts() })
    log.push(`item − ${it.title as string}`)
  }
  const real = new Set(REAL_MENU.map((c) => c.slug))
  for (const [slug, c] of cats) {
    if (real.has(slug)) continue
    await payload.delete({ collection: 'menu-categories', id: c.id, ...opts() })
    log.push(`category − ${c.title as string}`)
  }
  for (const sh of shelves) {
    if (sh.id === syrup.id) continue
    await payload.delete({ collection: 'menu-choices', id: sh.id, ...opts() })
    log.push(`shelf − ${sh.name ?? sh.id}`)
  }
  return log
}
