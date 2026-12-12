import type { MetadataRoute } from 'next'
import { offSections } from '@/modules/engine/server'
import type { SectionId } from '@/modules/engine/sections'

/**
 * «کافه آبی» as an installable app (the site's own; the staff space has its own manifest at
 * /counter/manifest.webmanifest). Its service worker is /sw.js (lib/pwa.ts).
 */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  // sections switched off in «موتورخانه» lose their home-screen shortcut
  const off = await offSections()
  return {
    id: '/',
    name: 'کافه آبی',
    short_name: 'آبی اسپیس کافه', // the name under the icon on the home screen
    description: 'کافه هنری در بوشهر: منو، مجله، صداها.',
    lang: 'fa',
    dir: 'rtl',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f8fafc', // --paper, the pages' own background
    theme_color: '#1f2466',
    categories: ['food', 'lifestyle'],
    icons: [
      // «شب بندر», drawn by scripts/app-icon.cjs
      { src: '/brand/app/abi-icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/brand/app/abi-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/brand/app/abi-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/brand/app/abi-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/brand/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    shortcuts: [
      { name: 'منوی امروز', short_name: 'منو', url: '/menu', section: 'menu' },
      { name: 'صدا بگذار، صدا بشنو', short_name: 'صداها', url: '/voices', section: 'voices' },
      { name: 'مجله‌ی آبی', short_name: 'مجله', url: '/journal', section: 'journal' },
    ]
      .filter((s) => !off.includes(s.section as SectionId))
      .map(({ section: _, ...s }) => s),
  }
}
