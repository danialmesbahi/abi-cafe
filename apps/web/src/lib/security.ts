import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'crypto'
import { SITE_URL } from './site'

const SECRET = process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret'
const SALT = process.env.IP_HASH_SALT || SECRET

/* ------------------------------------------------------------------ client ip */

/** Client IP honouring exactly TRUSTED_PROXY_HOPS reverse proxies (never blindly trusting XFF). */
export function clientIp(headers: Headers): string {
  const hops = Number(process.env.TRUSTED_PROXY_HOPS ?? 1)
  const xff = headers.get('x-forwarded-for')
  if (xff && hops > 0) {
    const parts = xff.split(',').map((s) => s.trim()).filter(Boolean)
    const ip = parts[Math.max(0, parts.length - hops)]
    if (ip) return ip
  }
  return headers.get('x-real-ip') ?? 'unknown'
}

/**
 * One-way, daily-rotating IP hash: enough to rate-limit and spot abuse within a day,
 * useless for tracking people across days. Raw IPs are never stored.
 */
export function ipHash(headers: Headers, day = new Date().toISOString().slice(0, 10)): string {
  return createHash('sha256').update(`${SALT}|${clientIp(headers)}|${day}`).digest('hex').slice(0, 32)
}

/* --------------------------------------------------------------- form tokens */

const b64 = (s: string) => Buffer.from(s).toString('base64url')
const sign = (payload: string) => createHmac('sha256', SECRET).update(payload).digest('base64url')

/** Time-stamped signed token: proves the form was loaded from our site and not submitted instantly. */
export function issueFormToken(purpose: string, now = Date.now()): string {
  const payload = b64(JSON.stringify({ p: purpose, t: now }))
  return `${payload}.${sign(payload)}`
}

export function verifyFormToken(
  token: string,
  purpose: string,
  { minAgeMs = 1500, maxAgeMs = 12 * 3600_000, now = Date.now() } = {},
): { ok: true } | { ok: false; reason: 'malformed' | 'signature' | 'purpose' | 'too_fast' | 'expired' } {
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return { ok: false, reason: 'malformed' }
  const expected = Buffer.from(sign(payload))
  const given = Buffer.from(sig)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return { ok: false, reason: 'signature' }
  let data: { p?: string; t?: number }
  try {
    data = JSON.parse(Buffer.from(payload, 'base64url').toString())
  } catch {
    return { ok: false, reason: 'malformed' }
  }
  if (data.p !== purpose) return { ok: false, reason: 'purpose' }
  const age = now - Number(data.t)
  if (!Number.isFinite(age) || age < minAgeMs) return { ok: false, reason: 'too_fast' }
  if (age > maxAgeMs) return { ok: false, reason: 'expired' }
  return { ok: true }
}

/** A value only this server can have written (a guest's table cookie). */
export const sealValue = (value: string) => `${b64(value)}.${sign(b64(value))}`

export function openSeal(sealed: string | undefined): string | null {
  const [payload, sig] = (sealed ?? '').split('.')
  if (!payload || !sig) return null
  const expected = Buffer.from(sign(payload))
  const given = Buffer.from(sig)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null
  return Buffer.from(payload, 'base64url').toString()
}

/* ---------------------------------------------------------------- rate limit */

/**
 * In-process sliding-window limiter for burst protection. Per-instance by design:
 * durable, cross-instance limits are enforced against the database (see route handlers).
 */
const windows = new Map<string, number[]>()
/** Scale every limit (e.g. 20 on a developer machine running e2e suites). Production: 1. */
export const LIMIT_SCALE = Math.max(1, Number(process.env.RATE_LIMIT_MULTIPLIER ?? 1) || 1)
export function rateLimit(key: string, baseLimit: number, windowMs: number, now = Date.now()): { ok: boolean; retryAfter: number } {
  const limit = baseLimit * LIMIT_SCALE
  const hits = (windows.get(key) ?? []).filter((t) => now - t < windowMs)
  if (hits.length >= limit) {
    windows.set(key, hits)
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0]!)) / 1000) }
  }
  hits.push(now)
  windows.set(key, hits)
  if (windows.size > 10_000) {
    for (const [k, v] of windows) if (!v.some((t) => now - t < windowMs)) windows.delete(k)
  }
  return { ok: true, retryAfter: 0 }
}

