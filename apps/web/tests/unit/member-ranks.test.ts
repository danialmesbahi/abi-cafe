import { describe, expect, it } from 'vitest'
import { fromJalali } from '@/lib/jalali'
import { cardCodeKey, issueCardCode, newCardCode, openCardCode, sealCardCode } from '@/modules/members/cardCode'
import { DEFAULT_MISSIONS, DEFAULT_RULES, NAHANG, addDays, blockingMissions, cleanMissions, pathOf, rankEvents, riskOf, unlockedNow, cleanRules, dealSeats, downOf, earnedTier, keepOf, monthStatus, paceOf, pointsFor, pointsInWindow, rulesProblem, seatWindow, standingOf, visitsOf, type Line } from '@/modules/members/ranks'
import { cardQrPayload, normalizeCardCode, parseToman } from '@abi/contracts/members'
import { relDay } from '@/modules/members/components/memberDates'

// fixed lines, so these cases read the same whatever the proposed defaults become
const r = { ...DEFAULT_RULES, maddAt: 100, toofanAt: 300, omghAt: 800 }
const j = (jm: number, jd: number, jy = 1405) => fromJalali({ jy, jm, jd })
const stamp = (day: string, points: number): Line => ({ day, points })

describe('points of an order', () => {
  it('counts whole points only', () => {
    expect(pointsFor(329_000, r)).toBe(32)
    expect(pointsFor(9_999, r)).toBe(0)
  })
  it('reads an amount in any usual spelling', () => {
    expect(parseToman('۳۲۰٬۰۰۰')).toBe(320000)
    expect(parseToman('320,000')).toBe(320000)
    expect(parseToman('۱۲ ۵۰۰')).toBe(12500)
    expect(parseToman('12a')).toBeNull()
  })
})

describe('the rules', () => {
  it('falls back to the proposals for anything missing or broken', () => {
    expect(cleanRules({ tomansPerPoint: 5000, maddAt: -3, omghAt: null })).toEqual({ ...DEFAULT_RULES, tomansPerPoint: 5000 })
  })
  it('refuses lines out of order and a window under the absence', () => {
    expect(rulesProblem(r)).toBeNull()
    expect(rulesProblem({ ...r, toofanAt: 50 })).toBeTruthy()
    expect(rulesProblem({ ...r, windowDays: 20 })).toBeTruthy()
  })
})

describe('the window', () => {
  it('holds exactly the last windowDays', () => {
    const end = j(8, 17)
    expect(pointsInWindow([stamp(addDays(end, -89), 7), stamp(addDays(end, -90), 100)], r, end)).toBe(7)
  })
})

describe('going up', () => {
  it('rises the moment a line is met, and skips ranks when the points allow', () => {
    expect(earnedTier([stamp(j(7, 1), 99)], r, j(7, 1))).toBe(0)
    expect(earnedTier([stamp(j(7, 1), 99), stamp(j(7, 2), 1)], r, j(7, 2))).toBe(1)
    expect(earnedTier([stamp(j(7, 1), 900)], r, j(7, 1))).toBe(3)
  })
  it('is not lifted by a line of the future', () => {
    expect(earnedTier([stamp(j(7, 1), 150), stamp(j(7, 3), 400)], r, j(7, 2))).toBe(1)
  })
})

describe('coming down', () => {
  const big = [stamp(j(1, 10), 350)] // توفان in فروردین
  it('holds while the window still has the points, however long the absence', () => {
    expect(earnedTier(big, r, j(3, 20))).toBe(2)
  })
  it('falls one step per month once absent and under the line', () => {
    // the window empties in تیر: تیر ۱ is still inside 90 days, مرداد ۱ is not
    expect(earnedTier(big, r, j(4, 20))).toBe(2)
    expect(earnedTier(big, r, j(5, 1))).toBe(1)
    expect(earnedTier(big, r, j(5, 31))).toBe(1)
    expect(earnedTier(big, r, j(6, 1))).toBe(0)
    expect(earnedTier(big, r, j(12, 1))).toBe(0)
  })
  it('does not punish a guest who keeps coming, however little they spend', () => {
    const steady = [stamp(j(1, 10), 350), ...[2, 3, 4, 5, 6, 7].map((m) => stamp(j(m, 5), 1))]
    expect(earnedTier(steady, r, j(7, 20))).toBe(2)
  })
  it('counts a correction against the window', () => {
    expect(earnedTier([stamp(j(7, 1), 150), stamp(j(7, 2), -100)], r, j(7, 2))).toBe(1)
    expect(standingOf([stamp(j(7, 1), 150), stamp(j(7, 2), -100)], r, j(7, 2)).held).toBe(50)
  })
})

