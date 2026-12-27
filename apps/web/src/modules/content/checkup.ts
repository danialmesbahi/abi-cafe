import type { Block, Run } from './deskBlocks'

/**
 * «آماده برای پیدا شدن»: what a story still needs so that a search engine shows it well and an
 * answer engine (ChatGPT, Gemini, Perplexity…) can quote it: one clear question answered at the top,
 * parts with names, facts with sources, links to the café's own pages. Pure, so the desk shows it
 * live while the story is being written.
 */
export interface Checkable {
  title: string
  excerpt: string
  slug: string
  seoTitle: string
  seoDescription: string
  hasCover: boolean
  hasAuthor: boolean
  tags: number
  points: string[]
  sources: number
  blocks: Block[]
}
export interface Check {
  id: string
  ok: boolean
  /** what is right, or what to do */
  words: string
}

export const SEO_TITLE_MAX = 60
export const SEO_DESC_MAX = 160
export const SLUG_MAX = 60

const flat = (r: Run[]) => r.map((x) => (x.br ? ' ' : x.text)).join('')
const textOf = (b: Block): string =>
  'runs' in b ? flat(b.runs) : 'items' in b ? b.items.map(flat).join(' ') : b.kind === 'qa' ? b.pairs.map((p) => `${p.question} ${p.answer}`).join(' ') : b.kind === 'pullQuote' ? b.quote : ''
const count = (s: string) => s.split(/\s+/).filter(Boolean).length
const linksOf = (b: Block): string[] => ('runs' in b ? b.runs : 'items' in b ? b.items.flat() : []).flatMap((r) => (r.href ? [r.href] : []))

export function checkup(s: Checkable): Check[] {
  const words = count(s.blocks.map(textOf).join(' '))
  const heads = s.blocks.filter((b) => b.kind === 'h2').length
  const first = s.blocks.find((b) => b.kind === 'p' && count(textOf(b)) > 0)
  const lead = first ? count(textOf(first)) : 0
  const title = (s.seoTitle || s.title).trim().length
  const desc = (s.seoDescription || s.excerpt).trim().length
  const inside = s.blocks.flatMap(linksOf).some((h) => h.startsWith('/') || /abicafe\./.test(h))
  const check = (id: string, ok: boolean, yes: string, no: string): Check => ({ id, ok, words: ok ? yes : no })
  return [
    check('title', title >= 15 && title <= SEO_TITLE_MAX, 'اندازه عنوان خوب است.', title > SEO_TITLE_MAX ? 'عنوان در گوگل بریده می‌شود؛ در «عنوان برای گوگل» کوتاه‌ترش را بنویس.' : 'عنوان کمی دقیق‌تر: بگو نوشته درباره چیست.'),
    check('desc', desc >= 60 && desc <= SEO_DESC_MAX, 'توضیح زیر عنوان کامل است.', desc > SEO_DESC_MAX ? 'توضیح بلند است؛ گوگل آخرش را نشان نمی‌دهد.' : 'چکیده‌ای در یک یا دو جمله کامل بنویس.'),
    check('lead', lead > 0 && lead <= 70, 'بند اول کوتاه است و حرف اصلی را می‌زند.', lead ? 'بند اول را کوتاه کن: جواب یا حرف اصلی همان اول بیاید.' : 'نوشته هنوز بند اول ندارد.'),
    check('points', s.points.filter((p) => p.trim()).length >= 2, '«در یک نگاه» پر است.', 'در «در یک نگاه» دو تا پنج جمله کامل بنویس؛ دستیارهای هوش مصنوعی همین‌ها را نقل می‌کنند.'),
    check('length', words >= 300, 'متن به اندازه کافی حرف دارد.', 'متن کوتاه است؛ زیر ۳۰۰ واژه سخت پیدا می‌شود.'),
    check('heads', heads >= 2 || words < 300, 'بخش‌های نوشته اسم دارند.', 'دست‌کم دو تیتر بگذار؛ تیتری که خودش یک سؤال باشد بهتر پیدا می‌شود.'),
    check('links', inside, 'به صفحه‌ای از سایت آبی پیوند دارد.', 'به یک آیتم منو یا یک نوشته دیگر آبی پیوند بده.'),
    check('sources', s.sources > 0 || s.blocks.some((b) => b.kind === 'qa'), 'منبع یا پرسش و پاسخ دارد.', 'اگر عدد یا ادعایی هست منبعش را بنویس، یا یک پرسش و پاسخ کوتاه اضافه کن.'),
    check('cover', s.hasCover, 'تصویر اصلی دارد.', 'تصویر اصلی بگذار؛ بدون آن در نتیجه‌ها و پیام‌رسان‌ها دیده نمی‌شود.'),
    check('byline', s.hasAuthor, 'نویسنده‌اش معلوم است.', 'نویسنده را انتخاب کن؛ گوگل به نوشته بی‌نام کمتر اعتماد می‌کند.'),
    check('tags', s.tags > 0, 'برچسب دارد.', 'یک تا سه برچسب بزن تا کنار نوشته‌های هم‌موضوع بنشیند.'),
    check('slug', s.slug.length <= SLUG_MAX, 'نشانی کوتاه است.', 'نشانی را کوتاه کن؛ سه تا پنج واژه بس است.'),
  ]
}
