import { counterWorker, swHeaders } from '@/lib/pwa'

/** «پشت پیشخوان»'s own service worker at /counter/sw.js (scope /counter/): see lib/pwa.ts. */
export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(counterWorker(), { headers: swHeaders })
}
