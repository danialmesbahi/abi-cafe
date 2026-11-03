import { describe, expect, it } from 'vitest'
import { guestNameSchema, passClaimSchema } from '../src'
import { signGuestToken, verifyGuestToken } from '../src/gameToken'
import { avatarSrc, normalizePassCode } from '../src/games'

describe('pass codes', () => {
  it('reads Persian, Arabic and Latin digits, with spaces', () => {
    expect(normalizePassCode('۱۲۳۴ ۵۶۷۸')).toBe('12345678')
    expect(normalizePassCode('١٢٣٤-٥٦٧٨')).toBe('12345678')
    expect(normalizePassCode('12345678')).toBe('12345678')
  })
  it('refuses anything that is not eight digits', () => {
    expect(normalizePassCode('1234567')).toBeNull()
    expect(normalizePassCode('1234 56789')).toBeNull()
    expect(normalizePassCode('abcd1234')).toBeNull()
    expect(passClaimSchema.safeParse({ code: '' }).success).toBe(false)
  })
})

describe('guest names', () => {
  it('takes a nickname and one of the drinks', () => {
    expect(guestNameSchema.safeParse({ name: 'سارا', avatar: 'karak' }).success).toBe(true)
  })
  it('refuses links, phone numbers, unknown drinks and one letter', () => {
    expect(guestNameSchema.safeParse({ name: 'instagram.com/x', avatar: 'karak' }).success).toBe(false)
    expect(guestNameSchema.safeParse({ name: '۰۹۱۲۳۴۵۶۷۸۹', avatar: 'karak' }).success).toBe(false)
    expect(guestNameSchema.safeParse({ name: 'سارا', avatar: 'beer' }).success).toBe(false)
    expect(guestNameSchema.safeParse({ name: 'س', avatar: 'karak' }).success).toBe(false)
  })
  it('never points an avatar outside the drawings', () => {
    expect(avatarSrc('../../etc')).toBe('/brand/items/cappuccino.webp')
  })
})

describe('guest tickets', () => {
  const secret = 'x'.repeat(40)
  it('round-trips and expires', () => {
    const t = signGuestToken({ p: '7', n: 'نیما', a: 'mocha', e: Date.now() + 1000 }, secret)
    expect(verifyGuestToken(t, secret)?.n).toBe('نیما')
    expect(verifyGuestToken(t, secret, Date.now() + 2000)).toBeNull()
  })
  it('refuses a forged or tampered ticket', () => {
    const t = signGuestToken({ p: '7', n: 'نیما', a: 'mocha', e: Date.now() + 1000 }, secret)
    expect(verifyGuestToken(t, 'y'.repeat(40))).toBeNull()
    const [body, sig] = t.split('.')
    const forged = Buffer.from(JSON.stringify({ p: '1', n: 'x', a: 'mocha', e: Date.now() + 1000 })).toString('base64url')
    expect(verifyGuestToken(`${forged}.${sig}`, secret)).toBeNull()
    expect(verifyGuestToken(`${body}.`, secret)).toBeNull()
    expect(verifyGuestToken(42, secret)).toBeNull()
  })
})
