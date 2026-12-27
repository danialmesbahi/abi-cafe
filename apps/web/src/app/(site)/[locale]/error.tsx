'use client'

import { useEffect } from 'react'
import { Button } from '@/ui/Button'
import { Empty } from '@/ui/Empty'

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <Empty
      className="wrap"
      style={{ minHeight: '60vh', alignContent: 'center' }}
      role="alert"
      title="چیزی درست کار نکرد."
      actions={
        <>
          <Button onClick={reset}>
            دوباره
          </Button>
          <Button href="/menu" variant="ghost">
            منو
          </Button>
        </>
      }
    >
      ممکن است اتصال لحظه‌ای قطع شده باشد. دوباره امتحان کن؛ اگر در کافه هستی، منوی چاپی هم روی میزهاست.
    </Empty>
  )
}
