import { describe, expect, it } from 'vitest'
import { clientIp, ipHash, issueFormToken, rateLimit, sameOrigin, sniffAudio, verifyFormToken } from '@/lib/security'

describe('form tokens', () => {
  it('accepts a token of the right purpose after the minimum age', () => {
    const t = issueFormToken('voice', 1_000)
    expect(verifyFormToken(t, 'voice', { now: 5_000 })).toEqual({ ok: true })
  })
  it('rejects instant (bot-speed) submissions', () => {
    const t = issueFormToken('voice', 1_000)
    expect(verifyFormToken(t, 'voice', { now: 1_200 })).toEqual({ ok: false, reason: 'too_fast' })
  })
  it('rejects expired, repurposed and tampered tokens', () => {
    const t = issueFormToken('voice', 0)
    expect(verifyFormToken(t, 'voice', { now: 13 * 3600_000 })).toMatchObject({ reason: 'expired' })
    expect(verifyFormToken(t, 'survey', { now: 5_000 })).toMatchObject({ reason: 'purpose' })
    const [payload] = t.split('.')
    expect(verifyFormToken(`${payload}.forged`, 'voice', { now: 5_000 })).toMatchObject({ reason: 'signature' })
    expect(verifyFormToken('garbage', 'voice')).toMatchObject({ reason: 'malformed' })
  })
})

describe('client ip + hashing', () => {
  it('honours exactly one trusted proxy hop', () => {
    const h = new Headers({ 'x-forwarded-for': '6.6.6.6, 10.0.0.1, 203.0.113.9' })
    expect(clientIp(h)).toBe('203.0.113.9')
  })
  it('hash rotates daily and never contains the IP', () => {
    const h = new Headers({ 'x-real-ip': '198.51.100.7' })
    const a = ipHash(h, '2026-01-01')
    expect(a).not.toContain('198')
    expect(ipHash(h, '2026-01-01')).toBe(a)
    expect(ipHash(h, '2026-01-02')).not.toBe(a)
  })
})

describe('rate limit', () => {
  it('allows up to the limit inside the window then blocks', () => {
    const key = `t-${Math.random()}`
    expect(rateLimit(key, 2, 1000, 0).ok).toBe(true)
    expect(rateLimit(key, 2, 1000, 10).ok).toBe(true)
    const third = rateLimit(key, 2, 1000, 20)
    expect(third.ok).toBe(false)
    expect(third.retryAfter).toBeGreaterThan(0)
    expect(rateLimit(key, 2, 1000, 1500).ok).toBe(true)
  })
})

describe('same-origin guard', () => {
  it('accepts own origin and rejects others', () => {
    expect(sameOrigin(new Headers({ origin: 'http://localhost:3000' }))).toBe(true)
    expect(sameOrigin(new Headers({ origin: 'https://evil.example' }))).toBe(false)
    expect(sameOrigin(new Headers({}))).toBe(false)
    expect(sameOrigin(new Headers({ 'sec-fetch-site': 'same-origin' }))).toBe(true)
  })
})

describe('audio sniffing', () => {
  const pad = (bytes: number[]) => new Uint8Array([...bytes, ...new Array(16).fill(0)])
  it('recognises real containers by magic bytes', () => {
    expect(sniffAudio(pad([0x1a, 0x45, 0xdf, 0xa3]))).toBe('webm')
    expect(sniffAudio(pad([...'OggS'].map((c) => c.charCodeAt(0))))).toBe('ogg')
    expect(sniffAudio(pad([0, 0, 0, 0x20, ...[...'ftyp'].map((c) => c.charCodeAt(0))]))).toBe('mp4')
    expect(sniffAudio(pad([...'RIFF'].map((c) => c.charCodeAt(0)).concat([0, 0, 0, 0], [...'WAVE'].map((c) => c.charCodeAt(0)))))).toBe('wav')
    expect(sniffAudio(pad([...'ID3'].map((c) => c.charCodeAt(0))))).toBe('mp3')
  })
  it('rejects disguised files', () => {
    expect(sniffAudio(new TextEncoder().encode('<svg onload=alert(1)></svg>........'))).toBeNull()
    expect(sniffAudio(pad([0x25, 0x50, 0x44, 0x46]))).toBeNull() // %PDF
  })
})
