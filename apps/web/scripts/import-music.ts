/**
 * Put Cafe Abi's songs on the gramophone.
 *
 *   npm run music:import -- "C:\path\to\songs"
 *
 * Reads the list in scripts/music.manifest.ts, uploads each audio file (object storage) with
 * its sleeve drawing, and keeps the crate order. Safe to run again: records are matched by
 * title and updated in place. The synthesized demo samples from the seed are unpublished.
 */
import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { MUSIC } from './music.manifest'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const ctx = () => ({ disableRevalidate: true })
const ARTIST = 'کافه آبی'
const DEMO_ARTIST = 'نمونهٔ آزمایشی'

async function sleeveImage(payload: Payload, slug: string, title: string) {
  const file = path.resolve(dirname, '../public/brand/sleeves', `${slug}.webp`)
  if (!fs.existsSync(file)) return null
  const alt = `طرح جلد صفحهٔ «${title}»`
  const found = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1, overrideAccess: true })
  if (found.docs[0]) return found.docs[0]
  return payload.create({ collection: 'media', data: { alt, credit: ARTIST }, filePath: file, overrideAccess: true, context: ctx() })
}

async function run() {
  const dir = process.argv[2]
  if (!dir || !fs.existsSync(dir)) {
    console.error('Usage: npm run music:import -- "<folder with the audio files>"')
    process.exit(1)
  }
  const payload = await getPayload({ config })
  // File names from phones and messengers mix Arabic/Persian letters, ZWNJ and diacritics: compare loosely.
  const loose = (n: string) =>
    n
      .normalize('NFC')
      .replace(/[يى]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[‌‏ً-ْ]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
  const files = fs.readdirSync(dir)

  let order = 10
  for (const m of MUSIC) {
    const actual = files.find((n) => loose(n) === loose(m.file))
    if (!actual) {
      payload.logger.warn(`Missing file, skipped: ${m.file}`)
      order += 10
      continue
    }
    const filePath = path.join(dir, actual)
    const sleeve = await sleeveImage(payload, m.sleeve, m.title)
    const data = { title: m.title, artist: ARTIST, sleeve: sleeve?.id ?? null, tone: m.tone, order, published: true }
    const found = await payload.find({ collection: 'tracks', where: { title: { equals: m.title } }, limit: 1, overrideAccess: true })
    if (found.docs[0]) {
      await payload.update({ collection: 'tracks', id: found.docs[0].id, data, overrideAccess: true, context: ctx() })
      payload.logger.info(`Updated: ${m.title}`)
    } else {
      await payload.create({ collection: 'tracks', data, filePath, overrideAccess: true, context: ctx() })
      payload.logger.info(`Added: ${m.title}`)
    }
    order += 10
  }

  const demos = await payload.update({
    collection: 'tracks',
    where: { artist: { equals: DEMO_ARTIST } },
    data: { published: false },
    overrideAccess: true,
    context: ctx(),
  })
  if (demos.docs.length) payload.logger.info(`Unpublished ${demos.docs.length} demo sample(s).`)
  payload.logger.info('Done. The homepage refreshes within 10 minutes (or restart the app).')
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
