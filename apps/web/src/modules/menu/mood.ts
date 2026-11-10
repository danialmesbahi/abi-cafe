/**
 * «حال‌وهوا»: how a guest says what they feel like, read only from the menu's own data
 * (hot/cold tags, caffeine, sweetness and strength; for the kitchen's meals, meat or not, from the
 * dish's own words): never invented. And the kitchen's meals:
 * which ones are being served at this minute in Bushehr. Plain module (no React, no zod):
 * shared by the menu client and its tests.
 */
import type { Meal } from './constants'
import type { MenuCategoryVM, MenuItemVM } from './queries'

export const MOODS = [
  { value: 'cold', label: 'خنک', words: ['سرد', 'خنک', 'یخ'] },
  { value: 'hot', label: 'داغ', words: ['داغ', 'گرم'] },
  { value: 'calm', label: 'بی‌کافئین', words: ['بی کافئین', 'بیکافئین', 'بدون کافئین', 'کافئین'] },
  { value: 'sweet', label: 'شیرین', words: ['شیرین', 'شکلات'] },
  { value: 'strong', label: 'قوی', words: ['قوی', 'تلخ', 'پررنگ'] },
  { value: 'veg', label: 'گیاهی', words: ['گیاهی', 'بی گوشت', 'وگان'] },
  { value: 'meat', label: 'با گوشت', words: ['گوشت', 'گوشتی'] },
] as const
export type Mood = (typeof MOODS)[number]['value']

export const moodLabel = (m: Mood) => MOODS.find((x) => x.value === m)!.label

export function fits(i: MenuItemVM, m: Mood): boolean {
  if (m === 'cold') return i.temp === 'cold'
  if (m === 'hot') return i.temp === 'hot'
  if (m === 'calm') return !hasCaffeine(i)
  if (m === 'sweet') return (i.sweetness ?? 0) >= 5
  // a meal's dish only: every drink is meatless, so «گیاهی» would be the whole bar
  if (m === 'veg') return Boolean(i.meal) && !hasMeat(i)
  if (m === 'meat') return Boolean(i.meal) && hasMeat(i)
  return (i.strength ?? 0) >= 6
}

/** What in the cup brings caffeine: coffee, tea and matcha (a little cocoa is not counted). */
const CAFFEINE: ReadonlySet<string> = new Set(['espresso', 'tea', 'green-tea', 'matcha'])

/** Caffeine in it: the «بدون کافئین» tag settles it (a decaf too); otherwise the cup's own layers
 *  say, and an item with no layers yet keeps the old reading (caffeine unless tagged). The coffee
 *  beans of «قدرت» show only for these; the strength itself still places the item on the flavour map. */
export function hasCaffeine(i: Pick<MenuItemVM, 'tags' | 'layers'>): boolean {
  if (i.tags.includes('caffeine-free')) return false
  if (i.layers.length === 0) return true
  return i.layers.some((l) => CAFFEINE.has(l.ingredient))
}

/** Meat in it, read from its name, its line and its ingredients (an egg is not meat); a «بی‌گوشت» or
 *  vegan tag from the manager settles it, since not every item carries the tag. */
const MEAT_WORDS = new Set(['مرغ', 'ژامبون', 'بیکن', 'سوسیس', 'کالباس', 'گوشت', 'استیک', 'ماهی', 'میگو', 'تن', 'بوقلمون', 'پپرونی', 'همبرگر'])
export function hasMeat(i: Pick<MenuItemVM, 'tags' | 'title' | 'description' | 'ingredients'>): boolean {
  if (i.tags.includes('vegetarian') || i.tags.includes('vegan')) return false
  const words = [i.title, i.description ?? '', ...i.ingredients].join(' ').replace(/تخم[\s\u200c]?مرغ|بی[\s\u200c]?گوشت/g, '')
  return words.split(/[\s\u200c،,.()]+/).some((w) => MEAT_WORDS.has(w))
}
export const fitsAll = (i: MenuItemVM, moods: readonly Mood[]) => moods.every((m) => fits(i, m))

/** A mood the guest typed into the search («سرد» → «خنک»). */
export function moodInWords(q: string): Mood | null {
  const t = q.replace(/‌/g, ' ').trim()
  if (t.length < 2) return null
  return MOODS.find((m) => m.words.some((w) => w.startsWith(t) || t.startsWith(w)))?.value ?? null
}

/* ---------------------------------------------------------------- meals */

export const MEAL_LABEL: Record<Exclude<Meal, 'always'>, string> = { breakfast: 'صبحانه', lunch: 'ناهار', dinner: 'شام' }
export const MEAL_ORDER: Exclude<Meal, 'always'>[] = ['breakfast', 'lunch', 'dinner']

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0)
}
/** Minutes since midnight, Tehran time. */
export function tehranMinutes(d = new Date()): number {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(d).split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0)
}
/** Between from and to (a span may run past midnight: 19:00 to 01:00). */
export function inHours(from: string, to: string, now: number): boolean {
  const a = minutes(from)
  const b = minutes(to)
  return a <= b ? now >= a && now < b : now >= a || now < b
}
/** «ساعت ۸» or «ساعت ۸:۳۰», in Persian digits. */
export function hourFa(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number)
  const fa = (n: number) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!)
  return m ? `${fa(h!)}:${fa(m).padStart(2, '۰')}` : fa(h!)
}

export interface MealNow {
  meal: Exclude<Meal, 'always'>
  label: string
  from: string
  to: string
  open: boolean
  /** a meal later today (not yet open) or tomorrow (already over) */
  tomorrow: boolean
  categories: MenuCategoryVM[]
}

/** The kitchen's meals that have categories, each with its hours and whether it is open now (none open while the clock is unknown). */
export function mealsNow(categories: MenuCategoryVM[], now: number | null): MealNow[] {
  return MEAL_ORDER.flatMap((meal) => {
    const cats = categories.filter((c) => c.meal === meal && c.items.length > 0)
    const timed = cats.find((c) => c.servedFrom && c.servedTo)
    if (!cats.length || !timed) return []
    const from = timed.servedFrom!
    const to = timed.servedTo!
    const open = now !== null && inHours(from, to, now)
    return [{ meal, label: MEAL_LABEL[meal], from, to, open, tomorrow: now !== null && !open && now >= minutes(from), categories: cats }]
  })
}
