import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MyCard } from '@/modules/members/components/MyCard'
import { memberCard } from '@/modules/members/card'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'کارت آبی',
  description: 'کارت مهمان‌های کافه آبی: با یک شماره و یک اسم.',
  alternates: { canonical: '/me' },
  // a guest's own page, not one to find in search
  robots: { index: false, follow: false },
}

export default async function MePage() {
  if (!membersEnabled()) notFound()
  const me = await currentMember()
  const card = me?.view.name ? await memberCard(me.id) : null
  return <MyCard initial={me?.view ?? null} card={card} />
}
