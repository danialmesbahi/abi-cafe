import { toLatinDigits } from '@/lib/persian'

/* The price ledger's arithmetic, kept plain so the server, the room and the tests share it.
   Staff write prices in thousands of tomans («۸۵» is ۸۵٬۰۰۰), the way the café says them. */

/** A full number is taken as tomans: «۸۵۰۰۰» and «۸۵» both mean ۸۵٬۰۰۰. */
const TOMANS_FROM = 10_000

/**
 * What a staff member typed, in tomans. Empty is «no price» (null); anything unreadable is
 * undefined, so the field keeps its old value. `signed` lets a choice take money off («−۱۰»).
 */
export function parseThousands(text: string, signed = false): number | null | undefined {
  let t = toLatinDigits(text)
    .replace(/[٬,\s]/g, '')
    .replace(/[٫/]/g, '.')
    .replace(/[−–]/g, '-')
  if (!t || t === '-' || t === '+') return null
  let sign = 1
  if (/^[-+]/.test(t)) {
    if (t[0] === '-') sign = -1
    t = t.slice(1)
  }
  if (sign < 0 && !signed) return undefined
  if (!/^\d*\.?\d*$/.test(t) || t === '.') return undefined
  const n = Number(t)
  const tomans = Math.round(n >= TOMANS_FROM ? n : n * 1000)
  return tomans === 0 && signed ? null : sign * tomans
}

/** ۸۵٬۰۰۰ → «۸۵»، ۸۷٬۵۰۰ → «۸۷٫۵»، −۱۰٬۰۰۰ → «−۱۰» (with `plus`, ۲۰٬۰۰۰ → «+۲۰»). */
export function showThousands(tomans: number | null, plus = false): string {
  if (tomans === null) return ''
  const k = Math.abs(tomans) / 1000
  const body = k.toLocaleString('fa-IR', { maximumFractionDigits: 3 })
  return `${tomans < 0 ? '−' : plus && tomans > 0 ? '+' : ''}${body}`
}

/** A raise of `percent`, rounded to a friendly step (every thousand, five thousand…). */
export const roundTo = (p: number | null, percent: number, step: number) => (p === null ? null : Math.max(0, Math.round((p * (1 + percent / 100)) / step) * step))

export type Prices = { price: number | null; variants: Record<string, number | null> }

/** No price at all: neither the item nor any of its variants. */
export const isMissing = (p: Prices) => p.price === null && Object.values(p.variants).every((v) => v === null)
