import { describe, expect, it } from 'vitest'
import { haystack, matchScore } from '../../src/lib/soundsLike'

const latte = haystack('لته کلاسیک', 'Classic Latte', 'latte')
const chai = haystack('چای کرک')
const capp = haystack('کاپوچینو')
const iced = haystack('آیس‌لته')
const almond = haystack('شیر', 'بادام')
const coffee = haystack('قهوه ترک')

describe('the counter finds a name however it is typed', () => {
  it('in Persian, with or without the vowel', () => {
    expect(matchScore(latte, 'لته')).toBe(2)
    expect(matchScore(latte, 'لاته')).toBe(1)
    expect(matchScore(iced, 'لته')).toBe(2)
  })
  it('in English, from the Latin name', () => {
    expect(matchScore(latte, 'Latte')).toBe(2)
    expect(matchScore(latte, 'classic')).toBe(2)
  })
  it('in Finglish, by how it sounds', () => {
    expect(matchScore(chai, 'chai')).toBe(1)
    expect(matchScore(chai, 'chay karak')).toBe(1)
    expect(matchScore(capp, 'cappuccino')).toBe(1)
    expect(matchScore(capp, 'kapuchino')).toBe(1)
    expect(matchScore(almond, 'badam')).toBe(1)
    expect(matchScore(coffee, 'ghahve')).toBe(1)
    expect(matchScore(coffee, 'qahve tork')).toBe(1)
  })
  it('and does not match what only shares a letter', () => {
    expect(matchScore(chai, 'latte')).toBe(0)
    expect(matchScore(latte, 'chai')).toBe(0)
    expect(matchScore(capp, 'shir')).toBe(0)
    expect(matchScore(haystack('هات چاکلت', 'Hot chocolate'), 'chai')).toBe(0)
  })
})