describe('the table of نهنگ', () => {
  const rows = [
    { member: 1, points: 900, no: 1 },
    { member: 2, points: 1200, no: 2 },
    { member: 3, points: 900, no: 3 },
    { member: 4, points: 799, no: 4 },
  ]
  it('seats by points over the line of عمق, older cards first on a tie', () => {
    expect([...dealSeats(rows, r)]).toEqual([[2, 1], [1, 2], [3, 3]])
  })
  it('has no more chairs than seats', () => {
    expect(dealSeats(rows, { ...r, nahangSeats: 1 }).size).toBe(1)
  })
  it('deals from the month that just closed', () => {
    expect(seatWindow(r, j(8, 17)).end).toBe(j(7, 30))
  })
  it('wears the rank whatever the ledger earned', () => {
    expect(standingOf([stamp(j(7, 1), 900)], r, j(8, 1), 12)).toMatchObject({ tier: NAHANG, seat: 12, next: null, drop: null })
  })
})

describe('what the card says', () => {
  it('shows what is left to the next rank', () => {
    expect(standingOf([stamp(j(7, 1), 150)], r, j(7, 2)).next).toEqual({ tier: 2, left: 150, fraction: 0.25 })
  })
  it('has no line after عمق', () => {
    expect(standingOf([stamp(j(7, 1), 900)], r, j(7, 2)).next).toBeNull()
  })
  it('warns only when the fall is near and real', () => {
    const big = [stamp(j(1, 10), 350)]
    expect(standingOf(big, r, j(4, 10)).drop).toBeNull() // more than two weeks to go
    expect(standingOf(big, r, j(4, 25)).drop).toEqual({ on: j(5, 1), inDays: 7 })
    expect(standingOf([...big, stamp(j(4, 24), 1)], r, j(4, 25)).drop).toBeNull() // came back
  })
})

describe('how often the guest comes', () => {
  // 2026-11-07 is a Saturday: a Tehran week starts there
  const sat = '2026-11-07'
  it('counts days with a bill, not bills', () => {
    const orders = [stamp(sat, 10), stamp(sat, 5), stamp(addDays(sat, 1), 8)]
    expect(visitsOf(orders, addDays(sat, 1))).toMatchObject({ month: 2 })
  })
  it('counts weeks in a row, and this week being empty so far does not break it', () => {
    const orders = [stamp(addDays(sat, -1), 5), stamp(addDays(sat, -8), 5), stamp(addDays(sat, -22), 5)]
    expect(visitsOf(orders, sat).streak).toBe(2)
    expect(visitsOf([...orders, stamp(sat, 3)], sat).streak).toBe(3)
    expect(visitsOf(orders, addDays(sat, 14)).streak).toBe(0)
  })
  it('splits this month by stamps of bills and all its points', () => {
    const orders = [stamp(j(8, 2), 30)]
    const lines = [...orders, stamp(j(8, 3), 20), stamp(j(7, 30), 99)]
    expect(monthStatus(lines, orders, j(8, 17))).toEqual({ jm: 8, stamps: 1, points: 50 })
  })
})

describe('the code that stays with a card', () => {
  it('is eight random digits', () => {
    expect(newCardCode()).toMatch(/^\d{8}$/)
    expect(new Set(Array.from({ length: 50 }, newCardCode)).size).toBeGreaterThan(45)
  })
  it('is found by its key and read only through its seal', () => {
    const { code, codeKey, codeSecret } = issueCardCode()
    expect(codeKey).toBe(cardCodeKey(code))
    expect(codeKey).not.toContain(code)
    expect(codeSecret).not.toContain(code)
    expect(openCardCode(codeSecret)).toBe(code)
  })
  it('refuses a damaged seal and a value from before codes were permanent', () => {
    const sealed = sealCardCode('12345678')
    // change one whole character of the body (the last one carries padding bits, and a fixed
    // replacement could happen to equal the original), so the seal is always really damaged
    const swap = sealed.at(-2) === 'A' ? 'B' : 'A'
    expect(openCardCode(`${sealed.slice(0, -2)}${swap}${sealed.at(-1)}`)).toBeNull()
    expect(openCardCode('Qk9hcmQtc2VjcmV0LWZyb20tYmVmb3Jl')).toBeNull()
    expect(openCardCode(null)).toBeNull()
  })
  it('reads what a cashier types and what a camera sees', () => {
    expect(normalizeCardCode('۱۲۳۴ ۵۶۷۸')).toBe('12345678')
    expect(normalizeCardCode(cardQrPayload('https://example.com', '12345678'))).toBe('12345678')
    expect(normalizeCardCode('1234567')).toBeNull()
    expect(normalizeCardCode('https://example.com/menu')).toBeNull()
  })
  it('puts no phone and no name in the QR', () => {
    expect(cardQrPayload('https://example.com', '12345678')).toBe('https://example.com/me#c=12345678')
  })
})

