import { MEALS } from './constants'
import type { MenuCategoryVM } from './queries'

/**
 * What people search for on a café menu («قهوه»، «چای کرک»، «صبحانه»), said only from what the menu
 * really has: coffee if a section or item is coffee, the drink the café tags as Bushehri, and
 * the meals that have a section with items. Nothing is named that is not on the menu today.
 */
export function menuHighlights(categories: MenuCategoryVM[]): string[] {
  const has = (word: string) => categories.some((c) => c.title.includes(word) || c.items.some((i) => i.title.includes(word)))
  const local = categories.flatMap((c) => c.items).find((i) => i.tags.includes('local'))
  const meals = MEALS.filter((m) => m.value !== 'always' && categories.some((c) => c.meal === m.value && c.items.length)).map((m) => m.label)
  return [has('قهوه') || has('اسپرسو') ? 'قهوه' : null, local?.title ?? (has('چای') ? 'چای' : null), ...meals].filter((x): x is string => Boolean(x)).slice(0, 4)
}
