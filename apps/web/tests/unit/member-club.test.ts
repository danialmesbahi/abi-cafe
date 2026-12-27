import { describe, expect, it } from 'vitest'
import { fromJalali } from '@/lib/jalali'
import { billPlan, clubOf, clubRules, rungLines } from '@/modules/members/club'
import { DEFAULT_RULES, cleanRules, earnedTier, keepLineOf, keepOf, rulesProblem } from '@/modules/members/ranks'

const r = DEFAULT_RULES
const j = (jm: number, jd: number, jy = 1405) => fromJalali({ jy, jm, jd })

describe('the keep line', () => {
  it('is the entry line by default, and a share of it when the manager lowers it', () => {
    expect([1, 2, 3].map((t) => keepLineOf(r, t))).toEqual([100, 300, 800])
    expect([1, 2, 3].map((t) => keepLineOf({ ...r, keepPercent: 70 }, t))).toEqual([70, 210, 560])
    expect(keepLineOf({ ...r, maddAt: 15, keepPercent: 50 }, 1)).toBe(8)
  })
  it('is stored like every other number and never stands above the entry line', () => {
    expect(cleanRules({ keepPercent: 80 }).keepPercent).toBe(80)
    expect(cleanRules({}).keepPercent).toBe(100)
    expect(rulesProblem({ ...r, keepPercent: 101 })).toBeTruthy()
    expect(rulesProblem({ ...r, keepPercent: 60 })).toBeNull()
  })
  it('holds a league that the entry line alone would drop', () => {
    const lines = [
      { day: j(3, 1), points: 40 },
      { day: j(5, 1), points: 60 },
    ]
    const today = j(6, 15)
    expect(earnedTier(lines, r, today)).toBe(0)
    expect(earnedTier(lines, { ...r, keepPercent: 60 }, today)).toBe(1)
  })
  it('is what the page measures «safe» against', () => {
    const late = [{ day: '2026-09-01', points: 50 }]
    expect(keepOf(late, r, { tier: 1, seat: null }, '2026-11-08')).toEqual({ kind: 'come', by: '2026-11-21' })
    expect(keepOf(late, { ...r, keepPercent: 50 }, { tier: 1, seat: null }, '2026-11-08')).toEqual({ kind: 'safe', over: 0 })
  })
})

describe('the club table', () => {
  it('gives each lined league an entry and a keep line, and none to موج and نهنگ', () => {
    const club = clubOf({ ...r, keepPercent: 70 }, { 1: { gift: 'یک کیک', perks: ['آب رایگان'] } })
    expect(club.map((c) => c.enter)).toEqual([null, 100, 300, 800, null])
    expect(club.map((c) => c.keep)).toEqual([null, 70, 210, 560, null])
    expect(club[1]).toMatchObject({ name: 'مد', gift: 'یک کیک', perks: ['آب رایگان'] })
    expect(club[2]).toMatchObject({ gift: '', perks: [] })
  })
  it('says the keep line only when it differs from the entry line', () => {
    expect(rungLines(clubOf(r, {})[1]!, r).keep).toBe('ماندن با همین خط')
    const low = { ...r, keepPercent: 70 }
    expect(rungLines(clubOf(low, {})[1]!, low).keep).toBe('ماندن با ۷۰ صدف')
    expect(rungLines(clubOf(r, {})[0]!, r).keep).toBe('هیچ‌وقت نمی‌افتد')
  })
  it('writes five rules with the manager’s numbers in them', () => {
    const rules = clubRules({ ...r, keepPercent: 70 }, true)
    expect(rules.map((x) => x.key)).toEqual(['earn', 'up', 'keep', 'down', 'nahang'])
    expect(rules[1]!.line).toContain('کارهای آن لیگ')
    expect(rules[2]!.line).toContain('۷۰ درصد')
    expect(rules[3]!.line).toContain('۳۰ روز')
    expect(clubRules(r, false)[1]!.line).not.toContain('کارهای')
  })
  it('reckons one bill and how many such bills open each league', () => {
    expect(billPlan(500_000, r)).toEqual({ points: 50, visits: [{ tier: 1, times: 2 }, { tier: 2, times: 6 }, { tier: 3, times: 16 }] })
    expect(billPlan(5_000, r).points).toBe(0)
  })
})
