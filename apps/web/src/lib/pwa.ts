import 'server-only'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { ALT_URLS, SITE_URL } from './site'

/**
 * The two installable apps of Abi, each with its own service worker:
 *  - the site («کافه آبی», scope `/`): pages come from the network first (always the newest),
 *    and the last copy of each page you saw (the menu first) is there when the network isn't;
 *    when this address of the site fails, it opens the same page on the other one (abicafe.ir
 *    with a VPN turned on, abicafe.com with the international link cut);
 *  - the staff space («پشت پیشخوان», scope `/counter/`): never stores a page or a reading
 *    (everything live, private), only the build's own files; offline it says so.
 * The worker's text carries the build id, so every release is a new worker: the browser installs
 * it at once (skipWaiting) and the page decides when to reload (ui/ServiceWorker.tsx).
 */

let build: string | null = null
export function buildId(): string {
  if (build) return build
  for (const dir of [process.cwd(), path.join(process.cwd(), 'apps/web')]) {
    try {
      build = readFileSync(path.join(dir, '.next/BUILD_ID'), 'utf8').trim()
      return build
    } catch {}
  }
  build = 'dev'
  return build
}

export const swHeaders = {
  'Content-Type': 'application/javascript; charset=utf-8',
  'Cache-Control': 'no-cache, no-store, must-revalidate',
}

/** The page shown when there is no network and nothing stored: the café's own night blue. */
const offlinePage = (title: string, line: string) => `<!doctype html>
<html lang="fa-IR" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0b1033"><title>${title}</title>
<style>
html,body{height:100%;margin:0}
body{display:grid;place-items:center;background:radial-gradient(ellipse 70% 50% at 50% 30%,rgb(111 165 212/.22),transparent 70%),#0b1033;color:#f4e5bf;font-family:Vazirmatn,Tahoma,system-ui,sans-serif;text-align:center;-webkit-user-select:none;user-select:none}
main{display:grid;gap:14px;justify-items:center;padding:24px}
img{width:88px;height:88px}
h1{margin:6px 0 0;font-size:1.5rem}
p{margin:0;max-width:22rem;line-height:1.9;color:rgb(244 229 191/.8)}
button{margin-top:10px;min-height:48px;padding:0 1.4rem;border:0;border-radius:999px;background:#f4e5bf;color:#0b1033;font:inherit;font-weight:800;box-shadow:0 4px 0 #b9a678;cursor:pointer}
button:active{transform:translateY(4px);box-shadow:none}
</style></head>
<body><main><img src="/brand/favicon.svg" alt=""><h1>${title}</h1><p>${line}</p><button onclick="location.reload()">دوباره امتحان کن</button></main></body></html>`

const helpers = `
const offline = (html) => new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
async function cacheFirst(req, name) {
  const hit = await caches.match(req)
  if (hit) return hit
  const res = await fetch(req)
  if (res.ok) (await caches.open(name)).put(req, res.clone())
  return res
}
`

