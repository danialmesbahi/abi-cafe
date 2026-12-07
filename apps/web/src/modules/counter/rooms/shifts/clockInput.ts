import { toLatinDigits } from '@/lib/persian'

export function parseClock(value: string): string | null {
  const text = toLatinDigits(value).trim()
  const hoursOnly = /^(\d{1,2})$/.exec(text)
  const withMinutes = /^(\d{1,2})\s*[:.٫]\s*(\d{1,2})$/.exec(text) ??
    /^(\d{1,2})\s+(\d{1,2})$/.exec(text) ??
    /^(\d{1,2})(\d{2})$/.exec(text)
  const hours = Number(hoursOnly?.[1] ?? withMinutes?.[1])
  const minutes = Number(withMinutes?.[2] ?? 0)
  if (!Number.isFinite(hours) || hours > 23 || minutes > 59) return null
  return String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0')
}
