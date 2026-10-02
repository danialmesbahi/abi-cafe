import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { DoorLogin } from '@/modules/counter/components/DoorLogin'
import { getStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'در آبی' }
export const dynamic = 'force-dynamic'

const ART = '/brand/counter/door.webp'

/** Only places inside the staff space or the panel: never an outside address. */
const safeNext = (n?: string) => (n && /^\/(counter|admin)(\/|$|\?)/.test(n) && !n.startsWith('//') ? n : '/counter')

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next)
  if (await getStaff()) redirect(next)
  const hasArt = fs.existsSync(path.join(process.cwd(), 'public', ART))
  return <DoorLogin art={hasArt ? ART : null} next={next} />
}
