import { describe, expect, it } from 'vitest'
import { cleanFa, formatDuration, formatPrice, normalizeFa, readingMinutes, searchKey, toFaDigits, toLatinDigits } from '@/lib/persian'
import { slugify } from '@/lib/slugify'

describe('Persian normalisation', () => {
  it('stores Persian the café way: no hamza on ه, Persian ی and ک', () => {
    expect(cleanFa('همهٔ منو، صفحۀ اول')).toBe('همه منو، صفحه اول')
    expect(cleanFa('كافه آبي')).toBe('کافه آبی')
    expect(cleanFa('مثلاً می‌خواهم ۱۲')).toBe('مثلاً می‌خواهم ۱۲')
  })
  it('unifies Arabic and Persian letter variants', () => {
    expect(normalizeFa('كافه آبي')).toBe(normalizeFa('کافه آبی'))
  })
  it('ignores ZWNJ, diacritics and tatweel', () => {
    expect(normalizeFa('می‌خواهم')).toBe('میخواهم')
    expect(normalizeFa('قَهوه')).toBe('قهوه')
    expect(normalizeFa('کـافه')).toBe('کافه')
  })
  it('search key folds آ so partial typing matches', () => {
    expect(searchKey('آیس لته').includes(searchKey('ایس'))).toBe(true)
  })
  it('converts digits both ways', () => {
    expect(toLatinDigits('۱۲۳٤٥')).toBe('12345')
    expect(toFaDigits('50/50')).toBe('۵۰/۵۰')
  })
})

describe('formatting', () => {
  it('formats Toman prices with Persian digits and separators', () => {
    const p = formatPrice(125000)!
    expect(toLatinDigits(p).replace(/[^0-9]/g, '')).toBe('125000')
    expect(p).toMatch(/[۰-۹]/)
  })
  it('hides missing or zero prices rather than printing 0', () => {
    expect(formatPrice(null)).toBeNull()
    expect(formatPrice(0)).toBeNull()
  })
  it('formats durations', () => {
    expect(formatDuration(83_000)).toBe('۱:۲۳')
    expect(formatDuration(5_400)).toBe('۰:۰۵')
  })
  it('reading time is at least a minute', () => {
    expect(readingMinutes('یک دو سه')).toBe(1)
    expect(readingMinutes(Array(1000).fill('واژه').join(' '))).toBe(5)
  })
})

describe('slugify', () => {
  it('keeps Persian letters, hyphenates spaces, strips punctuation', () => {
    expect(slugify('آیس لته!')).toBe('آیس-لته')
    expect(slugify('Iced  Latte (Classic)')).toBe('iced-latte-classic')
  })
})
