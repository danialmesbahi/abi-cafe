import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomInt } from 'crypto'
import { CARD_CODE_LENGTH } from '@abi/contracts/members'

/**
 * A card's permanent code: random, so nothing about a card or its number gives it away. Like the
 * phone number it is looked up only by its HMAC (`codeKey`) and kept sealed (`codeSecret`), so the
 * database alone can neither read a code nor make one. No `server-only` here: the migration that
 * gave every existing card its code uses this too.
 */
const secret = () => process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'
const sealKey = () => createHash('sha256').update(`member-card-seal|${secret()}`).digest()

export const newCardCode = () => Array.from({ length: CARD_CODE_LENGTH }, () => randomInt(10)).join('')
export const cardCodeKey = (code: string) => createHmac('sha256', secret()).update(`member-card|${code}`).digest('hex')

export function sealCardCode(code: string): string {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', sealKey(), iv)
  const body = Buffer.concat([c.update(code, 'utf8'), c.final()])
  return [iv, c.getAuthTag(), body].map((b) => b.toString('base64url')).join('.')
}

/** The code inside a seal, or null for anything else (nothing, a damaged seal, a value from before codes were permanent). */
export function openCardCode(sealed: string | null | undefined): string | null {
  const parts = (sealed ?? '').split('.')
  if (parts.length !== 3) return null
  try {
    const [iv, tag, body] = parts.map((s) => Buffer.from(s, 'base64url'))
    const d = createDecipheriv('aes-256-gcm', sealKey(), iv!)
    d.setAuthTag(tag!)
    return Buffer.concat([d.update(body!), d.final()]).toString('utf8')
  } catch {
    return null
  }
}

/** The two fields a card keeps for one fresh code. */
export function issueCardCode() {
  const code = newCardCode()
  return { code, codeKey: cardCodeKey(code), codeSecret: sealCardCode(code) }
}
