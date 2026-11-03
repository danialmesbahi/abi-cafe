import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { importRealMenu } from '../modules/menu/realMenu'

/**
 * The café's real menu from its Restivo page (Dani, 2026-10-29): prices, versions, breakfast and
 * the kitchen's categories (modules/menu/realMenu.data.ts). A fresh database has no menu yet and
 * gets it from the seed instead.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { totalDocs } = await payload.count({ collection: 'menu-categories', overrideAccess: true, req })
  if (!totalDocs) return
  const log = await importRealMenu(payload, req)
  payload.logger.info(`v25 real menu: ${log.length} changes`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // content only: the manager's rooms are where it changes from here
}
