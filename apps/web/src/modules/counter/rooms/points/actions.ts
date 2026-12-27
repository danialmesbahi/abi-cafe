'use server'

import { MANUAL_POINTS_MAX, POINTS_NOTE_MAX, normalizeBillNo, normalizeCardCode, parseMemberNo, parseToman } from '@abi/contracts/members'
import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa, formatNumber, toFaDigits } from '@/lib/persian'
import { rateLimit } from '@/lib/security'
import { tehranDate } from '@/lib/tehran'
import { findByCode, givenOf, loadPerks, openGrant, renewCode, standingFor } from '@/modules/members/card'
import { DEFAULT_RULES, RANKS, cleanMissions, cleanPerks, giftsWaiting, memberNoLabel, rulesProblem, type CardRules, type MissionsByRank, type PerksByRank } from '@/modules/members/ranks'
import { actor, logRoom, say, type Done } from '../server'
import { cardOf, foundCard, type FoundCard } from './found'

/** A rank's gift handed over at the till: kept on the card, so it is never given twice. */
export async function giveRankGiftAction(grant: string, tier: number): Promise<Done> {
  try {
    const me = await actor('points')
    const memberId = openGrant(grant)
    if (!memberId) return { ok: false, error: 'وقت این کارت گذشت. کد را دوباره بخوان.' }
    const m = await cardOf(memberId)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    const [{ standing }, perks, given] = await Promise.all([standingFor(memberId), loadPerks(), givenOf(memberId)])
    const gift = giftsWaiting(standing.tier, perks, given).find((g) => g.tier === tier)
    if (!gift) return { ok: false, error: 'این هدیه قبلاً داده شده.' }
    const payload = await getPayloadClient()
    await payload.update({ collection: 'members', id: memberId, data: { rankGifts: [...given, { tier, at: new Date().toISOString(), by: me.id }] } as never, user: me, overrideAccess: false, depth: 0 })
    await logRoom('points', `هدیه ${gift.rank} به کارت ${memberNoLabel(m.memberNo ?? 0)} داده شد («${gift.gift}»)`, me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The cashier reads a code off a guest's phone or printed card: whose card is it, and where does it stand? */
export async function findCardAction(raw: string): Promise<Done<{ card: FoundCard }>> {
  try {
    const me = await actor('points')
    // a till may look up a card every couple of seconds, not walk the numbers
    if (!rateLimit(`points-find:${me.id}`, 30, 60_000).ok) return { ok: false, error: 'کمی صبر کن و دوباره امتحان کن.' }
    const code = normalizeCardCode(String(raw ?? ''))
    if (!code) return { ok: false, error: 'کد کارت هشت رقم است.' }
    const id = await findByCode(code)
    if (id === null) return { ok: false, error: 'این کد به کارتی نخورد. شاید کارت کد تازه گرفته.' }
    const m = await cardOf(id)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    return { ok: true, card: await foundCard(m, me) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/**
 * «هدیه و اصلاح دستی» finds a card by its code or, since the guest need not be at the till, by its
 * membership number. Only with the «تنظیمات کافه» key, like the gift itself.
 */
export async function findManualCardAction(raw: string): Promise<Done<{ card: FoundCard }>> {
  try {
    const me = await actor('settings')
    if (!rateLimit(`points-manual-find:${me.id}`, 30, 60_000).ok) return { ok: false, error: 'کمی صبر کن و دوباره امتحان کن.' }
    const text = String(raw ?? '')
    const code = normalizeCardCode(text)
    let id: number | null = null
    if (code) id = await findByCode(code)
    else {
      const no = parseMemberNo(text)
      if (!no) return { ok: false, error: 'کد هشت‌رقمی کارت یا شماره عضویت را بنویس.' }
      const payload = await getPayloadClient()
      const { docs } = await payload.find({ collection: 'members', where: { memberNo: { equals: no } }, limit: 1, depth: 0, user: me, overrideAccess: false })
      id = (docs[0]?.id as number | undefined) ?? null
    }
    if (id === null) return { ok: false, error: code ? 'این کد به کارتی نخورد.' : 'کارتی با این شماره عضویت نیست.' }
    const m = await cardOf(id)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    return { ok: true, card: await foundCard(m, me) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/**
 * A gift (always more) or a manual correction (more or less), with a line the guest reads in their
 * history. The collection holds the rules again (`stampRules`); this only refuses what would make
 * the card's points in the window go below zero.
 */
export async function manualPointsAction(grant: string, kind: 'gift' | 'correction', points: number, rawNote: string): Promise<Done<{ id: number; tier: string | null; card: FoundCard }>> {
  try {
    const me = await actor('settings')
    const memberId = openGrant(grant)
    if (!memberId) return { ok: false, error: 'وقت این کارت گذشت. کارت را دوباره پیدا کن.' }
    if (kind !== 'gift' && kind !== 'correction') return { ok: false, error: 'هدیه یا اصلاح؟' }
    const n = Number(points)
    if (!Number.isInteger(n) || n === 0 || Math.abs(n) > MANUAL_POINTS_MAX) return { ok: false, error: `تعداد صدف باید بین ۱ و ${formatNumber(MANUAL_POINTS_MAX)} باشد.` }
    if (kind === 'gift' && n < 0) return { ok: false, error: 'هدیه کم نمی‌کند؛ برای کم کردن «اصلاح» را بزن.' }
    const note = cleanFa(String(rawNote ?? '')).trim()
    if (!note) return { ok: false, error: 'یک خط بنویس که چرا؛ مهمان آن را در تاریخچه‌اش می‌بیند.' }
    if (note.length > POINTS_NOTE_MAX) return { ok: false, error: `نوشته حداکثر ${formatNumber(POINTS_NOTE_MAX)} حرف است.` }
    const m = await cardOf(memberId)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    const before = (await standingFor(memberId)).standing
    if (n < 0 && before.held + n < 0) return { ok: false, error: `این کارت در بازه فقط ${formatNumber(before.held)} صدف دارد.` }
    const payload = await getPayloadClient()
    const doc = await payload.create({ collection: 'member-points', data: { member: memberId, points: n, reason: kind, note } as never, user: me, overrideAccess: false, depth: 0 })
    const after = (await standingFor(memberId)).standing.tier
    const label = memberNoLabel(m.memberNo ?? 0)
    await logRoom('points', `${kind === 'gift' ? 'هدیه' : 'اصلاح دستی'} کارت ${label}: ${n > 0 ? '+' : '−'}${formatNumber(Math.abs(n))} صدف («${note}»)`, me)
    revalidatePath('/counter/points')
    return { ok: true, id: doc.id as number, tier: after !== before.tier ? RANKS[after]!.name : null, card: await foundCard(m, me) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A manual line taken back, on any day: a new line against it, like a stamp's undoing. */
export async function undoManualAction(id: number): Promise<Done> {
  try {
    const me = await actor('settings')
    const payload = await getPayloadClient()
    await payload.create({ collection: 'member-points', data: { reverses: id, reason: 'correction' } as never, user: me, overrideAccess: false, depth: 0 })
    await logRoom('points', `برگشت خط دستی شماره ${toFaDigits(id)}`, me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

const clash = (e: unknown, field: 'daySlot' | 'billSlot') => (e as { data?: { errors?: { path?: string }[] } })?.data?.errors?.some((x) => x.path === field) ?? false

/**
 * One bill stamped: the collection works out the points, holds the day's cap and refuses a bill
 * already stamped (see `MemberPoints`). The bill's number is optional; a till may not print one.
 */
export async function stampAction(grant: string, rawAmount: string, rawBill = ''): Promise<Done<{ id: number; points: number; billNo: string | null; rose: string | null }>> {
  try {
    const me = await actor('points')
    const memberId = openGrant(grant)
    if (!memberId) return { ok: false, error: 'وقت این کارت گذشت. کد را دوباره بخوان.' }
    const amount = parseToman(String(rawAmount ?? ''))
    if (!amount) return { ok: false, error: 'مبلغ فاکتور را بنویس.' }
    const typed = String(rawBill ?? '').trim()
    const billNo = typed ? normalizeBillNo(typed) : null
    if (typed && !billNo) return { ok: false, error: 'شماره فاکتور فقط عدد و حرف انگلیسی است.' }
    const m = await cardOf(memberId)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    const payload = await getPayloadClient()
    // a second tap on the same bill (one with its own number is held by the number)
    const twin = await payload.count({
      collection: 'member-points',
      where: { and: [{ member: { equals: memberId } }, { orderAmount: { equals: amount } }, { reversedBy: { exists: false } }, { createdAt: { greater_than: new Date(Date.now() - 20_000).toISOString() } }] },
      overrideAccess: true,
    })
    if (!billNo && twin.totalDocs) return { ok: false, error: 'همین الان همین مبلغ مهر خورد.' }

    const before = (await standingFor(memberId)).standing.tier
    for (let attempt = 0; ; attempt++) {
      try {
        const doc = await payload.create({
          collection: 'member-points',
          data: { member: memberId, orderAmount: amount, reason: 'order', ...(billNo ? { billNo } : {}) } as never,
          user: me,
          overrideAccess: false,
          depth: 0,
        })
        const after = (await standingFor(memberId)).standing.tier
        await logRoom('points', `مهر کارت ${memberNoLabel(m.memberNo ?? 0)}: ${formatNumber(doc.points)} صدف برای ${formatNumber(amount)} تومان${billNo ? `، فاکتور ${toFaDigits(billNo)}` : ''}`, me)
        revalidatePath('/counter/points')
        return { ok: true, id: doc.id as number, points: doc.points, billNo, rose: after > before ? RANKS[after]!.name : null }
      } catch (e) {
        if (clash(e, 'billSlot')) return { ok: false, error: `فاکتور ${toFaDigits(billNo ?? '')} همین الان مهر خورد.` }
        // two tills at once: the day's slot was taken a moment ago, so count again
        if (attempt >= 2 || !clash(e, 'daySlot')) throw e
      }
    }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A mistake is undone by a new line against the old one, never by erasing it. */
export async function undoStampAction(id: number): Promise<Done> {
  try {
    const me = await actor('points')
    const payload = await getPayloadClient()
    await payload.create({ collection: 'member-points', data: { reverses: id, reason: 'correction' } as never, user: me, overrideAccess: false, depth: 0 })
    await logRoom('points', `برگشت مهر شماره ${toFaDigits(id)}`, me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A card reported lost: a new code for it, the old one (and any printed copy) stops working. */
export async function renewCardAction(grant: string): Promise<Done> {
  try {
    const me = await actor('points')
    const memberId = openGrant(grant)
    if (!memberId) return { ok: false, error: 'وقت این کارت گذشت. کد را دوباره بخوان.' }
    const m = await cardOf(memberId)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    await renewCode(memberId, me)
    await logRoom('points', `کد تازه برای کارت ${memberNoLabel(m.memberNo ?? 0)}`, me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The printed card went to the guest: the request leaves the list. */
export async function printDoneAction(id: number): Promise<Done> {
  try {
    const me = await actor('points')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'member-print-requests', id, data: { status: 'done' }, user: me, overrideAccess: false, depth: 0 })
    await logRoom('points', `کارت چاپی انجام شد (درخواست ${toFaDigits(id)})`, me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The limits of each number the manager can write (the ranks' lines are checked against each other too). */
const RULE_LIMITS: Record<keyof CardRules, [number, number]> = {
  tomansPerPoint: [1_000, 10_000_000],
  dailyStamps: [1, 20],
  windowDays: [7, 730],
  maddAt: [1, 1_000_000],
  toofanAt: [1, 1_000_000],
  omghAt: [1, 1_000_000],
  nahangSeats: [1, 1_000],
  absenceDays: [7, 365],
  keepPercent: [10, 100],
}

export async function saveRulesAction(raw: Record<string, string>, rawMissions: MissionsByRank, rawPerks?: PerksByRank): Promise<Done> {
  try {
    const me = await actor('settings')
    const rules = { ...DEFAULT_RULES }
    for (const k of Object.keys(RULE_LIMITS) as (keyof CardRules)[]) {
      const n = parseToman(String(raw[k] ?? ''))
      const [min, max] = RULE_LIMITS[k]
      if (n === null || n < min || n > max) return { ok: false, error: `عددها باید بین ${formatNumber(min)} و ${formatNumber(max)} باشند.` }
      rules[k] = n
    }
    const problem = rulesProblem(rules)
    if (problem) return { ok: false, error: problem }
    const payload = await getPayloadClient()
    const missions = cleanMissions(Object.fromEntries(Object.entries(rawMissions ?? {}).map(([tier, list]) => [tier, (list ?? []).map((m) => ({ ...m, label: cleanFa(String(m.label ?? '')), reward: cleanFa(String(m.reward ?? '')), target: parseToman(String(m.target ?? '')) ?? 0 }))])))
    // each perk and gift is the manager's own words, cleaned like every stored Persian text
    const perks = cleanPerks(Object.fromEntries(Object.entries(rawPerks ?? {}).map(([tier, p]) => [tier, { gift: cleanFa(String(p?.gift ?? '')), perks: (Array.isArray(p?.perks) ? p.perks : []).map((x) => cleanFa(String(x ?? ''))) }])))
    await payload.updateGlobal({ slug: 'card-rules', data: { ...rules, missions, ...(rawPerks ? { perks } : {}) } as never, user: me, overrideAccess: false, depth: 0 })
    await logRoom('points', 'قواعد کارت آبی عوض شد', me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
