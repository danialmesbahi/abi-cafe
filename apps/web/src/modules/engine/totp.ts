import { createHmac } from 'node:crypto'

/** The second code of «موتورخانه» (RFC 6238 TOTP: SHA-1, six digits, 30-second steps). */

export function base32(s: string): Buffer {
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let bits = 0
  let value = 0
  const out: number[] = []
  for (const ch of s.replace(/=+$/, '')) {
    const i = abc.indexOf(ch)
    if (i < 0) throw new Error('bad secret')
    value = (value << 5) | i
    bits += 5
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff)
      bits -= 8
    }
  }
  return Buffer.from(out)
}

/** The six digits for one 30-second step. */
export function totpAt(secret: Buffer, step: number): string {
  const msg = Buffer.alloc(8)
  msg.writeBigUInt64BE(BigInt(step))
  const h = createHmac('sha1', secret).update(msg).digest()
  const o = h[h.length - 1] & 0xf
  const n = ((h.readUInt32BE(o) & 0x7fffffff) % 1_000_000).toString()
  return n.padStart(6, '0')
}
