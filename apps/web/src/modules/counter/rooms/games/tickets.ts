import 'server-only'
import { headers } from 'next/headers'
import QRCode from 'qrcode'
import { SECURE_COOKIES, SITE_URL } from '@/lib/site'

/**
 * Where a ticket's QR leads. The code rides after `#`, so it never reaches a server log.
 * On the real site that is its own address; on a local run (phones on the café Wi-Fi) it is
 * the address the counter itself was opened on, so a phone can follow it.
 */
export async function joinBase(): Promise<string> {
  if (SECURE_COOKIES) return SITE_URL
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const proto = h.get('x-forwarded-proto') ?? 'http'
  return host ? `${proto}://${host}` : SITE_URL
}

export const joinUrl = (base: string, code: string) => `${base}/games/join#${code}`

/** The QR as an SVG string (navy on transparent; the ticket's paper shows through). */
export function qrSvg(url: string): Promise<string> {
  return QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1b2563', light: '#0000' } })
}
