/**
 * VAT on a guest's order: the rate is a counter setting («تنظیمات کافه» → منوی مهمان‌ها,
 * `site-settings.taxPercent`, 10 unless the counter says otherwise). Plain module, so the
 * menu's client components and the server share it.
 */

export const DEFAULT_TAX_PERCENT = 10
export const MAX_TAX_PERCENT = 30

/** A stored rate made safe: missing → the default, out of range → clamped, at most one decimal. */
export function taxRate(v: number | null | undefined): number {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return DEFAULT_TAX_PERCENT
  return Math.round(Math.max(0, Math.min(MAX_TAX_PERCENT, Number(v))) * 10) / 10
}

/** The tray's three lines: what was picked, the tax on it (whole toman) and what the guest pays. */
export function withTax(subtotal: number, percent: number): { subtotal: number; tax: number; total: number } {
  const tax = percent > 0 ? Math.round((subtotal * percent) / 100) : 0
  return { subtotal, tax, total: subtotal + tax }
}
