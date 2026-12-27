import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { holds } from '@/modules/identity/keys'
import { loadMissions, loadPerks, loadRules, passFor, type Pass } from '@/modules/members/card'
import type { CardRules, MissionsByRank, PerksByRank } from '@/modules/members/ranks'
import type { Staff } from '../../session'

export interface Stamp {
  id: number
  name: string
  no: number | null
  amount: number
  /** the printed bill's number, when it was written */
  billNo: string | null
  points: number
  at: string
  undone: boolean
}

/** One gift or manual correction, in «هدیه و اصلاح دستی». */
export interface ManualLine {
  id: number
  name: string
  no: number | null
  points: number
  reason: 'gift' | 'correction'
  note: string
  by: string
  at: string
  undone: boolean
}

export interface PointsBoard {
  stamps: Stamp[]
  rules: CardRules
  missions: MissionsByRank
  perks: PerksByRank
  /** guests waiting for a printed card */
  prints: { id: number; name: string; no: number | null; at: string; pass: Pass | null }[]
  /** may this person change «قواعد کارت آبی» and give gifts? */
  canRule: boolean
  /** the latest gifts and manual corrections (only for «تنظیمات کافه») */
  manual: ManualLine[]
}

type ManualDoc = { id: number; points: number; reason: string; note?: string | null; createdAt: string; reversedBy?: unknown; member?: { name?: string | null; memberNo?: number | null } | number | null; staff?: { name?: string | null } | number | null }

async function manualLines(staff: Staff): Promise<ManualLine[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'member-points',
    where: { and: [{ reason: { in: ['gift', 'correction'] } }, { reverses: { exists: false } }] },
    sort: '-createdAt',
    limit: 30,
    depth: 1,
    user: staff,
    overrideAccess: false,
  })
  return (docs as unknown as ManualDoc[]).map((d) => {
    const m = d.member && typeof d.member === 'object' ? d.member : null
    const by = d.staff && typeof d.staff === 'object' ? (d.staff.name ?? '').trim().split(/\s+/)[0] || '' : ''
    return { id: d.id, name: m?.name || 'بی‌نام', no: m?.memberNo ?? null, points: d.points, reason: d.reason === 'gift' ? 'gift' : 'correction', note: d.note ?? '', by, at: d.createdAt, undone: Boolean(d.reversedBy) }
  })
}

type Doc = { id: number; points: number; orderAmount?: number | null; billNo?: string | null; createdAt: string; reversedBy?: unknown; member?: { name?: string | null; memberNo?: number | null } | number | null }

/** Today's stamps, newest on top of the spike. A stamp undone stays on it, struck through. */
export async function getPointsBoard(staff: Staff): Promise<PointsBoard> {
  const payload = await getPayloadClient()
  const [{ docs }, rules, asked, missions, perks] = await Promise.all([
    payload.find({
      collection: 'member-points',
      where: { and: [{ day: { equals: tehranDate() } }, { reason: { equals: 'order' } }] },
      sort: '-createdAt',
      limit: 400,
      depth: 1,
      user: staff,
      overrideAccess: false,
    }),
    loadRules(),
    payload.find({ collection: 'member-print-requests', where: { status: { equals: 'open' } }, sort: 'createdAt', limit: 200, depth: 1, user: staff, overrideAccess: false }),
    loadMissions(),
    loadPerks(),
  ])
  const stamps = (docs as unknown as Doc[]).map((d) => {
    const m = d.member && typeof d.member === 'object' ? d.member : null
    return { id: d.id, name: m?.name || 'بی‌نام', no: m?.memberNo ?? null, amount: d.orderAmount ?? 0, billNo: d.billNo ?? null, points: d.points, at: d.createdAt, undone: Boolean(d.reversedBy) }
  })
  // what goes on the card's back
  const prints = await Promise.all(
    asked.docs.map(async (p) => {
      const m = p.member && typeof p.member === 'object' ? p.member : null
      return { id: p.id, name: m?.name || 'بی‌نام', no: m?.memberNo ?? null, at: p.createdAt, pass: m ? await passFor(m.id) : null }
    }),
  )
  const canRule = holds(staff, 'settings')
  return { stamps, rules, missions, perks, prints, canRule, manual: canRule ? await manualLines(staff) : [] }
}
