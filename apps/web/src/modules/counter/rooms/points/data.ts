import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { holds } from '@/modules/identity/keys'
import { loadRules } from '@/modules/members/card'
import type { CardRules } from '@/modules/members/ranks'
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
  /** may this person change «قواعد کارت آبی»? */
  canRule: boolean
}

type Doc = { id: number; points: number; orderAmount?: number | null; createdAt: string; reversedBy?: unknown; member?: { name?: string | null; memberNo?: number | null } | number | null }

/** Today's stamps, newest on top of the spike. A stamp undone stays on it, struck through. */
export async function getPointsBoard(staff: Staff): Promise<PointsBoard> {
  const payload = await getPayloadClient()
  const [{ docs }, rules] = await Promise.all([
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
  ])
  const stamps = (docs as unknown as Doc[]).map((d) => {
    const m = d.member && typeof d.member === 'object' ? d.member : null
    return { id: d.id, name: m?.name || 'بی‌نام', no: m?.memberNo ?? null, amount: d.orderAmount ?? 0, points: d.points, at: d.createdAt, undone: Boolean(d.reversedBy) }
  })
  return { stamps, rules, canRule: holds(staff, 'settings') }
}
