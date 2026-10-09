/**
 * Everything the café serves is on the digital menu: the drinks the old note listed as «not
 * written on the menu» (shakes, natural juice, lemonade, mojito, the blue mocktail) become two
 * categories of their own, after the cold sherbets, with no price (the manager sets them in
 * «قیمت‌ها»). It also takes down that note and the cold bar's «سیروپ‌های انتخابی» box (syrups are
 * picked on each drink now). Safe to run again: it only adds what is missing and never touches a
 * price, a title or anything the manager has changed.
 *
 *   npx tsx scripts/off-menu-to-menu.ts          (from apps/web)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { OFF_MENU } from './off-menu'

const OLD_NOTE = 'آبمیوه‌های طبیعی، شیک‌ها (نوتلا، بادام‌زمینی)، لیموناد، موهیتو و ماکتل آبی در منو نوشته نشده‌اند، ولی در کافه هستند.'
const ctx = () => ({ disableRevalidate: true })

async function main() {
  const payload = await getPayload({ config })
  const find = async (collection: 'menu-categories' | 'menu-items', slug: string) =>
    (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })).docs[0] as { id: number; order?: number; notes?: { title?: string }[] } | undefined

  const after = await find('menu-categories', 'sherbets')
  let order = (after?.order ?? 50) + 1
  for (const c of OFF_MENU) {
    let cat = await find('menu-categories', c.slug)
    if (!cat) {
      cat = (await payload.create({ collection: 'menu-categories', data: { slug: c.slug, title: c.title, intro: c.intro, emblem: c.emblem, ink: c.ink, order, visible: true } as never, overrideAccess: true, context: ctx() })) as never
      payload.logger.info(`Category added: ${c.title}`)
    }
    order += 1
    let sort = 10
    for (const it of c.items) {
      if (!(await find('menu-items', it.slug))) {
        await payload.create({ collection: 'menu-items', data: { slug: it.slug, title: it.title, latinName: it.latin ?? '', description: it.description ?? '', category: cat!.id, tags: it.tags, status: 'available', sortOrder: sort, price: null } as never, overrideAccess: true, context: ctx() })
        payload.logger.info(`Item added: ${it.title}`)
      }
      sort += 10
    }
  }

  const site = (await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as { offMenuNote?: string }
  if (site.offMenuNote?.trim() === OLD_NOTE) {
    await payload.updateGlobal({ slug: 'site-settings', data: { offMenuNote: '' } as never, overrideAccess: true, context: ctx() })
    payload.logger.info('Off-menu note taken down')
  }

  const cold = await find('menu-categories', 'cold-coffee')
  if (cold?.notes?.some((n) => n.title === 'سیروپ‌های انتخابی')) {
    await payload.update({ collection: 'menu-categories', id: cold.id, data: { notes: cold.notes.filter((n) => n.title !== 'سیروپ‌های انتخابی') } as never, overrideAccess: true, context: ctx() })
    payload.logger.info('Syrup note taken down')
  }
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