/** Whether a key is already over its limit, without counting this look as a hit. */
export function overLimit(key: string, baseLimit: number, windowMs: number, now = Date.now()): { over: boolean; retryAfter: number } {
  const hits = (windows.get(key) ?? []).filter((t) => now - t < windowMs)
  if (hits.length < baseLimit * LIMIT_SCALE) return { over: false, retryAfter: 0 }
  return { over: true, retryAfter: Math.ceil((windowMs - (now - hits[0]!)) / 1000) }
}

/** Forget a key's hits (e.g. a successful sign-in: only failed attempts should count against an IP). */
export function forgetRate(key: string) {
  windows.delete(key)
}

/* ------------------------------------------------------------------- origin */

/** CSRF defence for public POSTs: browsers always send Origin on cross-site POST. */
export function sameOrigin(headers: Headers): boolean {
  const origin = headers.get('origin')
  if (!origin) return headers.get('sec-fetch-site') === 'same-origin'
  try {
    const o = new URL(origin)
    const allowed = new URL(SITE_URL)
    const host = headers.get('host')
    return o.host === allowed.host || (host !== null && o.host === host)
  } catch {
    return false
  }
}

/* -------------------------------------------------------------- audio sniff */

export type AudioContainer = 'webm' | 'ogg' | 'mp4' | 'mp3' | 'wav' | 'aac'

/** Identify an audio container from its magic bytes. Never trust the declared MIME alone. */
export function sniffAudio(buf: Uint8Array): AudioContainer | null {
  const at = (i: number, ...bytes: number[]) => bytes.every((b, k) => buf[i + k] === b)
  const ascii = (i: number, s: string) => at(i, ...[...s].map((c) => c.charCodeAt(0)))
  if (buf.length < 12) return null
  if (at(0, 0x1a, 0x45, 0xdf, 0xa3)) return 'webm'
  if (ascii(0, 'OggS')) return 'ogg'
  if (ascii(4, 'ftyp')) return 'mp4'
  if (ascii(0, 'RIFF') && ascii(8, 'WAVE')) return 'wav'
  if (ascii(0, 'ID3') || (buf[0] === 0xff && (buf[1]! & 0xe6) === 0xe2)) return 'mp3'
  if (buf[0] === 0xff && (buf[1]! & 0xf6) === 0xf0) return 'aac'
  return null
}

export const CONTAINER_MIME: Record<AudioContainer, { mime: string; ext: string }> = {
  webm: { mime: 'audio/webm', ext: 'webm' },
  ogg: { mime: 'audio/ogg', ext: 'ogg' },
  mp4: { mime: 'audio/mp4', ext: 'm4a' },
  mp3: { mime: 'audio/mpeg', ext: 'mp3' },
  wav: { mime: 'audio/wav', ext: 'wav' },
  aac: { mime: 'audio/aac', ext: 'aac' },
}

/* -------------------------------------------------------------- image sniff */

export type ImageKind = 'jpeg' | 'png' | 'webp'

/** Identify a guest photo from its magic bytes (JPEG, PNG or WebP only). */
export function sniffImage(buf: Uint8Array): ImageKind | null {
  if (buf.length < 12) return null
  const at = (i: number, ...bytes: number[]) => bytes.every((b, k) => buf[i + k] === b)
  if (at(0, 0xff, 0xd8, 0xff)) return 'jpeg'
  if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return 'png'
  if (at(0, 0x52, 0x49, 0x46, 0x46) && at(8, 0x57, 0x45, 0x42, 0x50)) return 'webp'
  return null
}

export const json = (data: unknown, status = 200, headers: HeadersInit = {}) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
