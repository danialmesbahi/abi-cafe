import { siteWorker, swHeaders } from '@/lib/pwa'

/** The site's service worker at /sw.js (scope /): see lib/pwa.ts. */
export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(siteWorker(), { headers: swHeaders })
}
