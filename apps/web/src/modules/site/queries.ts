import 'server-only'
import { cache } from 'react'
import { getPayloadClient } from '@/lib/payload'
import { formatPrice } from '@/lib/persian'

export const getSiteSettings = cache(async (locale = 'fa') => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 0, locale: locale as 'fa' })
})

export const getHomePage = cache(async (locale = 'fa') => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'home-page', depth: 2, locale: locale as 'fa' })
})

/**
 * The café's price range for search engines («۵۰٬۰۰۰ تا ۱۴۰٬۰۰۰ تومان»), read from the menu's
 * own prices so it is never a guess. Nothing when prices are hidden or none are set.
 */
export const getPriceRange = cache(async (locale = 'fa') => {
  const payload = await getPayloadClient()
  const site = await getSiteSettings(locale)
  if (site.showPrices === false) return undefined
  const where = { and: [{ status: { not_equals: 'hidden' } }, { price: { greater_than: 0 } }] } as const
  const pick = (sort: string) =>
    payload.find({ collection: 'menu-items', where: where as never, sort, limit: 1, depth: 0, select: { price: true } }).then((r) => r.docs[0]?.price)
  const [low, high] = await Promise.all([pick('price'), pick('-price')])
  if (!low || !high) return undefined
  const fmt = (n: number) => formatPrice(n)!
  return low === high ? `${fmt(low)} تومان` : `${fmt(low)} تا ${fmt(high)} تومان`
})
