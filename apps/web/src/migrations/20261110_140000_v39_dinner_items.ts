import fs from 'fs'
import path from 'path'
import type { Payload, PayloadRequest } from 'payload'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * The kitchen's new dishes (Dani's handwritten note, 2026-11-10): a «پنینی» category of three
 * paninis, bacon cheesy fries, pasta alfredo, and the cheesy fries' new price. Written out here
 * rather than read from realMenu.data.ts, so the migration stays what it was when the data moves on.
 */
const ITEMS = [
  { cat: 'panini', slug: 'chicken-alfredo-panini', title: 'پنینی مرغ آلفردو', latin: 'Chicken Alfredo Panini', description: 'مرغ گریل، سس آلفردو.', price: 510000, tags: ['hot', 'dairy', 'gluten'] },
  { cat: 'panini', slug: 'chicken-cheese-panini', title: 'پنینی مرغ و پنیر', latin: 'Chicken & Cheese Panini', description: 'فیله مرغ، پنیر.', price: 450000, tags: ['hot', 'dairy', 'gluten'] },
  { cat: 'panini', slug: 'ham-cheese-panini', title: 'پنینی ژامبون گوشت', latin: 'Ham & Cheese Panini', description: 'ژامبون گوشت، پنیر ورقه‌ای.', price: 360000, tags: ['hot', 'dairy', 'gluten'] },
  { cat: 'appetizers', slug: 'bacon-cheesy-fries', title: 'سیب‌زمینی پنیری با بیکن', latin: 'Bacon Cheesy Fries', description: 'سیب‌زمینی، پنیر پیتزا، پنیر گودا، بیکن.', price: 590000, tags: ['hot', 'dairy'] },
  { cat: 'pasta', slug: 'pasta-alfredo', title: 'پاستا آلفردو', latin: 'Pasta Alfredo', description: 'پاستا، سس آلفردو، پارمسان.', price: 590000, tags: ['hot', 'dairy', 'gluten'] },
]
/** the price the note gives, written only where the item still has Restivo's */
const REPRICE = { slug: 'cheesy-fries', from: 440000, to: 480000 }

/**
 * Additive, like v28/v29: creates only what is missing (the «پنینی» category takes the kitchen's
 * dinner hours from «پاستا»), gives each new item its drawing only when it has no picture yet, and
 * never deletes or rewrites what the manager has changed. Safe to run again. A fresh database has
 * no menu yet and gets all of this from the seed instead.
 */
export async function addDinnerItems(payload: Payload, req?: PayloadRequest, artDirs: string[] = []): Promise<string[]> {
  const opts = () => ({ overrideAccess: true, depth: 0, req, context: { disableRevalidate: true } }) as const
  const log: string[] = []
  const { totalDocs } = await payload.count({ collection: 'menu-categories', overrideAccess: true, req })
  if (!totalDocs) return log
  const category = async (slug: string) => (await payload.find({ collection: 'menu-categories', where: { slug: { equals: slug } }, limit: 1, ...opts() })).docs[0]

  let panini = await category('panini')
  if (!panini) {
    const pasta = await category('pasta')
    panini = await payload.create({
      collection: 'menu-categories',
      data: {
        slug: 'panini',
        title: 'پنینی',
        intro: '',
        emblem: 'plate',
        ink: 'saffron',
        order: 115,
        visible: true,
        meal: pasta?.meal ?? 'dinner',
        servedFrom: pasta?.servedFrom ?? '19:00',
        servedTo: pasta?.servedTo ?? '23:00',
      } as never,
      ...opts(),
    })
    log.push('category panini')
  }

  // apps/web is the working directory of `migrate`
  const artDir = [...artDirs, path.resolve(process.cwd(), 'public/brand/items'), path.resolve(process.cwd(), 'apps/web/public/brand/items')].find((d) => fs.existsSync(d))
  for (const it of ITEMS) {
    const cat = it.cat === 'panini' ? panini : await category(it.cat)
    if (!cat) continue
    let item = (await payload.find({ collection: 'menu-items', where: { slug: { equals: it.slug } }, limit: 1, ...opts() })).docs[0]
    if (!item) {
      const { docs } = await payload.find({ collection: 'menu-items', where: { category: { equals: cat.id } }, limit: 1000, pagination: false, ...opts() })
      item = await payload.create({
        collection: 'menu-items',
        data: {
          slug: it.slug,
          title: it.title,
          latinName: it.latin,
          category: cat.id,
          description: it.description,
          price: it.price,
          tags: it.tags,
          status: 'available',
          sortOrder: Math.max(0, ...docs.map((d) => d.sortOrder ?? 0)) + 10,
        } as never,
        ...opts(),
      })
      log.push(`item ${it.slug}`)
    }
    const file = artDir && path.join(artDir, `${it.slug}.webp`)
    if (item.image || !file || !fs.existsSync(file)) continue
    const alt = `تصویرسازی ${it.title}`
    const media = (await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1, ...opts() })).docs[0] ?? (await payload.create({ collection: 'media', data: { alt, credit: 'کافه آبی' }, filePath: file, ...opts() }))
    await payload.update({ collection: 'menu-items', id: item.id, data: { image: media.id }, ...opts() })
    log.push(`drawing ${it.slug}`)
  }

  const old = (await payload.find({ collection: 'menu-items', where: { slug: { equals: REPRICE.slug }, price: { equals: REPRICE.from } }, limit: 1, ...opts() })).docs[0]
  if (old) {
    await payload.update({ collection: 'menu-items', id: old.id, data: { price: REPRICE.to }, ...opts() })
    log.push(`price ${REPRICE.slug} ${REPRICE.to}`)
  }
  return log
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const log = await addDinnerItems(payload, req)
  payload.logger.info(`v39 dinner items: ${log.length ? log.join(', ') : 'already there'}`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // content only: the manager's menu room is where it changes from here
}
