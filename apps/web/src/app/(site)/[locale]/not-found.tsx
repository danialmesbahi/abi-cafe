import type { Metadata } from 'next'
import { TrackNotFound } from '@/modules/analytics/ErrorWatch'
import { Button } from '@/ui/Button'

export const metadata: Metadata = { title: 'این صفحه پیدا نشد', robots: { index: false, follow: true } }

export default function NotFound() {
  return (
    <div className="wrap empty" style={{ minHeight: '60vh', alignContent: 'center' }}>
      <TrackNotFound />
      <p className="display tile-cut" style={{ fontSize: 'clamp(5rem, 30vw, 14rem)', lineHeight: 1, color: 'var(--ink)' }}>
        ۴۰۴
      </p>
      <p className="empty__title">این صفحه روی دیوار نیست.</p>
      <p>شاید جابه‌جا شده باشد. از اینجا ادامه بده:</p>
      <div style={{ display: 'flex', gap: 'var(--s2)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button href="/menu">
          منو
        </Button>
        <Button href="/" variant="ghost">
          صفحه اول
        </Button>
      </div>
    </div>
  )
}
