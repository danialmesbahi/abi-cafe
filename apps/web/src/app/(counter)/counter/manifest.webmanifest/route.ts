/**
 * «پشت پیشخوان» installs as its own app, apart from the café's site: its own name, door icon,
 * night colours and scope (/counter/). Ready for its own subdomain later: the paths stay the same.
 */
import { color } from '@abi/tokens'

export const dynamic = 'force-static'

export function GET() {
  const manifest = {
    id: '/counter',
    name: 'پشت پیشخوان • کافه آبی',
    short_name: 'پیشخوان',
    description: 'فضای کارکنان کافه آبی: امروز، منو، قیمت‌ها، صداها و بقیه‌ی اتاق‌ها.',
    lang: 'fa',
    dir: 'rtl',
    start_url: '/counter',
    scope: '/counter/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: color.abi950,
    theme_color: color.abi950,
    icons: [
      { src: '/brand/app/counter-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/brand/app/counter-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/brand/app/counter-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/brand/app/counter-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'امروز پشت پیشخوان', short_name: 'امروز', url: '/counter/today' },
      { name: 'میز کار منو', short_name: 'منو', url: '/counter/menu' },
    ],
  }
  return new Response(JSON.stringify(manifest), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } })
}
