import 'server-only'
import { characterSrc } from '@abi/contracts/members'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { holds } from '@/modules/identity/keys'
import { givenOf, loadPerks, signGrant, standingFor, stillBlocking } from '@/modules/members/card'
import { cleanTags } from '@/modules/members/crm'
import { giftsWaiting } from '@/modules/members/ranks'
import { photoUrl, type PhotoDoc } from '@/modules/members/server'
import type { Staff } from '../../session'

/** A card found at the till: whose it is, where it stands, and the short-lived grant to stamp it. */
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
  /** what the card's rank gives, to honour at the till */
  perks: string[]
  /** rank gifts reached and not yet handed over */
  gifts: { tier: number; rank: string; gift: string }[]
  /** «خط صندوق» and the café's labels, written in «دفتر مهمان‌ها» */
  line: string
  tags: string[]
  /** the guest's file, for someone who also holds «دفتر مهمان‌ها» */
  file: number | null
}

export type MemberDoc = { id: number; name?: string | null; memberNo?: number | null; status?: string | null; avatar?: string | null; photo?: PhotoDoc; staffNote?: string | null; tags?: unknown }

export async function cardOf(id: number): Promise<MemberDoc | null> {
  const payload = await getPayloadClient()
  const m = (await payload.findByID({ collection: 'members', id, depth: 1, overrideAccess: true }).catch(() => null)) as MemberDoc | null
  return m?.status === 'active' ? m : null
}

/** Whose card it is and where it stands, as the desk shows it to this person. */
export async function foundCard(m: MemberDoc, staff: Staff): Promise<FoundCard> {
  const [{ standing, rules, docs, gate }, perks, given] = await Promise.all([standingFor(m.id), loadPerks(), givenOf(m.id)])
  const day = tehranDate()
  const today = docs.filter((d) => d.day === day && d.reason === 'order' && !d.reversedBy).length
  return {
    grant: signGrant(m.id),
    name: m.name || 'بی‌نام',
    face: photoUrl(m.photo) ?? characterSrc(m.avatar, 'idle'),
    isPhoto: Boolean(photoUrl(m.photo)),
    no: m.memberNo ?? null,
    tier: standing.tier,
    seat: standing.seat,
    seats: rules.nahangSeats,
    held: standing.held,
    today,
    cap: rules.dailyStamps,
    rate: rules.tomansPerPoint,
    blocked: stillBlocking(standing, gate),
    perks: perks[standing.tier]?.perks ?? [],
    gifts: giftsWaiting(standing.tier, perks, given),
    line: m.staffNote ?? '',
    tags: cleanTags(m.tags),
    file: holds(staff, 'guests') ? m.id : null,
  }
}

/** The card opened from the guest's file («مهر فاکتور این مهمان»): only for someone who may open that file. */
export async function cardOfGuest(raw: string | undefined, staff: Staff): Promise<FoundCard | null> {
  if (!raw || !/^\d{1,9}$/.test(raw) || !holds(staff, 'guests')) return null
  const m = await cardOf(Number(raw))
  return m ? foundCard(m, staff) : null
}
