import type { Metadata } from 'next'
import Link from 'next/link'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { og, shareCard } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { VoiceRoom } from '@/modules/voices/components/VoiceRoom'
import { getPublicVoices } from '@/modules/voices/queries'
import styles from './voices.module.css'

export const revalidate = 600

export const metadata: Metadata = {
  title: { absolute: 'صداهای کافه آبی بوشهر | پیام‌های صوتی مهمان‌ها' },
  description: 'پیام‌های صوتی آدم‌های کافه آبی: از حال‌شان، خاطره‌شان و آبی. گوش کن، و صدای خودت را بگذار.',
  alternates: { canonical: '/voices' },
  openGraph: og('/voices', { title: 'صداهای آبی', images: [shareCard('/voices', 'صداهای آبی')] }),
}

export default async function VoicesPage() {
  const voices = await getPublicVoices({ limit: 120 })

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'صداهای آبی',
    url: absolute('/voices'),
    isPartOf: { '@id': ORG_ID },
    hasPart: voices.slice(0, 30).map((v) => ({
      '@type': 'AudioObject',
      name: v.title || 'صدایی از آبی',
      contentUrl: absolute(v.url),
      encodingFormat: v.mimeType,
      duration: `PT${Math.round(v.durationMs / 1000)}S`,
      uploadDate: v.createdAt,
      inLanguage: 'fa',
    })),
  }

  return (
    <div className={styles.page}>
      <header className={`wrap ${styles.head}`}>
        <p className="kicker">پیام‌هایی که روی تلفن قرمز آبی گذاشته شد</p>
        <h1 className={`display tile-cut ${styles.title}`}>صداهای آبی</h1>
        <p className={styles.lede}>
          هر خط، یک صداست؛ شکلش همان بلندی و آهستگی حرف‌های کسی است که گفته. رنگش حالی است که خودش انتخاب کرده. روی خط بزن تا بشنوی.
        </p>
        <Link href="/voices/record" className="btn btn--clay">
          صدای خودت را بگذار
        </Link>
      </header>

      <div className={styles.room}>
        {voices.length > 0 ? (
          <VoiceRoom voices={voices} />
        ) : (
          <div className="wrap">
            <div className="empty">
              <svg viewBox="0 0 400 60" width="320" aria-hidden="true">
                <path d="M0 30 H400" stroke="var(--tile)" strokeWidth="2" />
              </svg>
              <p className="empty__title">هنوز خط‌ها ساکت‌اند.</p>
              <p>صداها بعد از شنیده شدن توسط کافه اینجا می‌آیند. شاید اولین صدا مال تو باشد.</p>
              <Link href="/voices/record" className="btn">
                ضبط اولین صدا
              </Link>
            </div>
          </div>
        )}
      </div>
      <JsonLd data={[ld, breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'صداها', path: '/voices' }])]} />
    </div>
  )
}
