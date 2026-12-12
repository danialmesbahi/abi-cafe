'use server'

import { characterSrc, normalizeCardCode, parseToman } from '@abi/contracts/members'
import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa, formatNumber, toFaDigits } from '@/lib/persian'
import { rateLimit } from '@/lib/security'
import { tehranDate } from '@/lib/tehran'
import { findByCode, openGrant, renewCode, signGrant, standingFor, stillBlocking } from '@/modules/members/card'
import { DEFAULT_RULES, RANKS, cleanMissions, memberNoLabel, rulesProblem, type CardRules, type MissionsByRank } from '@/modules/members/ranks'
import { photoUrl, type PhotoDoc } from '@/modules/members/server'
import { actor, logRoom, say, type Done } from '../server'

export interface FoundCard {
  grant: string
  name: string
  /** the face to check against the person at the till */
  face: string
  isPhoto: boolean
  no: number | null
  tier: number
  seat: number | null
  seats: number
  held: number
  today: number
  cap: number
  rate: number
  /** the missions still standing between this card and its next rank */
  blocked: { rank: string; missions: string[] } | null
}

type MemberDoc = { id: number; name?: string | null; memberNo?: number | null; status?: string | null; avatar?: string | null; photo?: PhotoDoc }

async function cardOf(id: number): Promise<MemberDoc | null> {
  const payload = await getPayloadClient()
  const m = (await payload.findByID({ collection: 'members', id, depth: 1, overrideAccess: true }).catch(() => null)) as MemberDoc | null
  return m?.status === 'active' ? m : null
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
    const { standing, rules, docs, gate } = await standingFor(m.id)
    const day = tehranDate()
    const today = docs.filter((d) => d.day === day && d.reason === 'order' && !d.reversedBy).length
    return {
      ok: true,
      card: { grant: signGrant(m.id), name: m.name || 'بی‌نام', face: photoUrl(m.photo) ?? characterSrc(m.avatar, 'idle'), isPhoto: Boolean(photoUrl(m.photo)), no: m.memberNo ?? null, tier: standing.tier, seat: standing.seat, seats: rules.nahangSeats, held: standing.held, today, cap: rules.dailyStamps, rate: rules.tomansPerPoint, blocked: stillBlocking(standing, gate) },
    }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

const slotClash = (e: unknown) => (e as { data?: { errors?: { path?: string }[] } })?.data?.errors?.some((x) => x.path === 'daySlot') ?? false

/** One stamp: the collection works out the points and holds the day's cap (see `MemberPoints`). */
export async function stampAction(grant: string, rawAmount: string): Promise<Done<{ id: number; points: number; rose: string | null }>> {
  try {
    const me = await actor('points')
    const memberId = openGrant(grant)
    if (!memberId) return { ok: false, error: 'وقت این کارت گذشت. کد را دوباره بخوان.' }
    const amount = parseToman(String(rawAmount ?? ''))
    if (!amount) return { ok: false, error: 'مبلغ سفارش را بنویس.' }
    const m = await cardOf(memberId)
    if (!m) return { ok: false, error: 'این کارت بسته شده.' }
    const payload = await getPayloadClient()
    // a second tap on the same bill
    const twin = await payload.count({
      collection: 'member-points',
      where: { and: [{ member: { equals: memberId } }, { orderAmount: { equals: amount } }, { reversedBy: { exists: false } }, { createdAt: { greater_than: new Date(Date.now() - 20_000).toISOString() } }] },
      overrideAccess: true,
    })
    if (twin.totalDocs) return { ok: false, error: 'همین الان همین مبلغ مهر خورد.' }

    const before = (await standingFor(memberId)).standing.tier
    for (let attempt = 0; ; attempt++) {
      try {
        const doc = await payload.create({
          collection: 'member-points',
          data: { member: memberId, orderAmount: amount, reason: 'order' } as never,
          user: me,
          overrideAccess: false,
          depth: 0,
        })
        const after = (await standingFor(memberId)).standing.tier
        await logRoom('points', `مهر کارت ${memberNoLabel(m.memberNo ?? 0)}: ${formatNumber(doc.points)} امتیاز برای ${formatNumber(amount)} تومان`, me)
        revalidatePath('/counter/points')
        return { ok: true, id: doc.id as number, points: doc.points, rose: after > before ? RANKS[after]!.name : null }
      } catch (e) {
        // two tills at once: the slot was taken a moment ago, so count again
        if (attempt >= 2 || !slotClash(e)) throw e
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
}

export async function saveRulesAction(raw: Record<string, string>, rawMissions: MissionsByRank): Promise<Done> {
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
    await payload.updateGlobal({ slug: 'card-rules', data: { ...rules, missions } as never, user: me, overrideAccess: false, depth: 0 })
    await logRoom('points', 'قواعد کارت آبی عوض شد', me)
    revalidatePath('/counter/points')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
