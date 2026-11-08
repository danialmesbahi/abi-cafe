import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import QRCode from 'qrcode'
import { ProfileLab } from '@/modules/members/lab/Options'
import { OPTIONS, type Option } from '@/modules/members/lab/sample'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'آزمایشگاه پروفایل', robots: { index: false, follow: false } }

/** The four layouts of «کارت من», on sample data, for choosing between them. Never in production. */
export default async function ProfileLabPage({ params, searchParams }: { params: Promise<{ option: string }>; searchParams: Promise<{ tab?: string; pick?: string; open?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { option } = await params
  if (!OPTIONS.includes(option as Option)) notFound()
  const q = await searchParams
  const qr = await QRCode.toString('840729', { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1b2563', light: '#0000' } })
  return <ProfileLab option={option as Option} qr={qr} tab={Number(q.tab ?? 0)} pick={q.pick} open={q.open} />
}
