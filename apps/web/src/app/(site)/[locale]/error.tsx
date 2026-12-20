'use client'

import { useEffect } from 'react'
import { Button } from '@/ui/Button'

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <div className="wrap empty" style={{ minHeight: '60vh', alignContent: 'center' }} role="alert">
      <p className="empty__title">چیزی درست کار نکرد.</p>
      <p>ممکن است اتصال لحظه‌ای قطع شده باشد. دوباره امتحان کن؛ اگر در کافه هستی، منوی چاپی هم روی میزهاست.</p>
      <div style={{ display: 'flex', gap: 'var(--s2)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button onClick={reset}>
          دوباره
        </Button>
        <Button href="/menu" variant="ghost">
          منو
        </Button>
      </div>
    </div>
  )
}
