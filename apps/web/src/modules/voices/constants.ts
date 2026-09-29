import type { Mood, VoiceTheme } from '@abi/contracts/constants'

export const VOICE_STATUS = [
  { value: 'pending', fa: 'در انتظار شنیدن', en: 'Pending' },
  { value: 'approved', fa: 'تأیید شده (عمومی)', en: 'Approved' },
  { value: 'featured', fa: 'برگزیده (عمومی)', en: 'Featured' },
  { value: 'hidden', fa: 'پنهان', en: 'Hidden' },
  { value: 'rejected', fa: 'رد شده', en: 'Rejected' },
] as const
export type VoiceStatus = (typeof VOICE_STATUS)[number]['value']
export const PUBLIC_STATUSES = ['approved', 'featured'] as const

export const MOOD_LABELS: Record<Mood, string> = {
  calm: 'آرام',
  joy: 'شاد',
  nostalgic: 'دلتنگ',
  inspired: 'پرشور',
  tender: 'مهربان',
  playful: 'بازیگوش',
}

/** Mood → ink. Each mood draws its waveform in a colour taken from the café itself. */
export const MOOD_INK: Record<Mood, string> = {
  calm: 'var(--tile)',
  joy: 'var(--saffron)',
  nostalgic: 'var(--clay)',
  inspired: 'var(--vermilion)',
  tender: 'var(--sky)',
  playful: 'var(--palm)',
}

export const THEME_LABELS: Record<VoiceTheme, string> = {
  experience: 'تجربه‌ام در آبی',
  feeling: 'یک حس',
  memory: 'یک خاطره',
  feedback: 'پیشنهاد و نقد',
  story: 'یک قصه',
  letter: 'نامه‌ای به آبی',
}
