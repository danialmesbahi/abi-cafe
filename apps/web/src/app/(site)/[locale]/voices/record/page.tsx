import type { Metadata } from 'next'
import Image from 'next/image'
import { og } from '@/lib/seo'
import { VoiceRecorder } from '@/modules/voices/components/VoiceRecorder'
import styles from './record.module.css'

export const metadata: Metadata = {
  title: 'صدایت را بگذار',
  description: 'یک پیام صوتی کوتاه برای کافه آبی ضبط کن: از تجربه‌ات، یک حس، یک خاطره یا یک پیشنهاد.',
  alternates: { canonical: '/voices/record' },
  openGraph: og('/voices/record'),
  // A recorder, not something to read: shareable, but kept out of search results.
  robots: { index: false, follow: true },
}

export default function RecordPage() {
  return (
    <div className={styles.page}>
      <header className={styles.booth}>
        <div className={styles.boothInner}>
          <div className={styles.phone}>
            <Image src="/brand/art/phone.webp" alt="" width={300} height={300} priority sizes="160px" />
          </div>
          <div>
            <p className={styles.kicker}>تلفن قرمز آبی</p>
            <h1 className={`display ${styles.title}`}>پیام بگذار</h1>
            <p className={styles.lede}>از تجربه‌ات در آبی، یک حس، یک خاطره، یا هر چیزی که دوست داری به ما بگویی. تا سه دقیقه.</p>
          </div>
        </div>
      </header>
      <div className={styles.card}>
        <VoiceRecorder />
      </div>
    </div>
  )
}
