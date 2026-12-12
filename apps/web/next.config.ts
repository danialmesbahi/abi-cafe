import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const isProd = process.env.NODE_ENV === 'production'
// Force HTTPS only when the site is actually served over HTTPS (not a local `next start` on a LAN IP).
const httpsSite = (process.env.NEXT_PUBLIC_SITE_URL ?? '').startsWith('https://')

/**
 * Content-Security-Policy.
 * Scripts: Next.js hydration uses inline bootstrap scripts; a nonce-based CSP
 * would force every page to render dynamically and defeat static generation of
 * the QR → menu path, so we allow 'self' + inline and lock everything else down.
 * Frames: only privacy-friendly video hosts used by the editorial embeds.
 */
/**
 * The game server («بازی‌های آبی», apps/games): on the real site behind the same address
 * ('self'), or on its own address named by GAMES_PUBLIC_URL; on a local run beside the page
 * on port 2567 (phones on the café Wi-Fi reach it by this PC's address).
 */
function gamesSources(): string {
  const out: string[] = []
  const url = process.env.GAMES_PUBLIC_URL
  if (url) {
    try {
      const u = new URL(url)
      const http = u.protocol === 'wss:' ? 'https:' : 'http:'
      // its twin on each other address of the site (games.abicafe.ir beside abicafe.ir)
      const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost').host
      const alts = (process.env.ALT_SITE_URLS ?? '').split(',').map((a) => a.trim()).filter(Boolean)
      const hosts = [u.host, ...alts.map((a) => u.host.replace(site, new URL(a).host))]
      for (const h of new Set(hosts)) out.push(`${u.protocol}//${h}`, `${http}//${h}`)
    } catch {}
  }
  if (!httpsSite) out.push('http://*:2567', 'ws://*:2567')
  return out.length ? ` ${out.join(' ')}` : ''
}

/** The site's other addresses (abicafe.com ⇄ abicafe.ir): the service worker asks them whether they answer (lib/pwa.ts). */
function doorSources(): string {
  const alts = (process.env.ALT_SITE_URLS ?? '').split(',').map((a) => a.trim()).filter(Boolean)
  if (!alts.length) return ''
  const out = new Set<string>()
  for (const a of [process.env.NEXT_PUBLIC_SITE_URL ?? '', ...alts]) {
    try {
      out.add(new URL(a).origin)
    } catch {}
  }
  return ` ${[...out].join(' ')}`
}

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://*.aparat.com https://*.aparatcdn.com",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  `connect-src 'self'${doorSources()}${gamesSources()}`,
  'frame-src https://www.youtube-nocookie.com https://www.aparat.com https://player.vimeo.com',
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  isProd && httpsSite ? 'upgrade-insecure-requests' : '',
]
  .filter(Boolean)
  .join('; ')

const permissions = (geolocation: '()' | '(self)') =>
  `microphone=(self), camera=(self), geolocation=${geolocation}, payment=(), usb=()`

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: permissions('()') },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(isProd && httpsSite ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }] : []),
]

const nextConfig: NextConfig = {
  output: 'standalone',
  // `npm run preview:main` builds the next version beside the live one (.next-a / .next-b).
  distDir: process.env.ABI_DIST_DIR || '.next',
  outputFileTracingRoot: path.resolve(dirname, '../..'),
  poweredByHeader: false,
  // Next dev otherwise prints Server Action arguments, including one-shot attendance coordinates.
  logging: { serverFunctions: false },
  // Let phones on the same Wi-Fi open the dev server (http://<this-PC's-IP>:3000). Without this,
  // Next.js blocks its dev resources for that origin and the page never becomes interactive.
  // Tailscale too: its 100.x addresses, and the https://<pc>.<tailnet>.ts.net name that
  // `tailscale serve` puts in front of the dev server (the mic needs HTTPS on a phone).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', ...Array.from({ length: 16 }, (_, i) => `172.${16 + i}.*.*`), '100.*.*.*', '*.local', '**.ts.net'],
  reactStrictMode: true,
  // Rooms in «پشت پیشخوان» send pictures (already shrunk on the phone) through server actions.
  // inlineCss: the styles come inside the page itself, not as separate files the page then asks
  // for. Most guests open the site once from a QR code, often on slow mobile data, and every round
  // trip there costs about half a second before anything is drawn.
  experimental: { serverActions: { bodySizeLimit: '14mb' }, cssChunking: { type: 'graph', requestCost: 20000 }, inlineCss: true },
  transpilePackages: ['@abi/tokens', '@abi/contracts'],
  images: {
    // WebP only: AVIF takes seconds per image to encode on the small server, so the first
    // visitor after a deploy waited for every picture. One format also lets the CDN cache
    // each image URL without varying on Accept.
    formats: ['image/webp'],
    // Next's own optimiser, asked for at /_next/image.webp (it answers any path that starts
    // with /_next/image). ArvanCloud's plan caches only addresses that end in a file extension:
    // at /_next/image every resized picture crossed to the server on each view (4–13 s on the
    // menu); with the extension the edge keeps it, query string included in its key.
    path: '/_next/image.webp',
    minimumCacheTTL: 7 * 24 * 60 * 60,
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 2000],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/brand/**' }, { pathname: '/api/public/instagram/post/**' }],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Within the counter, client navigation retains the first document's permission policy.
      { source: '/counter/:path*', headers: [{ key: 'Permissions-Policy', value: permissions('(self)') }] },
      {
        source: '/brand/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Crawlers' files: Next marks them must-revalidate, so every fetch crossed to the origin
      // (1.5s from abroad; PageSpeed flagged robots.txt). An hour at the edge is fresh enough.
      ...['/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt'].map((source) => ({
        source,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=300, s-maxage=3600' }],
      })),
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    // Monorepo root, so workspace packages resolve.
    root: path.resolve(dirname, '../..'),
  },
}

const withCms = withPayload(nextConfig, { devBundleServerPackages: false })

// Payload asks every page for the colour-scheme hint (for its admin's theme, which is closed
// here) and marks it critical, so Chrome fetched each first visit twice. Drop those headers.
const payloadHint = (h: { key: string; value: string }) => {
  const k = h.key.toLowerCase()
  return k === 'accept-ch' || k === 'critical-ch' || (k === 'vary' && h.value === 'Sec-CH-Prefers-Color-Scheme')
}

export default {
  ...withCms,
  async headers() {
    const all = (await withCms.headers?.()) ?? []
    return all
      .map((r) => ({ ...r, headers: r.headers.filter((h) => !payloadHint(h)) }))
      .filter((r) => r.headers.length)
  },
} satisfies NextConfig
