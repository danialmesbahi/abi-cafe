import type { Metadata } from 'next'
import { TrackNotFound } from '@/modules/analytics/ErrorWatch'
import { Button } from '@/ui/Button'
import { Empty } from '@/ui/Empty'

export const metadata: Metadata = { title: 'این صفحه پیدا نشد', robots: { index: false, follow: true } }

export default function NotFound() {
  return (
    <Empty
      className="wrap"
      style={{ minHeight: '60vh', alignContent: 'center' }}
      art={
        <span className="display tile-cut" style={{ fontSize: 'clamp(5rem, 30vw, 14rem)', lineHeight: 1, color: 'var(--ink)' }}>
          ۴۰۴
        </span>
      }
      title="این صفحه روی دیوار نیست."
      actions={
        <>
          <Button href="/menu">
            منو
          </Button>
          <Button href="/" variant="ghost">
            صفحه اول
          </Button>
        </>
      }
    >
      <TrackNotFound />
      <p>شاید جابه‌جا شده باشد. از اینجا ادامه بده:</p>
    </Empty>
  )
}
