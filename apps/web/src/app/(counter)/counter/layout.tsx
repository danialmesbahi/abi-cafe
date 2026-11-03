import { color } from '@abi/tokens'
import type { Metadata, Viewport } from 'next'
import { fontVariables } from '@/app/fonts'
import styles from '@/modules/counter/components/counter.module.css'
import { FrameGate } from '@/modules/counter/components/FrameGate'
import { Frame } from '@/modules/counter/components/Shell'
import { getStaff } from '@/modules/counter/session'
import '@/styles/global.css'
import { AppFeel } from '@/ui/AppFeel'
import { KeyMagnet } from '@/ui/KeyMagnet'
import { ServiceWorker } from '@/ui/ServiceWorker'
import { SheetSwipe } from '@/ui/SheetSwipe'
import { SiteMotion } from '@/ui/SiteMotion'
import { counterWorker, swUrl } from '@/lib/pwa'

export const metadata: Metadata = {
  title: { default: 'پشت پیشخوان', template: '%s | پشت پیشخوان' },
  robots: { index: false, follow: false },
  // its own installable app, apart from the café's site (app/(counter)/counter/manifest.webmanifest)
  manifest: '/counter/manifest.webmanifest',
  icons: { icon: [{ url: '/brand/favicon.svg', type: 'image/svg+xml' }], apple: '/brand/app/counter-apple-touch.png' },
  appleWebApp: { capable: true, title: 'پیشخوان', statusBarStyle: 'black-translucent' },
}

export const viewport: Viewport = {
  themeColor: color.abi950,
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

/**
 * «پشت پیشخوان»: the staff space. Its own root layout: no public header, footer or tracking.
 * The frame (side panel, top bar, «بخش‌ها») is drawn here once and stays while pages change.
 */
export default async function CounterLayout({ children }: { children: React.ReactNode }) {
  const staff = await getStaff()
  return (
    <html data-scroll-behavior="smooth" lang="fa-IR" dir="rtl" className={fontVariables}>
      <body className={styles.body}>
        <AppFeel />
        <SheetSwipe />
        <KeyMagnet />
        <SiteMotion every />
        <ServiceWorker url={swUrl('/counter/sw.js', counterWorker())} scope="/counter/" mode="ask" />
        {staff ? <Frame staff={staff}>{children}</Frame> : <FrameGate signedIn={false}>{children}</FrameGate>}
      </body>
    </html>
  )
}
