import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'کافه آبی',
    short_name: 'آبی',
    description: 'کافهٔ هنری در بوشهر: منو، مجله، صداها.',
    lang: 'fa',
    dir: 'rtl',
    start_url: '/menu',
    display: 'standalone',
    background_color: '#f6efe4',
    theme_color: '#1f2466',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}
