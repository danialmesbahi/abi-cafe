import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { nowInTehran } from '@/modules/counter/components/now'
import { SignIn } from '@/modules/counter/components/SignIn'
import { getStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'ورود' }
export const dynamic = 'force-dynamic'

/** Only places inside the staff space or the panel: never an outside address. */
const safeNext = (n?: string) => (n && /^\/(counter|admin)(\/|$|\?)/.test(n) && !n.startsWith('//') ? n : '/counter')

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next)
  if (await getStaff()) redirect(next)
  // a greeting for this hour in Bushehr, and the sky to go with it
  const now = nowInTehran()
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Tehran' }).format(new Date()))
  const hello = h >= 5 && h < 11 ? 'صبح بخیر' : h >= 11 && h < 16 ? 'ظهر بخیر' : h >= 16 && h < 20 ? 'عصر بخیر' : 'شب بخیر'
  return <SignIn greet={{ hello, date: now.date, part: now.part }} next={next} />
}
