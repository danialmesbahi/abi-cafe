import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { REAL_MENU, TASTE } from '../modules/menu/realMenu.data'

/** The bar's new drinks (Dani, 2026-11-03): the «اسموتی» family and four mocktails. */
const NEW = ['brave-blue', 'kind-blue', 'wild-blue', 'prize-blue', 'darling-drink', 'ocean-drink', 'devils-drink', 'calm-drink']

/**
 * Adds only these drinks, and the «اسموتی» category when it is missing: unlike v25 it never deletes
 * or rewrites what the manager has on the menu since. A fresh database has no menu yet and gets
 * them from the seed instead.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const opts = () => ({ overrideAccess: true, depth: 0, req, context: { disableRevalidate: true } }) as const
  const { totalDocs } = await payload.count({ collection: 'menu-categories', overrideAccess: true, req })
  if (!totalDocs) return
  let added = 0
  for (const c of REAL_MENU) {
    const fresh = c.items.filter((it) => NEW.includes(it.slug))
    if (!fresh.length) continue
    let cat = (await payload.find({ collection: 'menu-categories', where: { slug: { equals: c.slug } }, limit: 1, ...opts() })).docs[0]
    cat ??= await payload.create({
      collection: 'menu-categories',
      data: { slug: c.slug, title: c.title, intro: c.intro ?? '', emblem: c.emblem, ink: c.ink, order: c.order, visible: true, meal: c.meal ?? 'always' },
      ...opts(),
    })
    const { docs } = await payload.find({ collection: 'menu-items', where: { category: { equals: cat.id } }, limit: 1000, pagination: false, ...opts() })
    let sort = Math.max(0, ...docs.map((d) => d.sortOrder ?? 0)) + 10
    for (const it of fresh) {
      if ((await payload.count({ collection: 'menu-items', where: { slug: { equals: it.slug } }, overrideAccess: true, req })).totalDocs) continue
      const taste = TASTE[it.slug]
      await payload.create({
        collection: 'menu-items',
        data: {
          slug: it.slug,
          title: it.title,
          latinName: it.latin,
          category: cat.id,
          description: it.description ?? '',
          price: it.price,
          tags: it.tags ?? [],
          status: 'available',
          sortOrder: sort,
          strength: taste?.t[0] ?? null,
          sweetness: taste?.t[1] ?? null,
          layers: (taste?.l ?? []).map(([ingredient, share]) => ({ ingredient, share })),
        } as never,
        ...opts(),
      })
      sort += 10
      added++
    }
  }
  payload.logger.info(`v28 new drinks: ${added} items`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // content only: the manager's menu room is where it changes from here
}
