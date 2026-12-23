/**
 * Persian text utilities: normalisation for search/slugs and digit/number/date formatting.
 * Kept dependency-free: Intl provides the Jalali calendar and Persian digits natively.
 */

const ARABIC_TO_PERSIAN: Record<string, string> = {
  'ي': 'ی',
  'ى': 'ی',
  'ك': 'ک',
  'ة': 'ه',
  'ۀ': 'ه',
  'أ': 'ا',
  'إ': 'ا',
  'ٱ': 'ا',
  'ؤ': 'و',
}
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩'

/** Arabic diacritics (tashkil) + tatweel. */
const DIACRITICS = /[ً-ٰٟـ]/g
/** Zero-width non-joiner and friends. */
const ZW = /[‌‍‎‏﻿]/g

export function toLatinDigits(s: string): string {
  return s.replace(/[۰-۹٠-٩]/g, (d) => {
    const i = FA_DIGITS.indexOf(d)
    return String(i >= 0 ? i : AR_DIGITS.indexOf(d))
  })
}

export function toFaDigits(s: string | number): string {
  return String(s).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]!)
}

/**
 * Normalise for matching: unify Arabic/Persian letter variants, drop diacritics,
 * turn ZWNJ into nothing (so «می‌خوام» matches «میخوام»), latin digits, lower-case.
 */
export function normalizeFa(s: string, opts: { keepCase?: boolean; foldAlef?: boolean } = {}): string {
  let out = s.replace(/[يىكةۀأإٱؤ]/g, (c) => ARABIC_TO_PERSIAN[c] ?? c)
  out = out.replace(DIACRITICS, '').replace(ZW, '')
  out = toLatinDigits(out)
  if (opts.foldAlef) out = out.replace(/آ/g, 'ا')
  if (!opts.keepCase) out = out.toLowerCase()
  return out.replace(/\s+/g, ' ').trim()
}

/**
 * The way the café writes Persian, applied to text before it is stored: no hamza on ه
 * («همه منو», never «همهٔ منو» or «همۀ منو») and Persian ی / ک instead of the Arabic letters.
 * Everything else (ZWNJ, tanwin in «مثلاً», digits, spacing) is left exactly as typed.
 */
export function cleanFa(s: string): string {
  return s
    .replace(/هٔ/g, 'ه')
    .replace(/ۀ/g, 'ه')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
}

/** Loose search key: also folds آ→ا so «اب» finds «آب». */
export const searchKey = (s: string) => normalizeFa(s, { foldAlef: true })

const numberFmt = new Intl.NumberFormat('fa-IR')
export const formatNumber = (n: number) => numberFmt.format(n)

/** Prices are stored as integer Toman. */
export function formatPrice(toman: number | null | undefined): string | null {
  if (toman === null || toman === undefined || !Number.isFinite(toman) || toman <= 0) return null
  return numberFmt.format(Math.round(toman))
}

const jalaliLong = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' })
const jalaliShort = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long' })
const weekday = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long' })

export const formatDate = (d: string | Date) => jalaliLong.format(new Date(d))
export const formatDayMonth = (d: string | Date) => jalaliShort.format(new Date(d))
export const formatWeekday = (d: string | Date) => weekday.format(new Date(d))

/** 83 seconds → «۱:۲۳» */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return toFaDigits(`${m}:${String(s).padStart(2, '0')}`)
}

/** Reading time for Persian prose (~200 wpm is a comfortable average). */
export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

/** «۱۲٬۵۰۰»: a number in Persian digits with the Persian thousands mark. */
export const faNum = (n: number) => n.toLocaleString('fa-IR')
/** «۸۵٬۰۰۰»: an amount of money, whole tomans. */
export const faMoney = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 0 })
/** A sum as it is said: «۲۶٫۸ میلیون تومان» from ten million up, the whole number below that. */
export const tomanSum = (n: number): { value: string; unit: string } =>
  n >= 10_000_000 ? { value: (n / 1_000_000).toLocaleString('fa-IR', { maximumFractionDigits: 1 }), unit: 'میلیون تومان' } : { value: faMoney(n), unit: 'تومان' }
