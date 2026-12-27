import 'server-only'
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto'

/** The guest's number, kept sealed in the database (AES-GCM with a key from the site's secret). */
const SECRET = process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'
const sealKey = createHash('sha256').update(`member-seal|${SECRET}`).digest()

export function seal(text: string): string {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', sealKey, iv)
  const body = Buffer.concat([c.update(text, 'utf8'), c.final()])
  return [iv, c.getAuthTag(), body].map((b) => b.toString('base64url')).join('.')
}
/** Opens the number: for its owner's own card page only (and later the staff's book, logged). */
export function unsealPhone(sealed: string | null | undefined): string | null {
  if (!sealed) return null
  try {
    const [iv, tag, body] = sealed.split('.').map((s) => Buffer.from(s, 'base64url'))
    const d = createDecipheriv('aes-256-gcm', sealKey, iv!)
    d.setAuthTag(tag!)
    return Buffer.concat([d.update(body!), d.final()]).toString('utf8')
  } catch {
    return null
  }
}
