import { createHmac, timingSafeEqual } from 'crypto'
import { PASS_WINDOW_S } from '@abi/contracts/members'

/**
 * The code a card shows the cashier: six digits from the card's own secret and the minute, so a
 * screenshot is worthless a couple of minutes later. Accepted one minute either side (a phone's
 * clock, a slow hand). `key` is the server's secret: the database alone can't produce a code.
 */
export const passWindow = (ms: number) => Math.floor(ms / (PASS_WINDOW_S * 1000))

export function passCode(key: string, secret: string, window: number): string {
  const h = createHmac('sha256', key).update(`member-pass|${secret}|${window}`).digest()
  const at = h[h.length - 1]! & 0xf
  return String((h.readUInt32BE(at) & 0x7fffffff) % 1_000_000).padStart(6, '0')
}

export function passMatches(key: string, secret: string, code: string, ms: number): boolean {
  const now = passWindow(ms)
  const given = Buffer.from(code)
  return [now - 1, now, now + 1].some((w) => {
    const want = Buffer.from(passCode(key, secret, w))
    return want.length === given.length && timingSafeEqual(want, given)
  })
}

/** Seconds until this minute's code gives way to the next. */
export const passSecondsLeft = (ms: number) => PASS_WINDOW_S - Math.floor((ms / 1000) % PASS_WINDOW_S)
