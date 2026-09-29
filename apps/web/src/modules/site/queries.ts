import 'server-only'
import { cache } from 'react'
import { getPayloadClient } from '@/lib/payload'

export const getSiteSettings = cache(async (locale = 'fa') => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 0, locale: locale as 'fa' })
})

export const getHomePage = cache(async (locale = 'fa') => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'home-page', depth: 2, locale: locale as 'fa' })
})
