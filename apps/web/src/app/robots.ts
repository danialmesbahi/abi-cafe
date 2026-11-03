import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // A shared demo link (PUBLIC_DEMO=true) must not end up in search results.
  if (process.env.PUBLIC_DEMO === 'true') return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [
      {
        userAgent: '*',
        // Uploaded pictures (menu drawings, article covers, share cards) live under /api/media/file;
        // they must stay crawlable or Google drops them from image search and article results.
        allow: ['/', '/api/media/file/'],
        // QR aliases duplicate /menu and surveys; the admin and other APIs are not content.
        // Pages that only make sense to a guest (the recorder) say noindex themselves instead.
        disallow: ['/admin', '/api/', '/m$', '/m/', '/s/'],
      },
    ],
    sitemap: absolute('/sitemap.xml'),
  }
}
