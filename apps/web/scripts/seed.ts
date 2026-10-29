/**
 * Seed Cafe Abi with its real printed-menu content and drawn brand illustrations.
 *
 *   npm run seed                 → real content only (real prices from the café's menu, no "recommended" flags)
 *   SEED_DEMO=true npm run seed  → also demo specials / sample journal + survey,
 *                                  clearly marked for replacement before launch.
 *
 * Idempotent: re-running updates by slug instead of duplicating.
 */
import 'dotenv/config'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import { CreateBucketCommand, HeadBucketCommand, HeadObjectCommand, S3Client } from '@aws-sdk/client-s3'
import config from '../src/payload.config'
import { fillVisitFacts } from './visit-facts'
import { OFF_MENU } from './off-menu'
import { importRealMenu } from '../src/modules/menu/realMenu'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const brand = (f: string) => path.resolve(dirname, '../public/brand', f)
const DEMO = process.env.SEED_DEMO === 'true'
/** A fresh context per operation: plugins write per-request flags into it (e.g. skipCloudStorage). */
const ctx = () => ({ disableRevalidate: true })

type Doc = { id: number }

/**
 * «قفسه انتخاب‌ها»: choices many drinks share, picked by the guest at the + key. The lines of
 * beans are the espresso's own; milks are Dani's list; syrups are the cold bar's note.
 * What each option adds or takes off is the manager's (the «قیمت‌ها» key); demo numbers only with SEED_DEMO.
 */
type Shelf = 'beans' | 'milk' | 'syrup'
const SHELVES: { key: Shelf; name: string; options: string[]; demoExtra: number[] }[] = [
  { key: 'beans', name: 'لاین قهوه', options: ['۱۰۰ عربیکا', '۵۰/۵۰', '۳۰/۷۰ (۷۰ روبوستا)'], demoExtra: [0, -5000, -10000] },
  { key: 'milk', name: 'شیر', options: ['شیر معمولی', 'شیر بادام', 'شیر فندق', 'شیر زیرو'], demoExtra: [0, 25000, 25000, 5000] },
  { key: 'syrup', name: 'سیروپ', options: ['بدون سیروپ', 'کارامل', 'فندق', 'وانیل', 'نارگیل', 'آیریش'], demoExtra: [0, 15000, 15000, 15000, 15000, 20000] },
]

async function upsert<T extends Doc>(payload: Payload, collection: string, slug: string, data: Record<string, unknown>): Promise<T> {
  const found = await payload.find({ collection: collection as never, where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })
  if (found.docs[0]) {
    return (await payload.update({ collection: collection as never, id: (found.docs[0] as Doc).id, data: data as never, overrideAccess: true, context: ctx() })) as unknown as T
  }
  return (await payload.create({ collection: collection as never, data: { ...data, slug } as never, overrideAccess: true, context: ctx() })) as unknown as T
}

async function image(payload: Payload, file: string, alt: string, credit = 'کافه آبی'): Promise<Doc> {
  const found = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1, overrideAccess: true })
  const existing = found.docs[0]
  if (existing) {
    // Self-heal: a previous interrupted run can leave a row whose file never reached storage.
    const ok = await fileReachable(existing.url)
    if (ok) return existing
    return payload.update({ collection: 'media', id: existing.id, data: { alt, credit }, filePath: brand(file), overrideAccess: true, context: ctx() })
  }
  return payload.create({ collection: 'media', data: { alt, credit }, filePath: brand(file), overrideAccess: true, context: ctx() })
}

async function fileReachable(url?: string | null): Promise<boolean> {
  if (!url || !process.env.S3_BUCKET) return true
  const key = decodeURIComponent(url.split('/file/')[1]?.split('?')[0] ?? '')
  const s3 = s3Client()
  try {
    await s3.send(new HeadObjectCommand({ Bucket: process.env.S3_BUCKET, Key: `media/${key}` }))
    return true
  } catch {
    return false
  }
}

