export const dynamic = 'force-dynamic'

/**
 * GET /api/public/door/ping → 204. The service worker asks both of the site's addresses whether
 * they answer before moving a guest from one to the other (lib/pwa.ts). Never cached anywhere: a
 * copy at a CDN edge would say "up" for a server it can no longer reach.
 */
const headers = { 'Cache-Control': 'no-store, max-age=0', 'Access-Control-Allow-Origin': '*' }
export const GET = () => new Response(null, { status: 204, headers })
export const HEAD = GET
