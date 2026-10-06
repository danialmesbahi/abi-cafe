import type { Mood, VoiceMood, VoiceTheme } from '@abi/contracts/constants'

export const VOICE_STATUS = [
  { value: 'pending', fa: 'در انتظار شنیدن', en: 'Pending' },
  { value: 'approved', fa: 'تأیید شده (عمومی)', en: 'Approved' },
  { value: 'featured', fa: 'برگزیده (عمومی)', en: 'Featured' },
  { value: 'hidden', fa: 'پنهان', en: 'Hidden' },
  { value: 'rejected', fa: 'رد شده', en: 'Rejected' },
] as const
export type VoiceStatus = (typeof VOICE_STATUS)[number]['value']
export const PUBLIC_STATUSES = ['approved', 'featured'] as const

export const MOOD_LABELS: Record<VoiceMood, string> = {
  calm: 'آرام',
  joy: 'شاد',
  nostalgic: 'دلتنگ',
  inspired: 'پرشور',
  tender: 'مهربان',
  playful: 'بازیگوش',
  love: 'عاشق',
  grateful: 'سپاسگزار',
  hopeful: 'امیدوار',
  amazed: 'شگفت‌زده',
  thoughtful: 'در فکر',
  sad: 'غمگین',
}

/** The order a guest picks a feeling in: the bright ones, the warm ones, then the quiet ones. */
export const MOOD_ORDER: VoiceMood[] = ['joy', 'love', 'grateful', 'hopeful', 'playful', 'inspired', 'amazed', 'tender', 'calm', 'thoughtful', 'nostalgic', 'sad']

/** Mood → ink. Each mood draws its waveform in a colour taken from the café itself. */
export const MOOD_INK: Record<Mood, string> = {
  calm: 'var(--tile)',
  joy: 'var(--saffron)',
  nostalgic: 'var(--clay)',
  inspired: 'var(--vermilion)',
  tender: 'var(--sky)',
  playful: 'var(--palm)',
}

/**
 * Mood → the colour of a voice's cassette shell (soft, so labels and ink stay readable on them).
 * Twelve hues spread round the wheel so no two feelings are mistaken for each other.
 */
export const MOOD_TAPE: Record<VoiceMood, string> = {
  calm: '#79b4c6',
  joy: '#e6bd5c',
  nostalgic: '#d49a72',
  inspired: '#e2806f',
  tender: '#9fc3ea',
  playful: '#86b98f',
  love: '#d8667f',
  grateful: '#6fc4a6',
  hopeful: '#b5cc6a',
  amazed: '#d985c2',
  thoughtful: '#a596d6',
  sad: '#6f84b8',
}

export const THEME_LABELS: Record<VoiceTheme, string> = {
  experience: 'تجربه‌ام در آبی',
  feeling: 'یک حس',
  memory: 'یک خاطره',
  feedback: 'پیشنهاد و نقد',
  story: 'یک قصه',
  letter: 'نامه‌ای به آبی',
}
