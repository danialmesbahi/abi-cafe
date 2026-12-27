import { toLatinDigits } from '@/lib/persian'

/* Prices the way the café says and writes them: in thousands of tomans («۸۵» is ۸۵٬۰۰۰). Shared by the
   price ledger, the menu room's card and ui/Field's PriceInput. */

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