const MENU: {
  slug: string
  title: string
  intro?: string
  emblem: string
  ink: string
  notes?: { title: string; body: string }[]
  items: { slug: string; title: string; latin?: string; description?: string; variants?: string[]; choices?: Shelf[]; tags?: string[]; ingredients?: string[]; demoPrice?: number; demo?: 'special' | 'recommended'; note?: string }[]
}[] = [
  {
    slug: 'hot-coffee',
    title: 'بار گرم بر پایه قهوه',
    intro: 'از اسپرسوی تلخ تا موکای شکلاتی.',
    emblem: 'cup',
    ink: 'ink',
    items: [
      { slug: 'espresso', title: 'اسپرسو', latin: 'Espresso', description: 'دانه‌ات را انتخاب کن: صددرصد عربیکا، ترکیب پنجاه‌پنجاه، یا سی‌هفتاد با هفتاد درصد روبوستا برای طعمی پرقدرت‌تر.', choices: ['beans'], tags: ['hot'], demoPrice: 85000 },
      { slug: 'americano', title: 'آمریکانو', latin: 'Americano', description: 'اسپرسو و آب داغ؛ ملایم‌تر و طولانی‌تر.', choices: ['beans'], tags: ['hot'], demoPrice: 90000 },
      { slug: 'latte', title: 'لته کلاسیک', latin: 'Latte', description: 'اسپرسو با شیر بخارداده و لایه‌ای نازک از فوم.', choices: ['beans', 'milk', 'syrup'], tags: ['hot', 'dairy'], ingredients: ['اسپرسو', 'شیر بخارداده', 'فوم شیر'], demoPrice: 120000, demo: 'recommended', note: 'اگر اولین بار است، از همین شروع کن.' },
      { slug: 'cappuccino', title: 'کاپوچینو کلاسیک', latin: 'Cappuccino', description: 'اسپرسو، شیر و فومی ضخیم‌تر از لته.', choices: ['beans', 'milk', 'syrup'], tags: ['hot', 'dairy'], ingredients: ['اسپرسو', 'شیر', 'فوم ضخیم'], demoPrice: 115000 },
      { slug: 'cortado', title: 'کورتادو', latin: 'Cortado', description: 'اسپرسو با کمی شیر گرم؛ نسبت برابر.', choices: ['beans', 'milk'], tags: ['hot', 'dairy'], demoPrice: 100000 },
      { slug: 'mocha', title: 'موکا', latin: 'Mocha', description: 'اسپرسو، شکلات و شیر.', choices: ['beans', 'milk'], tags: ['hot', 'dairy'], ingredients: ['اسپرسو', 'شکلات', 'شیر'], demoPrice: 130000 },
    ],
  },
  {
    slug: 'cold-coffee',
    title: 'بار سرد بر پایه قهوه',
    intro: 'برای ظهرهای شرجی بوشهر.',
    emblem: 'iced',
    ink: 'tile',
    items: [
      { slug: 'iced-americano', title: 'آیس آمریکانو', latin: 'Iced Americano', variants: ['کلاسیک', 'سودا'], choices: ['beans'], tags: ['cold'], demoPrice: 95000 },
      { slug: 'iced-latte', title: 'آیس لته', latin: 'Iced Latte', choices: ['beans', 'milk', 'syrup'], tags: ['cold', 'dairy'], ingredients: ['اسپرسو', 'شیر سرد', 'یخ'], demoPrice: 125000, demo: 'recommended' },
      { slug: 'affogato', title: 'آفوگاتو', latin: 'Affogato', description: 'یک اسکوپ بستنی وانیلی زیر یک شات اسپرسوی داغ.', tags: ['cold', 'dairy'], ingredients: ['بستنی وانیلی', 'اسپرسو'], demoPrice: 140000, demo: 'special', note: 'داغ و سرد، هم‌زمان.' },
      { slug: 'iced-mocha', title: 'آیس موکا', latin: 'Iced Mocha', choices: ['beans', 'milk'], tags: ['cold', 'dairy'], demoPrice: 135000 },
    ],
  },
  {
    slug: 'hot-bar',
    title: 'بار گرم',
    emblem: 'dhow',
    ink: 'vermilion',
    items: [
      { slug: 'hot-chocolate', title: 'هات چاکلت', latin: 'Hot Chocolate', tags: ['hot', 'dairy', 'caffeine-free'], demoPrice: 120000 },
      { slug: 'masala', title: 'ماسالا', latin: 'Masala Chai', description: 'چای سیاه دم‌کشیده با شیر و ادویه‌های گرم.', tags: ['hot', 'dairy'], ingredients: ['چای سیاه', 'شیر', 'هل', 'دارچین', 'زنجبیل'], demoPrice: 95000 },
      { slug: 'karak', title: 'چای کرک', latin: 'Karak Chai', description: 'چای غلیظ و شیرین با شیر و هل؛ نوشیدنی آشنای سواحل خلیج فارس.', tags: ['hot', 'dairy', 'local'], ingredients: ['چای سیاه', 'شیر', 'هل', 'زعفران'], demoPrice: 90000, demo: 'special', note: 'طعم عصرهای جنوب.' },
    ],
  },
  {
    slug: 'tea',
    title: 'چای',
    emblem: 'estekan',
    ink: 'palm',
    items: [
      { slug: 'black-tea', title: 'چای سیاه', tags: ['hot'], demoPrice: 50000 },
      { slug: 'green-tea', title: 'چای سبز', tags: ['hot'], demoPrice: 60000 },
      { slug: 'saffron-tea', title: 'چای زعفران', tags: ['hot'], demoPrice: 75000 },
      { slug: 'cinnamon-tea', title: 'چای دارچین', tags: ['hot'], demoPrice: 60000 },
      { slug: 'sour-tea', title: 'چای ترش', description: 'دمنوش سرخ و ترش گل چای ترش.', tags: ['hot', 'caffeine-free'], demoPrice: 60000 },
      { slug: 'milk-tea', title: 'شیرچای', tags: ['hot', 'dairy'], demoPrice: 70000 },
    ],
  },
  {
    slug: 'sherbets',
    title: 'شربت خنک‌نوش',
    intro: 'خنکای بوشهری، بی‌قهوه.',
    emblem: 'whaleshark',
    ink: 'tile',
    items: [
      { slug: 'vimto', title: 'ویمتو', latin: 'Vimto', variants: ['کلاسیک', 'سودا'], tags: ['cold', 'caffeine-free'], demoPrice: 80000 },
      { slug: 'sunquick', title: 'سانکوییک', latin: 'Sunquick', variants: ['کلاسیک', 'سودا'], tags: ['cold', 'caffeine-free'], demoPrice: 75000 },
      { slug: 'taroneh', title: 'عرق طارونه', description: 'عرق گیاهی معطر از گل نخل خرما؛ از نوشیدنی‌های قدیمی جنوب.', tags: ['cold', 'caffeine-free', 'local'], demoPrice: 70000, demo: 'recommended', note: 'اگر بوشهری نیستی، این را امتحان کن.' },
      { slug: 'chicory', title: 'عرق کاسنی', tags: ['cold', 'caffeine-free'], demoPrice: 65000 },
      { slug: 'rose-saffron', title: 'گلاب زعفران', tags: ['cold', 'caffeine-free'], ingredients: ['گلاب', 'زعفران', 'یخ'], demoPrice: 85000 },
    ],
  },
  {
    slug: 'bakery',
    title: 'بیکری',
    emblem: 'cake',
    ink: 'saffron',
    items: [
      { slug: 'cake-of-the-day', title: 'کیک روز', description: 'هر روز یک کیک؛ از پیشخوان بپرسید امروز چه داریم.', tags: ['gluten', 'dairy'], demoPrice: 110000 },
      { slug: 'cookie', title: 'کوکی', tags: ['gluten'], demoPrice: 60000 },
    ],
  },
  {
    slug: 'sandwiches',
    title: 'ساندویچ‌های آماده',
    emblem: 'sandwich',
    ink: 'ink',
    notes: [{ title: 'از ویترین', body: 'ساندویچ‌های آماده امروز را در ویترین کنار پیشخوان ببینید.' }],
    items: [],
  },
]


