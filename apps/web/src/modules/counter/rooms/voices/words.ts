import { MOOD_TAPE } from '@/modules/voices/constants'
import type { BoothVoice, VoiceStatus } from './data'

/** The four decisions, in the order of the deck's keys: the wall first (at the right, where a tape is thrown to put it there), rejecting last (at the left). */
export const KEYS: { status: VoiceStatus; label: string; needsConsent?: boolean; said: string }[] = [
  { status: 'approved', label: 'روی دیوار', needsConsent: true, said: 'روی دیوار صداها رفت.' },
  { status: 'featured', label: 'برگزیده', needsConsent: true, said: 'برگزیده شد و اول دیوار نشست.' },
  { status: 'hidden', label: 'فقط ما', said: 'از سایت برداشته شد و پیش خودمان ماند.' },
  { status: 'rejected', label: 'رد', said: 'رد شد و از سایت برداشته شد.' },
]
export const STATUS_WORD: Record<VoiceStatus, string> = { pending: 'منتظر', approved: 'روی دیوار', featured: 'برگزیده', hidden: 'فقط ما', rejected: 'رد شده' }
export const SOURCE_WORD: Record<string, string> = { web: 'ضبط روی سایت', upload: 'فایل فرستاده', survey: 'از نظرسنجی' }

export const day = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' })
const weekday = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', timeZone: 'Asia/Tehran' })
const year = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })
/** «چهارشنبه ۱۵ مهر ۱۴۰۵» (the browser's own joined form puts a Latin comma in it). */
export const fullDay = (d: Date) => `${weekday.format(d)} ${day.format(d)} ${year.format(d).replace(/[^۰-۹0-9]/g, '')}`
export const hour = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })

export const nameOf = (v: BoothVoice) => v.title || (v.name ? `صدای ${v.name}` : 'صدای بی‌نام')
export const inkOf = (v: BoothVoice) => MOOD_TAPE[v.mood as keyof typeof MOOD_TAPE] ?? 'var(--abi-400)'

const rel = new Intl.RelativeTimeFormat('fa', { numeric: 'auto' })
/** «۵ دقیقه پیش», «دیروز», «۳ روز پیش». */
export function ago(at: string) {
  const min = Math.round((Date.now() - new Date(at).getTime()) / 60000)
  if (min < 60) return min < 2 ? 'همین حالا' : rel.format(-min, 'minute')
  const h = Math.round(min / 60)
  if (h < 24) return rel.format(-h, 'hour')
  return rel.format(-Math.round(h / 24), 'day')
}
