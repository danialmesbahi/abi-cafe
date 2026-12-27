import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { fontVariables } from '@/app/fonts'
import { isLocale, localeMeta, locales } from '@/i18n/config'
import { cafeJsonLd, JsonLd, websiteJsonLd } from '@/lib/jsonld'
import { OG_IMAGE } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { AnalyticsTracker } from '@/modules/analytics/AnalyticsTracker'
import { WebVitals } from '@/modules/analytics/WebVitals'
import { MiniPlayer } from '@/modules/music/components/MiniPlayer'
import { FooterGate } from '@/modules/site/components/FooterGate'
import { SiteFooter } from '@/modules/site/components/SiteFooter'
import { SiteHeader } from '@/modules/site/components/SiteHeader'
import { ErrorWatch } from '@/modules/analytics/ErrorWatch'
import { guestMode, offSections } from '@/modules/engine/server'
import { SignInGate } from '@/modules/members/components/SignInGate'
import { membersEnabled } from '@/modules/members/sms'
import { getPriceRange, getSiteSettings } from '@/modules/site/queries'
import { AppFeel } from '@/ui/AppFeel'
import { BackToTop } from '@/ui/BackToTop'
import { KeyMagnet } from '@/ui/KeyMagnet'
import { LiveRefresh } from '@/ui/LiveRefresh'
import { ServiceWorker } from '@/ui/ServiceWorker'
import { SheetSwipe } from '@/ui/Sheet'
import { SiteMotion } from '@/ui/SiteMotion'
import { siteWorker, swUrl } from '@/lib/pwa'
import { MODE_BAR, MODE_SCRIPT } from '@/lib/theme'
import { ThemeMode } from '@/ui/ThemeMode'
import '@/styles/global.css'

// Note: no `dynamicParams = false` here: it would cascade to child segments and 404 any
// article or survey published after the build. Unknown locales are rejected below instead.
export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export const viewport: Viewport = {
  // the pages' own ground, so a phone's bars and the page are one colour, as on a desktop
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: MODE_BAR.light },
    { media: '(prefers-color-scheme: dark)', color: MODE_BAR.dark },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const site = await getSiteSettings(locale)
  const name = site.name || 'کافه آبی'
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${name} | کافه هنری در بوشهر`, template: `%s | ${name}` },
    description: site.description || undefined,
    applicationName: name,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: name,
      locale: isLocale(locale) ? localeMeta[locale].ogLocale : 'fa_IR',
      images: [{ ...OG_IMAGE, alt: name }],
    },
    twitter: { card: 'summary_large_image' },
    icons: { icon: [{ url: '/brand/favicon.svg', type: 'image/svg+xml' }], apple: '/brand/app/abi-apple-touch.png' },
    formatDetection: { telephone: false },
    // installed from the home screen it opens as its own app (manifest.ts, /sw.js)
    appleWebApp: { capable: true, title: 'آبی اسپیس کافه', statusBarStyle: 'default' },
    // Ownership proof for Google Search Console and Bing Webmaster Tools (set at build time).
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
    },
  }
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const meta = localeMeta[locale]
  const [site, priceRange, off] = await Promise.all([getSiteSettings(locale), getPriceRange(locale).catch(() => undefined), offSections()])
  // the cards have a second switch, on the server: while it is off the header has no way in to them
  const cards = membersEnabled()
  const hidden: string[] = cards ? off : [...off, 'members']

  return (
    <html data-scroll-behavior="smooth" lang={meta.bcp47} dir={meta.dir} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          پرش به محتوای اصلی
        </a>
        <SiteHeader hidden={hidden} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        {/* only the home page and the pages a guest reads end under the footer (footerPages.ts) */}
        <FooterGate>
          <SiteFooter site={site} hidden={hidden} />
        </FooterGate>
        <MiniPlayer />
        <SignInGate on={cards && (await guestMode('members')) === 'on'} />
        <AnalyticsTracker />
        <WebVitals />
        <ErrorWatch />
        <AppFeel />
        <SheetSwipe />
        <SiteMotion />
        <ServiceWorker url={swUrl('/sw.js', siteWorker())} scope="/" mode="auto" />
        <LiveRefresh rendered={Date.now()} />
        <KeyMagnet />
        <BackToTop />
        <ThemeMode />
        <JsonLd data={[cafeJsonLd(site, { priceRange }), websiteJsonLd(site)]} />
      </body>
    </html>
  )
}
