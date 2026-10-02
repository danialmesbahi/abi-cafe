import type { Metadata } from 'next'
import QRCode from 'qrcode'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { Notebook } from '@/modules/counter/rooms/surveys/Notebook'
import { getNotebook } from '@/modules/counter/rooms/surveys/data'
import { requireStaff } from '@/modules/counter/session'

export const metadata: Metadata = { title: 'نظرسنجی‌ها' }
export const dynamic = 'force-dynamic'

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

export default async function SurveysRoom() {
  const staff = await requireStaff('surveys')
  const surveys = await getNotebook(staff)
  // QR codes for the tables: navy on white, high error correction (scans in dim café light)
  const qr = Object.fromEntries(
    await Promise.all(surveys.map(async (s) => [s.id, await QRCode.toString(`${SITE}/s/${s.slug}`, { type: 'svg', errorCorrectionLevel: 'H', margin: 2, color: { dark: '#1b2563', light: '#ffffff' } })] as const)),
  )
  const open = surveys.filter((s) => s.status === 'open').length
  return (
    <Shell staff={staff} here="today">
      <RoomHead keyName="surveys" title="نظرسنجی‌ها" line={open ? `${open.toLocaleString('fa-IR')} نظرسنجی باز است. هر صفحه‌ی دفتر، حرف مهمان‌ها را با دست کشیده.` : 'دفتر نظرهای آبی: بپرس، باز کن، و بخوان مهمان‌ها چه گفته‌اند.'} />
      <Notebook surveys={surveys} qr={qr} site={SITE} />
    </Shell>
  )
}