describe('what the page says about the road ahead', () => {
  it('estimates visits only from two visits or more', () => {
    expect(paceOf([{ day: '2026-11-01', points: 40 }], r, '2026-11-08', 100)).toBeNull()
    expect(paceOf([{ day: '2026-11-01', points: 40 }, { day: '2026-11-03', points: 20 }], r, '2026-11-08', 100)).toEqual({ perVisit: 30, visits: 4 })
  })
  it('counts two bills of one day as one visit, and ignores what left the window', () => {
    expect(paceOf([{ day: '2026-11-01', points: 10 }, { day: '2026-11-01', points: 30 }, { day: '2026-11-03', points: 40 }, { day: '2026-01-01', points: 900 }], r, '2026-11-08', 40)).toEqual({ perVisit: 40, visits: 1 })
  })
  it('says what holds the rank', () => {
    const today = '2026-11-08'
    expect(keepOf([], r, { tier: 0, seat: null }, today)).toEqual({ kind: 'floor' })
    expect(keepOf([], r, { tier: 4, seat: 3 }, today).kind).toBe('seat')
    expect(keepOf([{ day: '2026-11-01', points: 150 }], r, { tier: 1, seat: null }, today)).toEqual({ kind: 'safe', over: 50 })
    expect(keepOf([{ day: '2026-11-01', points: 50 }], r, { tier: 1, seat: null }, today).kind).toBe('seen')
    expect(keepOf([{ day: '2026-09-01', points: 50 }], r, { tier: 1, seat: null }, today)).toEqual({ kind: 'come', by: '2026-11-21' })
  })
})

describe('how the card goes down, in its own facts', () => {
  const today = '2026-11-08'
  it('says when the oldest صدف leave the window', () => {
    const lines = [stamp('2026-11-01', 150), stamp('2026-09-01', 30), stamp('2026-09-01', 20), stamp('2026-07-01', 900)]
    expect(downOf(lines, r, { tier: 1, seat: null }, today).fade).toEqual({ on: '2026-11-30', points: 50 })
    expect(downOf([], r, { tier: 0, seat: null }, today).fade).toBeNull()
  })
  it('has no check on موج and on a seat of نهنگ', () => {
    expect(downOf([stamp('2026-11-01', 50)], r, { tier: 0, seat: null }, today).check).toBeNull()
    expect(downOf([stamp('2026-11-01', 900)], r, { tier: 4, seat: 2 }, today).check).toBeNull()
  })
  it('names both checks of the 1st, and falls only when both fail', () => {
    expect(downOf([stamp('2026-09-01', 50)], r, { tier: 1, seat: null }, today).check).toEqual({ on: '2026-11-22', atClose: 50, line: 100, last: '2026-09-01', seen: false, comeFrom: today, comeBy: '2026-11-21', falls: true })
    const seen = downOf([stamp('2026-11-01', 50)], r, { tier: 1, seat: null }, today).check!
    expect([seen.seen, seen.atClose >= seen.line, seen.falls]).toEqual([true, false, false])
    const over = downOf([stamp('2026-09-01', 150)], r, { tier: 1, seat: null }, today).check!
    expect([over.seen, over.atClose >= over.line, over.falls]).toEqual([false, true, false])
  })
  it('asks for a stamp no earlier than counts for the 1st', () => {
    expect(downOf([stamp('2026-09-01', 50)], r, { tier: 1, seat: null }, '2026-11-22').check).toMatchObject({ on: '2026-12-22', comeFrom: '2026-11-23', comeBy: '2026-12-21', falls: true })
  })
})

describe('dates a guest reads', () => {
  it('speaks of the last week, and gives a date after it', () => {
    expect(relDay('2026-11-08', '2026-11-08')).toBe('امروز')
    expect(relDay('2026-11-07', '2026-11-08')).toBe('دیروز')
    expect(relDay('2026-11-05', '2026-11-08')).toBe('۳ روز پیش')
    expect(relDay('2026-10-20', '2026-11-08')).toBe('۲۸ مهر')
    expect(relDay('2025-10-20', '2026-11-08')).toBe('۲۸ مهر ۱۴۰۴')
  })
})

