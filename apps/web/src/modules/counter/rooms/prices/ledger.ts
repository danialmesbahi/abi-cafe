export { parseThousands, showThousands } from '@/lib/thousands'

/* The price ledger's arithmetic, kept plain so the server, the room and the tests share it.
   Staff write prices in thousands of tomans («۸۵» is ۸۵٬۰۰۰), the way the café says them. */

/** A raise of `percent`, rounded to a friendly step (every thousand, five thousand…). */
export const roundTo = (p: number | null, percent: number, step: number) => (p === null ? null : Math.max(0, Math.round((p * (1 + percent / 100)) / step) * step))

export type Prices = { price: number | null; variants: Record<string, number | null> }

/** No price at all: neither the item nor any of its variants. */
export const isMissing = (p: Prices) => p.price === null && Object.values(p.variants).every((v) => v === null)
