/**
 * Local demo for «صداهای آبی»: puts a handful of made-up voices (synthetic hummed audio,
 * some with a photo from design/references) so the page can be seen and tested. Demo only:
 * it refuses to run without SEED_DEMO=true, marks every row in its private note, and
 * `--clear` takes them all down again. Never run against production.
 *
 *   SEED_DEMO=true npx tsx scripts/demo-voices.ts          (from apps/web)
 *   SEED_DEMO=true npx tsx scripts/demo-voices.ts --clear
 */
import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const MARK = 'demo-voices-seed'
const dirname = path.dirname(fileURLToPath(import.meta.url))
const ref = (f: string) => path.resolve(dirname, '../../../design', f)

type Demo = { title: string; name: string; theme: string; mood: string; status: 'approved' | 'featured'; seconds: number; photo?: string; caption?: string }
const DEMOS: Demo[] = [
  { title: 'اولین قهوه، کنار پنجره', name: 'مریم', theme: 'memory', mood: 'nostalgic', status: 'featured', seconds: 42, photo: 'references/12.jpg', caption: 'نمونه: یادداشتی که آبی کنار یک صدا می‌گذارد.' },
  { title: 'آبی عزیز', name: 'رضا', theme: 'letter', mood: 'tender', status: 'featured', seconds: 64, photo: 'crops/stamp-whaleshark.jpg' },
  { title: 'نهنگی که شب‌ها بیدار است', name: 'سارا', theme: 'story', mood: 'playful', status: 'approved', seconds: 95 },
  { title: 'آرامش بعد از باران', name: '', theme: 'feeling', mood: 'calm', status: 'approved', seconds: 21 },
  { title: 'کرک ساعت پنج', name: 'امید', theme: 'experience', mood: 'joy', status: 'approved', seconds: 33 },
  { title: 'کاش موسیقی کمی آرام‌تر بود', name: 'نگار', theme: 'feedback', mood: 'inspired', status: 'approved', seconds: 18 },
  { title: 'تلفن قرمز زنگ خورد', name: 'علی', theme: 'story', mood: 'nostalgic', status: 'featured', seconds: 120, photo: 'references/14.jpg' },
  { title: 'عصر جمعه با بابا', name: 'لیلا', theme: 'memory', mood: 'tender', status: 'approved', seconds: 51, photo: 'references/9.jpg' },
  { title: 'حس دریا', name: 'پویا', theme: 'feeling', mood: 'inspired', status: 'approved', seconds: 27, photo: 'references/11.jpg' },
  { title: 'برای آدم سال بعد', name: '', theme: 'letter', mood: 'calm', status: 'approved', seconds: 73 },
  { title: 'لته‌ای که شکل نهنگ بود', name: 'هستی', theme: 'experience', mood: 'playful', status: 'approved', seconds: 15 },
  { title: 'یک کیک خرما بگذارید', name: 'حمید', theme: 'feedback', mood: 'joy', status: 'approved', seconds: 24 },
  { title: 'روزی که باران آمد', name: 'نازنین', theme: 'memory', mood: 'calm', status: 'approved', seconds: 39 },
  { title: 'نخل و فانوس', name: 'کاوه', theme: 'feeling', mood: 'nostalgic', status: 'approved', seconds: 46, photo: 'references/13.jpg' },
]

/** A soft hum shaped like speech (syllables and pauses), and its 64 loudness peaks. */
function hum(seconds: number, seed: number): { wav: Buffer; peaks: number[] } {
  const rate = 12000
  const n = seconds * rate
  let s = seed
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const env = new Float32Array(n)
  let i = 0
  while (i < n) {
    const len = Math.floor(rate * (0.12 + rnd() * 0.35))
    const gap = rnd() < 0.18 ? Math.floor(rate * (0.3 + rnd() * 0.6)) : Math.floor(rate * 0.04)
    const amp = 0.25 + rnd() * 0.75
    for (let k = 0; k < len && i + k < n; k++) env[i + k] = amp * Math.sin((Math.PI * k) / len)
    i += len + gap
  }
  const pcm = Buffer.alloc(n * 2)
  const f0 = 150 + rnd() * 90
  for (let k = 0; k < n; k++) {
    const t = k / rate
    const v = env[k]! * (0.6 * Math.sin(2 * Math.PI * f0 * t) + 0.25 * Math.sin(4 * Math.PI * f0 * t) + 0.1 * Math.sin(6 * Math.PI * f0 * t))
    pcm.writeInt16LE(Math.round(v * 0.3 * 32767), k * 2)
  }
  const head = Buffer.alloc(44)
  head.write('RIFF', 0)
  head.writeUInt32LE(36 + pcm.length, 4)
  head.write('WAVEfmt ', 8)
  head.writeUInt32LE(16, 16)
  head.writeUInt16LE(1, 20)
  head.writeUInt16LE(1, 22)
  head.writeUInt32LE(rate, 24)
  head.writeUInt32LE(rate * 2, 28)
  head.writeUInt16LE(2, 32)
  head.writeUInt16LE(16, 34)
  head.write('data', 36)
  head.writeUInt32LE(pcm.length, 40)
  const size = Math.floor(n / 64)
  const raw = Array.from({ length: 64 }, (_, b) => {
    let m = 0
    for (let k = b * size; k < (b + 1) * size; k++) m = Math.max(m, env[k]!)
    return m
  })
  const max = Math.max(...raw, 0.001)
  return { wav: Buffer.concat([head, pcm]), peaks: raw.map((v) => Math.round(Math.min(1, (v / max) * 0.95 + 0.03) * 1000) / 1000) }
}

async function run() {
  if (process.env.SEED_DEMO !== 'true') throw new Error('Demo voices only with SEED_DEMO=true (local development).')
  const payload = await getPayload({ config })
  const old = await payload.find({ collection: 'voices', where: { moderatorNotes: { equals: MARK } }, limit: 200, depth: 0, overrideAccess: true })
  for (const d of old.docs) await payload.delete({ collection: 'voices', id: d.id, overrideAccess: true, context: { disableRevalidate: true } })
  payload.logger.info(`removed ${old.docs.length} demo voices`)
  if (process.argv.includes('--clear')) process.exit(0)

  for (const [k, d] of DEMOS.entries()) {
    const { wav, peaks } = hum(d.seconds, 7919 * (k + 3))
    let photo: number | undefined
    if (d.photo) {
      const file = fs.readFileSync(ref(d.photo))
      const pic = await payload.create({ collection: 'voice-photos', data: { public: false }, file: { data: file, mimetype: 'image/jpeg', name: `demo-${k}.jpg`, size: file.length }, overrideAccess: true })
      photo = pic.id
    }
    await payload.create({
      collection: 'voices',
      overrideAccess: true,
      context: { disableRevalidate: true },
      data: {
        status: d.status,
        consentPublish: true,
        title: d.title,
        displayName: d.name || undefined,
        mood: d.mood as never,
        theme: d.theme as never,
        durationMs: d.seconds * 1000,
        peaks,
        curatorCaption: d.caption,
        photo,
        moderatorNotes: MARK,
        source: 'web',
      },
      file: { data: wav, mimetype: 'audio/wav', name: `demo-voice-${k}.wav`, size: wav.length },
    })
  }
  payload.logger.info(`hung ${DEMOS.length} demo voices`)
  process.exit(0)
}

void run().catch((e) => {
  console.error(e)
  process.exit(1)
})
