import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { holds } from '@/modules/identity/keys'
import { loadMissions, loadRules, passFor, type Pass } from '@/modules/members/card'
import type { CardRules, MissionsByRank } from '@/modules/members/ranks'
import type { Staff } from '../../session'

export interface Stamp {
  id: number
  name: string
  no: number | null
  amount: number
  points: number
  at: string
  undone: boolean
}

export interface PointsBoard {
  stamps: Stamp[]
  rules: CardRules
  missions: MissionsByRank
  /** guests waiting for a printed card */
  prints: { id: number; name: string; no: number | null; at: string; pass: Pass | null }[]
  /** may this person change «قواعد کارت آبی»? */
  canRule: boolean
}

type Doc = { id: number; points: number; orderAmount?: number | null; createdAt: string; reversedBy?: unknown; member?: { name?: string | null; memberNo?: number | null } | number | null }

/** Today's stamps, newest on top of the spike. A stamp undone stays on it, struck through. */
export async function getPointsBoard(staff: Staff): Promise<PointsBoard> {
  const payload = await getPayloadClient()
  const [{ docs }, rules, asked, missions] = await Promise.all([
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
  ])
  const stamps = (docs as unknown as Doc[]).map((d) => {
    const m = d.member && typeof d.member === 'object' ? d.member : null
    return { id: d.id, name: m?.name || 'بی‌نام', no: m?.memberNo ?? null, amount: d.orderAmount ?? 0, points: d.points, at: d.createdAt, undone: Boolean(d.reversedBy) }
  })
  // what goes on the card's back
  const prints = await Promise.all(
    asked.docs.map(async (p) => {
      const m = p.member && typeof p.member === 'object' ? p.member : null
      return { id: p.id, name: m?.name || 'بی‌نام', no: m?.memberNo ?? null, at: p.createdAt, pass: m ? await passFor(m.id) : null }
    }),
  )
  return { stamps, rules, missions, prints, canRule: holds(staff, 'settings') }
}
