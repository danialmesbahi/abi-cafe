import type { Metadata } from 'next'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { og, shareCard } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { Tapes } from '@/modules/voices/components/Tapes'
import { getPublicVoices } from '@/modules/voices/queries'
import styles from './voices.module.css'

export const revalidate = 600

export const metadata: Metadata = {
  title: { absolute: 'صداهای کافه آبی بوشهر | پیام‌های صوتی مهمان‌ها' },
  description: 'صداهای کافه آبی: نوارهایی که مهمان‌ها پر کرده‌اند؛ خاطره، نامه، قصه و حس. گوش بده، در نوارها بگرد و نوار خودت را پر کن.',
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
      <Tapes voices={voices} />
      <JsonLd data={[ld, breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'صداها', path: '/voices' }])]} />
    </div>
  )
}
