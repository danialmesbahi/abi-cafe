import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MyCard } from '@/modules/members/components/MyCard'
import { loadRules, memberCard } from '@/modules/members/card'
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

const TAB_IDS = ['card', 'points', 'activity', 'settings'] as const

export default async function MePage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  if (!membersEnabled()) notFound()
  const me = await currentMember()
  const { tab } = await searchParams
  const card = me?.view.name ? await memberCard(me.id) : null
  const rate = card?.rules.tomansPerPoint ?? (await loadRules()).tomansPerPoint
  return <MyCard initial={me?.view ?? null} card={card} startTab={TAB_IDS.find((t) => t === tab) ?? null} rate={rate} />
}