// shakes, juice and mocktails, after the cold sherbets
MENU.splice(MENU.findIndex((c) => c.slug === 'sherbets') + 1, 0, ...OFF_MENU)

/** Drawn illustration for a menu item (public/brand/items/<slug>.webp), if it exists. */
async function itemArt(payload: Payload, slug: string, title: string): Promise<Doc | null> {
  const file = path.resolve(dirname, '../public/brand/items', `${slug}.webp`)
  const fs = await import('fs')
  if (!fs.existsSync(file)) return null
  return image(payload, `items/${slug}.webp`, `تصویرسازی ${title}`, 'کافه آبی')
}

const s3Client = () =>
  new S3Client({
    endpoint: process.env.S3_ENDPOINT || undefined,
    region: process.env.S3_REGION || 'us-east-1',
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
    credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '' },
  })

/** Development convenience: create the bucket if the local S3 store is empty. */
async function ensureBucket() {
  const Bucket = process.env.S3_BUCKET
  if (!Bucket) return
  const s3 = s3Client()
  try {
    await s3.send(new HeadBucketCommand({ Bucket }))
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket }))
    console.info(`Created bucket ${Bucket}`)
  }
}


/** Taste (strength, sweetness 0–10) and cup layers (bottom → top, %) per item: standard recipe ratios, shown as approximate. */
const TASTE: Record<string, { t: [number, number]; l?: [string, number][] }> = {
  espresso: { t: [10, 0], l: [['espresso', 100]] },
  americano: { t: [8, 0], l: [['espresso', 30], ['water', 70]] },
  latte: { t: [4, 2], l: [['espresso', 20], ['milk', 60], ['foam', 20]] },
  cappuccino: { t: [6, 2], l: [['espresso', 33], ['milk', 33], ['foam', 34]] },
  cortado: { t: [7, 1], l: [['espresso', 50], ['milk', 50]] },
  mocha: { t: [5, 7], l: [['chocolate', 20], ['espresso', 30], ['milk', 40], ['foam', 10]] },
  'iced-americano': { t: [8, 0], l: [['espresso', 25], ['water', 45], ['ice', 30]] },
  'iced-latte': { t: [4, 2], l: [['espresso', 20], ['milk', 50], ['ice', 30]] },
  affogato: { t: [6, 8], l: [['icecream', 60], ['espresso', 40]] },
  'iced-mocha': { t: [5, 7], l: [['chocolate', 15], ['espresso', 25], ['milk', 30], ['ice', 20], ['cream', 10]] },
  'hot-chocolate': { t: [1, 9], l: [['chocolate', 45], ['milk', 45], ['foam', 10]] },
  masala: { t: [4, 5], l: [['tea', 50], ['milk', 50]] },
  karak: { t: [4, 7], l: [['tea', 55], ['milk', 45]] },
  'black-tea': { t: [5, 0], l: [['tea', 100]] },
  'green-tea': { t: [3, 0], l: [['tea', 100]] },
  'saffron-tea': { t: [3, 2], l: [['tea', 100]] },
  'cinnamon-tea': { t: [3, 1], l: [['tea', 100]] },
  'sour-tea': { t: [1, 1], l: [['herbal', 100]] },
  'milk-tea': { t: [3, 4], l: [['tea', 60], ['milk', 40]] },
  vimto: { t: [0, 8], l: [['syrup', 35], ['soda', 40], ['ice', 25]] },
  sunquick: { t: [0, 8], l: [['juice', 40], ['water', 35], ['ice', 25]] },
  taroneh: { t: [0, 1], l: [['distillate', 75], ['ice', 25]] },
  chicory: { t: [0, 0], l: [['distillate', 75], ['ice', 25]] },
  'rose-saffron': { t: [0, 6], l: [['syrup', 40], ['water', 35], ['ice', 25]] },
  'cake-of-the-day': { t: [0, 9] },
  cookie: { t: [0, 8] },
}