/** The site's worker: network first for pages (with a short wait), the build's files kept, pictures refreshed in the background. */
export function siteWorker(): string {
  const page = offlinePage('اینترنت در دسترس نیست', 'آبی هنوز اینجاست؛ همین که اتصال برگردد، صفحه را دوباره باز می‌کنیم. منویی که قبلاً دیده‌ای بدون اینترنت هم باز می‌شود.')
  return `/* Cafe Abi: the site's service worker (app/sw.js/route.ts, lib/pwa.ts). Build ${buildId()}. */
const BUILD = ${JSON.stringify(buildId())}
const PAGES = 'abi-pages-' + BUILD
const STATIC = 'abi-static-' + BUILD
const MEDIA = 'abi-media'
const WARM = ['/', '/menu', '/brand/favicon.svg']
const OFFLINE = ${JSON.stringify(page)}
// The site's addresses: the canonical one first (abicafe.com, through the Germany bridge), then
// abicafe.ir (straight to the Iran server). See docs/demo-server-fa.md → «پل آلمان».
const DOORS = ${JSON.stringify([SITE_URL, ...ALT_URLS])}
${helpers}
const late = (ms) => new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))
const failed = (req, res) => req.mode === 'navigate' && res.status >= 502 && res.status <= 504
/** The same page on the site's other address, if that one answers. abi_door keeps the bridge from sending an Iranian visitor back. */
async function otherDoor(url) {
  const other = DOORS.find((d) => d !== location.origin)
  if (!other || !DOORS.includes(location.origin)) return null
  try { await Promise.race([fetch(other + '/brand/favicon.svg', { mode: 'no-cors', cache: 'no-store' }), late(4000)]) } catch { return null }
  const to = new URL(url.pathname + url.search, other)
  if (other === DOORS[0]) to.searchParams.set('abi_door', '1')
  const href = JSON.stringify(to.href)
  return new Response('<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><script>location.replace(' + href + ')</script>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}
self.addEventListener('install', (e) => {
  self.skipWaiting()
  e.waitUntil(caches.open(PAGES).then((c) => Promise.all(WARM.map((u) => fetch(u).then((r) => r.ok && c.put(u, r)).catch(() => {})))))
})
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keep = [PAGES, STATIC, MEDIA]
    for (const k of await caches.keys()) if (k.startsWith('abi-') && !k.startsWith('abi-counter-') && !keep.includes(k)) await caches.delete(k)
    await self.clients.claim()
  })())
})
async function trim(name, max) {
  const c = await caches.open(name)
  const keys = await c.keys()
  for (const k of keys.slice(0, Math.max(0, keys.length - max))) await c.delete(k)
}
async function fresh(req, e) {
  const cache = await caches.open(PAGES)
  const url = new URL(req.url)
  const net = fetch(req)
  try {
    const res = await Promise.race([net, late(4000)])
    if (res.ok && res.type === 'basic') e.waitUntil(cache.put(req, res.clone()))
    return failed(req, res) ? (await otherDoor(url)) || res : res
  } catch {}
  const hit = (await cache.match(req)) || (req.mode === 'navigate' ? await cache.match(url.pathname) : null)
  if (hit) return hit
  // a slow network still answers if it finally does; one that doesn't, the other address may
  try {
    const res = await Promise.race([net, late(8000)])
    return failed(req, res) ? (await otherDoor(url)) || res : res
  } catch {}
  if (req.mode !== 'navigate') return Response.error()
  return (await otherDoor(url)) || offline(OFFLINE)
}
async function revalidate(req, e) {
  const cache = await caches.open(MEDIA)
  const hit = await cache.match(req)
  const net = fetch(req).then((res) => {
    if (res.ok) e.waitUntil(cache.put(req, res.clone()).then(() => trim(MEDIA, 240)))
    return res
  }).catch(() => hit)
  return hit || net
}
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  // the staff space, the CMS and the APIs (sound, uploads, forms) are never handled here
  if (url.origin !== location.origin || /^\\/(api|admin|counter|games)(\\/|$)/.test(url.pathname)) return
  if (url.pathname.startsWith('/_next/static/')) return e.respondWith(cacheFirst(req, STATIC))
  if (url.pathname.startsWith('/brand/') || url.pathname.startsWith('/_next/image')) return e.respondWith(revalidate(req, e))
  if (req.mode === 'navigate' || req.headers.get('RSC') === '1') return e.respondWith(fresh(req, e))
})
`
}

/** The staff space's worker: nothing private is ever stored; only the build's own files. */
export function counterWorker(): string {
  const page = offlinePage('پیشخوان به اینترنت وصل نیست', 'اتاق‌های پیشخوان همیشه زنده از سرور می‌آیند، برای همین بدون اینترنت باز نمی‌شوند. اتصال که برگردد، از همان‌جا ادامه بده.')
  return `/* Cafe Abi: «پشت پیشخوان», the staff space's service worker (app/(counter)/counter/sw.js/route.ts, lib/pwa.ts). Build ${buildId()}. */
const BUILD = ${JSON.stringify(buildId())}
const STATIC = 'abi-counter-static-' + BUILD
const OFFLINE = ${JSON.stringify(page)}
${helpers}
self.addEventListener('install', (e) => {
  self.skipWaiting()
  e.waitUntil(caches.open(STATIC).then((c) => c.add('/brand/favicon.svg')).catch(() => {}))
})
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('abi-counter-') && k !== STATIC) await caches.delete(k)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== location.origin) return
  if (url.pathname.startsWith('/_next/static/') || url.pathname === '/brand/favicon.svg') return e.respondWith(cacheFirst(req, STATIC))
  // rooms are always live: no copy is kept; without a network, a page that says so
  if (req.mode === 'navigate') return e.respondWith(fetch(req).catch(() => offline(OFFLINE)))
})
`
}
