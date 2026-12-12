import { describe, expect, it } from 'vitest'
import { maskMobile, normalizeMobile, normalizeOtp } from '@abi/contracts/members'
import { memberProfileSchema } from '@abi/contracts'

describe('«کارت آبی» numbers and codes', () => {
  it('reads a mobile number in every usual spelling', () => {
    for (const raw of ['09123456789', '۰۹۱۲ ۳۴۵ ۶۷۸۹', '+98 912 345 6789', '00989123456789', '989123456789', '912-345-6789', '٠٩١٢٣٤٥٦٧٨٩'])
      expect(normalizeMobile(raw)).toBe('9123456789')
  })
  it('refuses landlines, foreign and short numbers', () => {
    for (const raw of ['02112345678', '+44 7700 900123', '0912345678', '091234567890', 'abc']) expect(normalizeMobile(raw)).toBeNull()
  })
  it('masks the middle of a number', () => {
    expect(maskMobile('9123456789')).toBe('0912 ••• 6789')
  })
  it('reads a five-digit code in Persian or Latin digits', () => {
    expect(normalizeOtp('۱۲۳۴۵')).toBe('12345')
    expect(normalizeOtp(' 12345 ')).toBe('12345')
    expect(normalizeOtp('1234')).toBeNull()
    expect(normalizeOtp('123456')).toBeNull()
  })
  it('keeps links and phone numbers out of a card name', () => {
    expect(memberProfileSchema.safeParse({ name: 'مریم', avatar: 'humpback' }).success).toBe(true)
    expect(memberProfileSchema.safeParse({ name: 'www.x.ir', avatar: 'humpback' }).success).toBe(false)
    expect(memberProfileSchema.safeParse({ name: 'من ۰۹۱۲۳۴۵', avatar: 'humpback' }).success).toBe(false)
    expect(memberProfileSchema.safeParse({ name: 'مریم', avatar: 'nope' }).success).toBe(false)
    expect(memberProfileSchema.safeParse({ name: 'مریم', avatar: 'karak' }).success).toBe(false) // the menu's drinks are not faces any more
  })
})
