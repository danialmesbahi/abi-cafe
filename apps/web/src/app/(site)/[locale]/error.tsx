'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <div className="wrap empty" style={{ minHeight: '60vh', alignContent: 'center' }} role="alert">
      <p className="empty__title">چیزی درست کار نکرد.</p>
      <p>ممکن است اتصال لحظه‌ای قطع شده باشد. دوباره امتحان کن؛ اگر در کافه هستی، منوی چاپی هم روی میزهاست.</p>
      <div style={{ display: 'flex', gap: 'var(--s2)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button type="button" className="btn" onClick={reset}>
          دوباره
        </button>
        <Link href="/menu" className="btn btn--ghost">
          منو
        </Link>
      </div>
    </div>
  )
}
