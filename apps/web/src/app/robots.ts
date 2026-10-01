import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // A shared demo link (PUBLIC_DEMO=true) must not end up in search results.
  if (process.env.PUBLIC_DEMO === 'true') return { rules: [{ userAgent: '*', disallow: '/' }] }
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
