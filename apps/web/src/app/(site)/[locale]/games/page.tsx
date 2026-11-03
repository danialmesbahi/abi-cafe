import type { Metadata } from 'next'
import { gamesUrl } from '@/modules/games/address'
import { GamesApp } from '@/modules/games/components/GamesApp'
import { currentPass } from '@/modules/games/passes'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'بازی‌های آبی',
  description: 'بازی با بقیه‌ی کسانی که الان در کافه آبی‌اند، با بلیتی که صندوق می‌دهد.',
  alternates: { canonical: '/games' },
  // a room inside the café, not a page to find in search
  robots: { index: false, follow: false },
}

export default async function GamesPage() {
  const pass = await currentPass()
  return <GamesApp pass={pass} url={await gamesUrl()} />
}
