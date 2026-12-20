import { describe, expect, it } from 'vitest'
import { PERKS_PER_RANK, PERK_LEN, RANKS, cleanGiven, cleanPerks, giftsWaiting, hasAnyPerk } from '@/modules/members/ranks'
import { parseMemberNo } from '@abi/contracts/members'

describe('perks of each rank', () => {
  it('start empty: nothing is promised until the manager writes it', () => {
    const p = cleanPerks(null)
    expect(Object.keys(p)).toHaveLength(RANKS.length)
    expect(hasAnyPerk(p)).toBe(false)
    expect(giftsWaiting(4, p, [])).toEqual([])
  })
  it('keep up to four short lines a rank, dropping empty and broken ones', () => {
    const long = 'ب'.repeat(PERK_LEN + 20)
    const p = cleanPerks({ 1: { gift: '  یک   نوشیدنی  ', perks: ['الف', '', 42, long, 'ج', 'د', 'ه'] }, 9: { gift: 'x' } })
    expect(p[1]!.gift).toBe('یک نوشیدنی')
    expect(p[1]!.perks).toHaveLength(PERKS_PER_RANK)
    expect(p[1]!.perks[1]).toHaveLength(PERK_LEN)
    expect(p[9]).toBeUndefined()
    expect(hasAnyPerk(p)).toBe(true)
  })
})

describe('rank gifts at the till', () => {
  const perks = cleanPerks({ 0: { gift: 'خوش‌آمد' }, 1: { gift: 'هدیه مد' }, 3: { gift: 'هدیه عمق' } })
  it('wait for every rank reached whose gift is written', () => {
    expect(giftsWaiting(0, perks, []).map((g) => g.tier)).toEqual([0])
    expect(giftsWaiting(3, perks, []).map((g) => g.tier)).toEqual([0, 1, 3])
    expect(giftsWaiting(3, perks, [])[1]).toEqual({ tier: 1, rank: 'مد', gift: 'هدیه مد' })
  })
  it('are given once, however often the card climbs back', () => {
    const given = cleanGiven([{ tier: 0, at: 'x', by: 1 }, { tier: 1, at: 'y', by: 2 }])
    expect(giftsWaiting(1, perks, given)).toEqual([])
    expect(giftsWaiting(3, perks, given).map((g) => g.tier)).toEqual([3])
  })
  it('ignores a broken record of what was given', () => {
    expect(cleanGiven('nope')).toEqual([])
    expect(cleanGiven([{ tier: 99 }, { tier: 'a' }, null, { tier: 2, at: 'z' }])).toEqual([{ tier: 2, at: 'z', by: null }])
  })
})

describe('finding a card by its membership number', () => {
  it('reads the number as staff type it', () => {
    expect(parseMemberNo('۷')).toBe(7)
    expect(parseMemberNo('عضو ۰۰۷')).toBe(7)
    expect(parseMemberNo(' 42 ')).toBe(42)
  })
  it('leaves eight digits to the card code, and refuses nonsense', () => {
    expect(parseMemberNo('12345678')).toBeNull()
    expect(parseMemberNo('0')).toBeNull()
    expect(parseMemberNo('abc')).toBeNull()
    expect(parseMemberNo('')).toBeNull()
  })
})
