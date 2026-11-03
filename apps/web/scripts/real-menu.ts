/**
 * Puts the café's real menu (src/modules/menu/realMenu.data.ts, from its Restivo page) on a local
 * database: names, descriptions, prices and versions, new breakfast and kitchen categories. The
 * server gets the same through migration v25. Safe to run again.
 *
 *   npx tsx scripts/real-menu.ts          (from apps/web)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { importRealMenu } from '../src/modules/menu/realMenu'

async function main() {
  const payload = await getPayload({ config })
  const log = await importRealMenu(payload)
  payload.logger.info(log.length ? `real menu:\n  ${log.join('\n  ')}` : 'real menu: already up to date')
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
