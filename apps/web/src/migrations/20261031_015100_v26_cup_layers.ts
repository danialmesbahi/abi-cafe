import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

type Layers = [string, number][]

/**
 * «در فنجان» drew some drinks wrong (Dani, 2026-10-31): green tea as black tea, the infusions red,
 * a lemonade orange, a rose water as a dark syrup. Each of these items gets its own layers (the
 * ingredients v26a adds), only where the layers are still the ones v25 wrote: a cup the manager has
 * drawn in the menu room stays theirs. Frozen here, so later edits to realMenu.data.ts never change
 * what this migration did.
 */
const FIX: Record<string, { was: Layers; now: Layers }> = {
  'iced-orange-coffee': { was: [['juice', 45], ['espresso', 25], ['ice', 30]], now: [['orange', 45], ['espresso', 25], ['ice', 30]] },
  'pistachio-saffron-milk': { was: [['milk', 85], ['foam', 15]], now: [['saffron', 10], ['pistachio', 15], ['milk', 60], ['foam', 15]] },
  'honey-cinnamon-milk': { was: [['milk', 90], ['foam', 10]], now: [['honey', 10], ['milk', 80], ['foam', 10]] },
  'green-tea': { was: [['tea', 100]], now: [['green-tea', 100]] },
  'saffron-tea': { was: [['tea', 100]], now: [['tea', 80], ['saffron', 20]] },
  'sour-tea': { was: [['herbal', 100]], now: [['hibiscus', 100]] },
  borage: { was: [['herbal', 100]], now: [['borage', 100]] },
  zhivar: { was: [['tea', 100]], now: [['herbal', 100]] },
  sunquick: { was: [['juice', 40], ['water', 35], ['ice', 25]], now: [['orange', 40], ['water', 35], ['ice', 25]] },
  'rose-saffron': { was: [['syrup', 40], ['water', 35], ['ice', 25]], now: [['saffron', 15], ['rosewater', 60], ['ice', 25]] },
  lemonade: { was: [['juice', 40], ['water', 35], ['ice', 25]], now: [['lemon', 30], ['water', 45], ['ice', 25]] },
  mojito: { was: [['soda', 70], ['ice', 30]], now: [['lemon', 15], ['mint', 10], ['soda', 45], ['ice', 30]] },
  'watermelon-juice': { was: [['juice', 75], ['ice', 25]], now: [['watermelon', 75], ['ice', 25]] },
  'orange-juice': { was: [['juice', 85], ['ice', 15]], now: [['orange', 85], ['ice', 15]] },
  'cantaloupe-juice': { was: [['juice', 85], ['ice', 15]], now: [['cantaloupe', 85], ['ice', 15]] },
  'banana-milk': { was: [['milk', 100]], now: [['banana', 35], ['milk', 65]] },
  'peanut-shake': { was: [['icecream', 70], ['cream', 30]], now: [['peanut', 20], ['icecream', 60], ['cream', 20]] },
  'tahini-shake': { was: [['icecream', 75], ['cream', 25]], now: [['tahini', 20], ['icecream', 60], ['cream', 20]] },
}

const key = (l: Layers) => JSON.stringify(l)

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { docs } = await payload.find({ collection: 'menu-items', where: { slug: { in: Object.keys(FIX) } }, limit: 100, pagination: false, depth: 0, overrideAccess: true, req })
  let changed = 0
  for (const doc of docs) {
    const fix = FIX[doc.slug as string]
    const now = (doc.layers ?? []).map((l) => [l.ingredient, l.share] as [string, number])
    if (!fix || key(now) !== key(fix.was)) continue
    await payload.update({
      collection: 'menu-items',
      id: doc.id,
      data: { layers: fix.now.map(([ingredient, share]) => ({ ingredient, share })) as never },
      depth: 0,
      overrideAccess: true,
      req,
      context: { disableRevalidate: true },
    })
    changed++
  }
  payload.logger.info(`v26 cup layers: ${changed} items`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // content only: the manager's menu room is where it changes from here
}
