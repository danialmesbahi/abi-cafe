import fs from 'fs'
import path from 'path'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/** v28's drinks, now drawn (public/brand/items/<slug>.webp, 2026-11-03). */
const DRAWN = ['brave-blue', 'kind-blue', 'wild-blue', 'prize-blue', 'darling-drink', 'ocean-drink', 'devils-drink', 'calm-drink']

/**
 * Gives each of these drinks its drawing, as the import does, only where it has no picture yet:
 * one the manager has chosen in the menu room stays theirs.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const opts = () => ({ overrideAccess: true, depth: 0, req, context: { disableRevalidate: true } }) as const
  // apps/web is the working directory of `migrate`
  const artDir = [path.resolve(process.cwd(), 'public/brand/items'), path.resolve(process.cwd(), 'apps/web/public/brand/items')].find((d) => fs.existsSync(d))
  if (!artDir) return
  const { docs } = await payload.find({ collection: 'menu-items', where: { slug: { in: DRAWN } }, limit: 100, pagination: false, ...opts() })
  let drawn = 0
  for (const item of docs) {
    const file = path.join(artDir, `${item.slug}.webp`)
    if (item.image || !fs.existsSync(file)) continue
    const alt = `تصویرسازی ${item.title}`
    const media = (await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1, ...opts() })).docs[0] ?? (await payload.create({ collection: 'media', data: { alt, credit: 'کافه آبی' }, filePath: file, ...opts() }))
    await payload.update({ collection: 'menu-items', id: item.id, data: { image: media.id }, ...opts() })
    drawn++
  }
  payload.logger.info(`v29 new drinks' drawings: ${drawn} items`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // content only: the manager's menu room is where it changes from here
}
