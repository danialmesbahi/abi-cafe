import type { Metadata, Viewport } from 'next'
import { fontVariables } from '@/app/fonts'
import styles from '@/modules/counter/components/counter.module.css'
import { NavProgress } from '@/ui/NavProgress'
import '@/styles/global.css'

export const metadata: Metadata = {
  title: { default: 'پشت پیشخوان', template: '%s | پشت پیشخوان' },
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/brand/favicon.svg', type: 'image/svg+xml' }], apple: '/brand/apple-touch-icon.png' },
  appleWebApp: { title: 'پشت پیشخوان', statusBarStyle: 'black-translucent' },
}

export const viewport: Viewport = {
  themeColor: '#0b1033',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

/** «پشت پیشخوان»: the staff space. Its own root layout: no public header, footer or tracking. */
export default function CounterLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="fa-IR" dir="rtl" className={fontVariables}>
      <body className={styles.body}>
        <NavProgress tone="night" />
        {children}
      </body>
    </html>
  )
}