async function run() {
  await ensureBucket()
  const payload = await getPayload({ config })
  payload.logger.info(DEMO ? '⚠ SEED_DEMO=true: demo prices/specials/journal will be created. Replace before launch.' : 'Seeding real content only.')

  // --- admin
  const users = await payload.count({ collection: 'users', overrideAccess: true })
  if (users.totalDocs === 0) {
    const email = process.env.SEED_ADMIN_EMAIL
    const password = process.env.SEED_ADMIN_PASSWORD
    if (email && password) {
      await payload.create({ collection: 'users', data: { email, password, name: 'مدیر کافه', roles: ['admin'] }, overrideAccess: true })
      payload.logger.info(`Admin created: ${email} (password from SEED_ADMIN_PASSWORD)`)
    } else {
      payload.logger.warn('No users and SEED_ADMIN_EMAIL/SEED_ADMIN_PASSWORD not set: create the first admin at /admin.')
    }
  }

  // --- media: drawn scenes in the café's illustration style (no photography is published)
  const interior = await image(payload, 'scenes/hero-interior.webp', 'تصویرسازی فضای داخل کافه آبی: مبل آبی، دیوار پرتره‌ها، قفسه کتاب و گلدان‌ها زیر قاب نور آبی سقف')
  const wall = await image(payload, 'scenes/wall.webp', 'تصویرسازی دیوار پرتره‌ها: نه پرتره رنگی روی زمینه‌های زرد، آبی و قرمز')
  const espressoArt = await image(payload, 'scenes/cover-espresso.webp', 'تصویرسازی یک فنجان اسپرسو میان دو کاسه دانه قهوه')
  const cornerArt = await image(payload, 'scenes/cover-walls.webp', 'تصویرسازی گوشه نخل: تابلوی نخل، دو صندلی چوبی و تلفن قرمز قدیمی')
  const whaleArt = await image(payload, 'scenes/cover-whale.webp', 'تصویرسازی گردنبند چوبی دم نهنگ جلوی مجسمه نهنگ')

  // --- the shelves of choices (by name; options are only filled in when the shelf is new)
  const shelfId: Partial<Record<Shelf, number>> = {}
  for (const [n, sh] of SHELVES.entries()) {
    const found = await payload.find({ collection: 'menu-choices', where: { name: { equals: sh.name } }, limit: 1, depth: 0, overrideAccess: true })
    const doc = found.docs[0] ?? (await payload.create({ collection: 'menu-choices', data: { name: sh.name, options: sh.options.map((label, k) => ({ label, extra: DEMO && sh.demoExtra[k] ? sh.demoExtra[k] : null })), sortOrder: (n + 1) * 10 }, overrideAccess: true, context: ctx() }))
    shelfId[sh.key] = doc.id
  }

  // --- menu
    let catOrder = 10
  for (const c of MENU) {
    const cat = await upsert<Doc>(payload, 'menu-categories', c.slug, {
      title: c.title,
      intro: c.intro ?? '',
      emblem: c.emblem,
      ink: c.ink,
      order: catOrder,
      visible: true,
      notes: c.notes ?? [],
    })
    catOrder += 10
    let itemOrder = 10
    for (const it of c.items) {
      await upsert(payload, 'menu-items', it.slug, {
        title: it.title,
        latinName: it.latin ?? '',
        category: cat.id,
        description: it.description ?? '',
        variants: (it.variants ?? []).map((label) => ({ label })),
        choices: (it.choices ?? []).map((k) => shelfId[k]).filter(Boolean),
        ingredients: (it.ingredients ?? []).map((name) => ({ name })),
        tags: it.tags ?? [],
        status: 'available',
        sortOrder: itemOrder,
        price: DEMO ? it.demoPrice : null,
        strength: TASTE[it.slug]?.t[0] ?? null,
        sweetness: TASTE[it.slug]?.t[1] ?? null,
        layers: (TASTE[it.slug]?.l ?? []).map(([ingredient, share]) => ({ ingredient, share })) as never,
        image: (await itemArt(payload, it.slug, it.title))?.id,
        isSpecial: DEMO && it.demo === 'special',
        isRecommended: DEMO && it.demo === 'recommended',
        specialNote: DEMO ? (it.note ?? '') : '',
      })
      itemOrder += 10
    }
  }

  // the café's real menu on top (its Restivo page): prices, versions, breakfast and the kitchen
  const real = await importRealMenu(payload)
  payload.logger.info(`Real menu: ${real.length} changes`)

  // --- site facts (only what we actually know; visit facts from the café's public listings, only into empty fields)
  await payload.updateGlobal({
    slug: 'site-settings',
    context: ctx(),
    data: {
      name: 'کافه آبی',
      latinName: 'Cafe Abi',
      description: 'کافه آبی، کافه‌ای هنری در بوشهر؛ قهوه، چای جنوبی، و دیوارهایی برای آثار هنرمندان.',
      instagram: 'abicafebar',
      city: 'بوشهر',
      showPrices: true,
      priceUnitNote: 'قیمت‌ها به تومان است.',
      // everything the café serves is on the menu (scripts/off-menu.ts), so there is no «not on the menu» note
      offMenuNote: '',
    },
  })
  const filled = await fillVisitFacts(payload, ctx())
  if (filled.length) payload.logger.info(`Visit facts filled: ${filled.join(', ')}`)

  // --- journal taxonomy
  const sections: Record<string, Doc> = {}
  for (const [slug, title, description] of [
    ['stories', 'روایت', 'قصه‌هایی از کافه و آدم‌هایش'],
    ['artists', 'هنرمندان', 'معرفی هنرمندانی که آثارشان روی دیوارهای آبی است'],
    ['south', 'جنوب', 'فرهنگ، طعم و روزمرگی بوشهر'],
    ['news', 'تازه‌ها', 'خبرهای کوتاه کافه'],
  ] as const) {
    sections[slug] = await upsert<Doc>(payload, 'journal-categories', slug, { title, description })
  }
  const team = await upsert<Doc>(payload, 'authors', 'abi-team', { name: 'تحریریه آبی', role: 'کافه آبی' })

  const para = (text: string) => ({ type: 'paragraph', version: 1, direction: 'rtl', format: '', indent: 0, textFormat: 0, children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }] })
  const h2 = (text: string) => ({ type: 'heading', tag: 'h2', version: 1, direction: 'rtl', format: '', indent: 0, children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }] })
  const block = (fields: Record<string, unknown>) => ({ type: 'block', version: 2, format: '', fields: { id: Math.random().toString(16).slice(2, 26), blockName: '', ...fields } })
  const doc = (children: unknown[]) => ({ root: { type: 'root', version: 1, direction: 'rtl', format: '', indent: 0, children } }) as never

  const hasPosts = (await payload.count({ collection: 'posts', overrideAccess: true })).totalDocs > 0
  if (!hasPosts) {
    await payload.create({
      collection: 'posts',
      overrideAccess: true,
      context: ctx(),
      data: {
        title: 'اسپرسو را چطور بخواهیم؟',
        slug: 'espresso-ratios',
        excerpt: 'در منوی آبی، اسپرسو سه نسخه دارد. فرقشان در نسبت دو دانه قهوه است: عربیکا و روبوستا.',
        layout: 'essay',
        category: sections.stories!.id,
        authors: [team.id],
        cover: espressoArt.id,
        _status: 'published',
        publishedAt: new Date(Date.now() - 3 * 864e5).toISOString(),
        content: doc([
          para('اگر منوی چاپی آبی را دیده باشید، کنار اسپرسو سه عدد نوشته شده: ۱۰۰ عربیکا، ۵۰/۵۰ و ۳۰/۷۰. این عددها نسبت دو گونه اصلی قهوه در ترکیب دانه است.'),
          h2('عربیکا'),
          para('عربیکا معمولاً اسیدیته و عطر بیشتری دارد و طعمش لطیف‌تر است. اسپرسوی صددرصد عربیکا برای کسی است که می‌خواهد نت‌های میوه‌ای و گل‌گونه قهوه را بشنود.'),
          h2('روبوستا'),
          para('روبوستا کافئین بیشتری دارد، تلخ‌تر و پرقدرت‌تر است و کرمای ضخیم‌تری می‌سازد. ترکیب ۳۰/۷۰ (هفتاد درصد روبوستا) برای کسی است که قهوه کوبنده می‌خواهد.'),
          block({ blockType: 'pullQuote', quote: 'ترکیب ۵۰/۵۰ جایی وسط این دو است؛ اگر نمی‌دانید کدام را بخواهید، از همین شروع کنید.', attribution: 'پیشخوان آبی' }),
          para('هر سه را می‌شود پایه نوشیدنی‌های دیگر هم کرد. کافی است به باریستا بگویید.'),
        ]),
      },
    })

    await payload.create({
      collection: 'posts',
      overrideAccess: true,
      context: ctx(),
      data: {
        title: 'روی دیوارهای آبی',
        slug: 'on-the-walls',
        excerpt: 'پرتره‌های پرشور روی زمینه زرد و آبی، و نخلی آرام روی کاغذ کرافت. دیوارهای کافه جای کار هنرمندهاست.',
        layout: 'photo',
        category: sections.artists!.id,
        authors: [team.id],
        cover: cornerArt.id,
        _status: 'published',
        publishedAt: new Date(Date.now() - 864e5).toISOString(),
        content: doc([
          para('آبی پیش از هر چیز یک کافه هنری است. دیوارها سفید مانده‌اند تا کار هنرمندان رویشان بنشیند و نور آبی سقف، مثل قاب دومی دورشان باشد.'),
          block({ blockType: 'figure', image: wall.id, caption: 'دیوار پرتره‌ها', size: 'full' }),
          para('در این بخش از مجله، هنرمندانی را معرفی می‌کنیم که آثارشان در کافه به نمایش درآمده است؛ با گفت‌وگو، عکس و روایت کارشان.'),
          block({ blockType: 'figure', image: interior.id, caption: 'یک عصر در آبی', size: 'wide' }),
          para('اگر اثری را روی دیوار دوست داشتید، برچسب کنار آن را ببینید یا از پیشخوان بپرسید.'),
        ]),
      },
    })

    if (DEMO) {
      await payload.create({
        collection: 'posts',
        overrideAccess: true,
        context: ctx(),
        data: {
          title: 'نهنگی در دستان شما',
          slug: 'whale-tail',
          excerpt: '«ظرافتی به وسعت اقیانوس، در دستان شما»؛ گردنبند چوبی دم نهنگ.',
          layout: 'news',
          category: sections.news!.id,
          authors: [team.id],
          cover: whaleArt.id,
          _status: 'published',
          publishedAt: new Date().toISOString(),
          content: doc([
            para('ظرافتی به وسعت اقیانوس، در دستان شما. گردنبند چوبی دم نهنگ را در کافه ببینید.'),
            para('[نمونه محتوا: این نوشته را با اطلاعات واقعی محصول جایگزین کنید.]'),
          ]),
        },
      })
    }
  }

  // --- a first survey (draft unless demo, so nothing goes live unreviewed)
  await upsert(payload, 'surveys', 'one-minute', {
    title: 'یک دقیقه با آبی',
    intro: 'چند پرسش کوتاه؛ کمتر از یک دقیقه. پاسخ‌ها بی‌نام است.',
    outro: 'ممنون که وقت گذاشتی. نظرت به دست ما رسید.',
    status: DEMO ? 'open' : 'draft',
    oncePerVisitor: true,
    questions: [
      { blockType: 'mood', prompt: 'امروز در آبی چه حالی داری؟', required: true },
      { blockType: 'rating', prompt: 'نوشیدنی امروزت را چطور دیدی؟', max: 5, required: true },
      {
        blockType: 'single',
        prompt: 'اولین بار چطور با آبی آشنا شدی؟',
        options: [
          { label: 'اینستاگرام', value: 'instagram' },
          { label: 'دوستان', value: 'friends' },
          { label: 'از جلوی کافه رد می‌شدم', value: 'passing' },
          { label: 'راه دیگر', value: 'other' },
        ],
      },
      {
        blockType: 'multiple',
        prompt: 'چه چیزی تو را به آبی برمی‌گرداند؟',
        help: 'هر چند تا که دوست داری.',
        options: [
          { label: 'قهوه و نوشیدنی', value: 'drinks' },
          { label: 'هنر روی دیوارها', value: 'art' },
          { label: 'حال‌وهوای کافه', value: 'atmosphere' },
          { label: 'آدم‌ها', value: 'people' },
          { label: 'موسیقی', value: 'music' },
        ],
      },
      { blockType: 'scale', prompt: 'چقدر احتمال دارد آبی را به دوستی پیشنهاد کنی؟', min: 0, max: 10, minLabel: 'اصلاً', maxLabel: 'حتماً' },
      { blockType: 'text', prompt: 'دوست داری چه چیزی به آبی اضافه شود؟', maxLength: 600, placeholder: 'یک نوشیدنی، یک برنامه، یک ایده…' },
      { blockType: 'voice', prompt: 'اگر دوست داری، با صدای خودت بگو.', help: 'اختیاری است.' },
    ],
  })

  // --- homepage composition content
  await payload.updateGlobal({
    slug: 'home-page',
    context: ctx(),
    data: {
      headline: 'آبی منتظرته',
      lede: 'برای قهوه، هنر و آدم‌ها.',
      heroImage: interior.id,
      counterTitle: 'امروز این‌ها را بچش',
      wallTitle: 'روی دیوار',
      wallText: 'دیوارهای آبی جای کار هنرمندهاست؛ از پرتره‌های پرشور روی زمینه زرد، تا نخلی آرام روی کاغذ کرافت. هر اثر برچسب خودش را دارد.',
      wallImage: wall.id,
    },
  })

  // --- gramophone records (DEMO: synthesized samples, only while the café's own songs are not there;
  // the real ones come from `npm run music:import`)
  const realTracks = await payload.count({ collection: 'tracks', where: { artist: { not_equals: 'نمونه آزمایشی' } }, overrideAccess: true })
  if (DEMO && realTracks.totalDocs === 0) {
    const samples = [
      { file: 'sample-1.wav', art: 'dhow', title: 'غروب لنج', tone: 'sky' },
      { file: 'sample-2.wav', art: 'karak', title: 'صبح با چای کرک', tone: 'cream' },
      { file: 'sample-3.wav', art: 'whaleshark', title: 'ساعت آبی', tone: 'navy' },
    ]
    let order = 10
    for (const t of samples) {
      const exists = await payload.find({ collection: 'tracks', where: { title: { equals: t.title } }, limit: 1, overrideAccess: true })
      if (exists.docs[0]) continue
      const sleeve = await image(payload, `art/${t.art}.webp`, `طرح جلد صفحه «${t.title}»`, 'کافه آبی')
      await payload.create({
        collection: 'tracks',
        overrideAccess: true,
        context: ctx(),
        data: {
          title: t.title,
          artist: 'نمونه آزمایشی',
          note: 'آهنگ نمونه؛ به‌زودی با موسیقی خود آبی جایگزین می‌شود.',
          sleeve: sleeve.id,
          tone: t.tone as 'sky',
          order,
          published: true,
        },
        filePath: path.resolve(dirname, 'assets', t.file),
      })
      order += 10
    }
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