describe('a rank asks for its points and its missions', () => {
  const lines = [stamp('2026-11-01', 150)]
  const missions = cleanMissions({ 1: [{ kind: 'voice', on: true, target: 1 }, { kind: 'profile', on: false }, { kind: 'invite', on: true }] })
  const none = { weeks: 0, voice: 0, games: 0, profile: 0 }
  it('holds the card back when the points are there and the missions are not', () => {
    const open = unlockedNow(0, missions, none)
    expect(open).toBe(0)
    const st = standingOf(lines, r, '2026-11-08', null, open)
    expect(st.tier).toBe(0)
    expect(st.next).toMatchObject({ tier: 1, left: 0 })
  })
  it('lets it up when both are done', () => {
    const open = unlockedNow(0, missions, { ...none, voice: 1 })
    expect(open).toBeGreaterThanOrEqual(1)
    expect(standingOf(lines, r, '2026-11-08', null, open).tier).toBe(1)
  })
  it('never lets «به‌زودی» block anyone', () => {
    expect(blockingMissions(missions[1], { ...none, voice: 1 })).toEqual([])
  })
  it('does not let missions alone lift a rank', () => {
    expect(standingOf([stamp('2026-11-01', 10)], r, '2026-11-08', null, 4).tier).toBe(0)
  })
  it('keeps a rank open once its missions are done, even if a streak lapses', () => {
    expect(unlockedNow(2, DEFAULT_MISSIONS, none)).toBe(2)
  })
  it('gives no seat at the whale table without its missions, and moves no one else', () => {
    const big = [stamp('2026-10-20', 900)]
    expect(standingOf(big, r, '2026-11-08', 3, 3)).toMatchObject({ tier: 3, seat: null })
    expect(standingOf(big, r, '2026-11-08', 3, 4)).toMatchObject({ tier: 4, seat: 3 })
  })
})

describe('the road to the next rank', () => {
  const st = { held: 50, next: { tier: 1, left: 50, fraction: 0.5 } }
  const none = { weeks: 0, voice: 0, games: 0, profile: 0 }
  const list = cleanMissions({ 1: [{ kind: 'weeks', on: true, target: 4 }, { kind: 'voice', on: true }, { kind: 'games', on: true, target: 3 }, { kind: 'profile', on: true }, { kind: 'invite', on: true }] })[1]!
  it('weighs points and every countable mission the same, and leaves out «به‌زودی»', () => {
    const p = pathOf(st, r, 1, list, { ...none, profile: 1 })
    expect(p.percent).toBe(30) // (0.5 + 0 + 0 + 0 + 1) / 5
    expect(p.steps.find((s) => s.kind === 'invite')).toMatchObject({ soon: true, done: false })
  })
  it('puts what can be done now first and what is done last', () => {
    const p = pathOf(st, r, 1, list, { ...none, profile: 1 })
    expect(p.steps[0]!.kind).toBe('voice')
    expect(p.steps[1]!.kind).toBe('points')
    expect(p.steps.at(-1)!.kind).toBe('profile')
  })
  it('shows missions done earlier as done', () => {
    expect(pathOf(st, r, 1, list, none, true).steps.find((s) => s.kind === 'voice')).toMatchObject({ done: true })
  })
  it('has no road past the top', () => {
    expect(pathOf({ held: 900, next: null }, r, null, [], none)).toEqual({ to: null, percent: 100, steps: [] })
  })
  it('falls back to the defaults for anything broken', () => {
    expect(cleanMissions('nope')).toEqual(DEFAULT_MISSIONS)
    expect(cleanMissions({ 2: [{ kind: 'voice', target: 0, label: ' ' }] })[2]!.find((m) => m.kind === 'voice')).toEqual(DEFAULT_MISSIONS[2]!.find((m) => m.kind === 'voice'))
  })
  it('never makes a survey a mission', () => {
    expect(Object.values(DEFAULT_MISSIONS).flat().map((m) => m.kind as string)).not.toContain('survey')
  })
  it('names the risk with a date only when there is one', () => {
    expect(riskOf({ kind: 'safe', over: 3 }, '2026-11-08')).toEqual({ level: 'low', by: null })
    expect(riskOf({ kind: 'come', by: '2026-11-21' }, '2026-11-08')).toEqual({ level: 'high', by: '2026-11-21' })
    expect(riskOf({ kind: 'floor' }, '2026-11-08')).toBeNull()
  })
  it('finds the days a card changed rank, no higher than it has opened', () => {
    const e = [stamp('2026-11-01', 60), stamp('2026-11-03', 60)]
    expect(rankEvents(e, r, '2026-11-08')).toEqual([{ day: '2026-11-03', tier: 1, was: 0 }])
    expect(rankEvents(e, r, '2026-11-08', 0)).toEqual([])
  })
})
