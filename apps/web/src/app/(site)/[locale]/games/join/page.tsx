import type { Metadata } from 'next'
import { GamesApp } from '@/modules/games/components/GamesApp'

export const metadata: Metadata = {
  title: 'بازی‌های آبی',
  robots: { index: false, follow: false },
}

/** Where a ticket's QR leads: the code is after `#`, read in the browser and claimed at once. */
export default function JoinPage() {
  return <GamesApp pass={null} join url={process.env.GAMES_PUBLIC_URL || null} />
}
