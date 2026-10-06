import type { Metadata } from 'next'
import { og } from '@/lib/seo'
import { RecordFlow } from '@/modules/voices/components/RecordFlow'
import styles from './record.module.css'

export const metadata: Metadata = {
  title: 'صدایت را بگذار',
  description: 'نوار خودت را برای کافه آبی پر کن: از یک خاطره، یک حس یا یک قصه بگو، حالت را با رنگ نوار نشان بده و برچسبش را بنویس.',
  alternates: { canonical: '/voices/record' },
  openGraph: og('/voices/record'),
  // A recorder, not something to read: shareable, but kept out of search results.
  robots: { index: false, follow: true },
}

export default function RecordPage() {
  return (
    <div className={styles.page}>
      <RecordFlow />
    </div>
  )
}
