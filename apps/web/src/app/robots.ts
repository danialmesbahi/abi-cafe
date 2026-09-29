import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // QR aliases duplicate /menu and surveys; the admin and APIs are not content.
        disallow: ['/admin', '/api/', '/m$', '/m/', '/s/', '/voices/record'],
      },
    ],
    sitemap: absolute('/sitemap.xml'),
    host: absolute('/'),
  }
}
