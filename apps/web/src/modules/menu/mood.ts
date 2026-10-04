/**
 * «حال‌وهوا»: how a guest says what they feel like, read only from the menu's own data
 * (hot/cold tags, caffeine, sweetness and strength): never invented. And the kitchen's meals:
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
] as const
export type Mood = (typeof MOODS)[number]['value']

export const moodLabel = (m: Mood) => MOODS.find((x) => x.value === m)!.label

export function fits(i: MenuItemVM, m: Mood): boolean {
  if (m === 'cold') return i.temp === 'cold'
  if (m === 'hot') return i.temp === 'hot'
  if (m === 'calm') return i.tags.includes('caffeine-free')
  if (m === 'sweet') return (i.sweetness ?? 0) >= 5
  return (i.strength ?? 0) >= 6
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
