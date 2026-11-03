import 'server-only'
import { cache } from 'react'
import { formatPrice, toFaDigits } from '@/lib/persian'
import { MEALS } from './constants'
import { getMenu, type MenuCategoryVM, type MenuItemVM } from './queries'

const MEAL_LABEL = Object.fromEntries(MEALS.map((m) => [m.value, m.label])) as Record<(typeof MEALS)[number]['value'], string>

/** One read of the menu per request: the page, its metadata and its static params share it. */
export const menuOnce = cache((locale: string) => getMenu(locale))

/** An item's own address: /menu/<slug>, the page search engines index (the sheet's ?item= stays). */
export const itemPath = (slug: string) => `/menu/${encodeURIComponent(slug)}`

export async function findItem(locale: string, slug: string) {
  const { categories, settings } = await menuOnce(locale)
  for (const category of categories) {
    const item = category.items.find((i) => i.slug === slug)
    if (item) return { item, category, settings }
  }
  return null
}

/** «۱۸۰٬۰۰۰ تومان», or «از ۱۸۰٬۰۰۰ تومان» when its sizes cost differently; none when prices are hidden. */
export function priceLine(item: MenuItemVM, showPrices: boolean): string | null {
  if (!showPrices) return null
  const prices = [item.price, ...item.variants.map((v) => v.price)].filter((p): p is number => typeof p === 'number' && p > 0)
  if (!prices.length) return null
  const low = Math.min(...prices)
  return `${prices.some((p) => p !== low) ? 'از ' : ''}${formatPrice(low)} تومان`
}

/** «صبحانه، از ۸ تا ۱۳»: when a meal's item is served; none for the café's all-day menu. */
export function servedLine(category: MenuCategoryVM): string | null {
  if (category.meal === 'always') return null
  const hour = (h: string) => toFaDigits(h.replace(/^0/, '').replace(/:00$/, ''))
  return category.servedFrom && category.servedTo ? `${MEAL_LABEL[category.meal]}، از ${hour(category.servedFrom)} تا ${hour(category.servedTo)}` : MEAL_LABEL[category.meal]
}
