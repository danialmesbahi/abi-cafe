import type { Metadata } from 'next'
import { VoiceRecorder } from '@/modules/voices/components/VoiceRecorder'
import styles from '../voices.module.css'

export const metadata: Metadata = {
  title: 'صدایت را بگذار',
  description: 'یک پیام صوتی کوتاه برای کافه آبی ضبط کن: از تجربه‌ات، یک حس، یک خاطره یا یک پیشنهاد.',
  alternates: { canonical: '/voices/record' },
}

export default function RecordPage() {
  return (
    <div className={`wrap ${styles.page}`} style={{ maxWidth: '44rem' }}>
      <header className={styles.head}>
        <p className="kicker">تلفن قرمز آبی</p>
        <h1 className={`display tile-cut ${styles.title}`} style={{ fontSize: 'clamp(2.8rem, 12vw, 6rem)' }}>
          پیام بگذار
        </h1>
        <p className={styles.lede}>
          گوشی را بردار و حرف بزن: از تجربه‌ات در آبی، یک حس، یک خاطره، یا چیزی که دوست داری به ما بگویی. تا سه دقیقه.
        </p>
      </header>
      <VoiceRecorder />
    </div>
  )
}
