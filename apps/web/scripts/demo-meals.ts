/**
 * Local demo for the kitchen's meals on «منوی آبی»: puts a sample breakfast and a sample dinner on
 * the menu (two categories each, a few items, sample hours) so the meals can be seen and tested
 * before the manager writes the real ones. Demo only: it refuses to run without SEED_DEMO=true,
 * every title says «نمونه», and `--clear` takes them all down again. Never run against production.
 *
 *   SEED_DEMO=true npx tsx scripts/demo-meals.ts          (from apps/web)
 *   SEED_DEMO=true npx tsx scripts/demo-meals.ts --clear
 *
 * Then `/menu?at=09:00` shows breakfast, `/menu?at=20:00&hour=night` dinner.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const SLUG = 'demo-meal-'

type Item = { title: string; description: string; price: number; tags: string[]; strength?: number; sweetness?: number }
const MEALS: { meal: 'breakfast' | 'dinner'; from: string; to: string; categories: { title: string; emblem: string; ink: string; items: Item[] }[] }[] = [
  {
    meal: 'breakfast',
    from: '08:00',
    to: '12:00',
    categories: [
      {
        title: 'صبحانه (نمونه)',
        emblem: 'cake',
        ink: 'saffron',
        items: [
          { title: 'صبحانه‌ی نمونه ۱', description: 'یک خط نمونه درباره‌ی این آیتم.', price: 150000, tags: ['hot'] },
          { title: 'صبحانه‌ی نمونه ۲', description: 'یک خط نمونه درباره‌ی این آیتم.', price: 120000, tags: ['hot'] },
          { title: 'صبحانه‌ی نمونه ۳', description: 'یک خط نمونه درباره‌ی این آیتم.', price: 90000, tags: [], sweetness: 7 },
        ],
      },
      {
        title: 'کنار صبحانه (نمونه)',
        emblem: 'sandwich',
        ink: 'saffron',
        items: [
          { title: 'آیتم نمونه ۴', description: 'یک خط نمونه.', price: 60000, tags: ['cold'], sweetness: 6 },
          { title: 'آیتم نمونه ۵', description: 'یک خط نمونه.', price: 45000, tags: [] },
        ],
      },
    ],
  },
  {
    meal: 'dinner',
    from: '19:00',
    to: '23:00',
    categories: [
      {
        title: 'شام (نمونه)',
        emblem: 'sandwich',
        ink: 'ink',
        items: [
          { title: 'شام نمونه ۱', description: 'یک خط نمونه درباره‌ی این آیتم.', price: 280000, tags: ['hot'] },
          { title: 'شام نمونه ۲', description: 'یک خط نمونه درباره‌ی این آیتم.', price: 240000, tags: ['hot'] },
          { title: 'شام نمونه ۳', description: 'یک خط نمونه درباره‌ی این آیتم.', price: 210000, tags: [] },
        ],
      },
      {
        title: 'دسر (نمونه)',
        emblem: 'cake',
        ink: 'vermilion',
        items: [
          { title: 'دسر نمونه ۱', description: 'یک خط نمونه.', price: 110000, tags: ['cold'], sweetness: 9 },
          { title: 'دسر نمونه ۲', description: 'یک خط نمونه.', price: 95000, tags: [], sweetness: 8 },
        ],
      },
    ],
  },
]

async function main() {
  if (process.env.SEED_DEMO !== 'true') throw new Error('demo-meals: set SEED_DEMO=true (local demo only)')
  const payload = await getPayload({ config })
  const ctx = { disableRevalidate: true }

  // clear what an earlier run left
  const old = await payload.find({ collection: 'menu-categories', where: { slug: { like: SLUG } }, limit: 100, depth: 0, overrideAccess: true })
  for (const c of old.docs) {
    await payload.delete({ collection: 'menu-items', where: { category: { equals: c.id } }, overrideAccess: true, context: ctx })
    await payload.delete({ collection: 'menu-categories', id: c.id, overrideAccess: true, context: ctx })
  }
  if (process.argv.includes('--clear')) {
    payload.logger.info(`demo-meals: cleared ${old.docs.length} sample categories`)
    process.exit(0)
  }

  let order = 1
  let n = 0
  for (const m of MEALS) {
    for (const c of m.categories) {
      const cat = await payload.create({
        collection: 'menu-categories',
        data: { title: c.title, slug: `${SLUG}${m.meal}-${order}`, emblem: c.emblem, ink: c.ink, order, visible: true, meal: m.meal, servedFrom: m.from, servedTo: m.to } as never,
        overrideAccess: true,
        context: ctx,
      })
      order += 1
      let sort = 10
      for (const it of c.items) {
        await payload.create({
          collection: 'menu-items',
          data: { title: it.title, slug: `${SLUG}${cat.id}-${sort}`, category: cat.id, description: it.description, price: it.price, tags: it.tags, status: 'available', sortOrder: sort, strength: it.strength ?? null, sweetness: it.sweetness ?? null } as never,
          overrideAccess: true,
          context: ctx,
        })
        sort += 10
        n += 1
      }
    }
  }
  payload.logger.info(`demo-meals: ${order - 1} sample categories, ${n} sample items (breakfast 08:00 to 12:00, dinner 19:00 to 23:00)`)
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
