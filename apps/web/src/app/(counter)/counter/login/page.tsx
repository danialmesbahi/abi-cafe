import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { DoorLogin } from '@/modules/counter/components/DoorLogin'
import { getStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'در آبی' }
export const dynamic = 'force-dynamic'

const ART = '/brand/counter/door.webp'

export default async function LoginPage() {
  if (await getStaff()) redirect('/counter')
  const hasArt = fs.existsSync(path.join(process.cwd(), 'public', ART))
  return <DoorLogin art={hasArt ? ART : null} />
}
