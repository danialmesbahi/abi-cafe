import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { rateLimit } from '@/lib/security'

const interval = 60_000

export class InvalidCashierCode extends Error {}

export function cashierCode(now = Date.now()) {
  const secret = process.env.PAYLOAD_SECRET
  if (!secret) throw Error('نمایش کد صندوق آماده نیست.')
  const step = Math.floor(now / interval)
  const digest = createHmac('sha256', secret).update('abi/attendance/cashier/v1/' + step).digest()
  return { code: String(digest.readUInt32BE(0) % 1_000_000).padStart(6, '0'), expires: (step + 1) * interval }
}

export function verifyCashierCode(personId: number, input: unknown, now = Date.now()) {
  if (!rateLimit('shift-clock:' + personId, 8, interval, now).ok)
    throw Error('چند بار تلاش شده است. یک دقیقه بعد دوباره امتحان کن.')
  const digits = typeof input === 'string' ? input.trim().replace(/[۰-۹٠-٩]/g, c =>
    String(c.charCodeAt(0) - (c >= '۰' ? 0x6f0 : 0x660))) : ''
  if (!/^\d{6}$/.test(digits) || !timingSafeEqual(Buffer.from(digits), Buffer.from(cashierCode(now).code)))
    throw new InvalidCashierCode('کد درست نیست یا زمانش تمام شده. کد تازه صندوق را وارد کن.')
}
