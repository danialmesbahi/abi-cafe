import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'
import { holds } from '@/modules/identity/keys'
import type { Staff } from '../../session'

export type VoiceStatus = 'pending' | 'approved' | 'featured' | 'hidden' | 'rejected'
export interface BoothVoice {
  id: number
  title: string
  name: string
  mood: string
  theme: string
  durationMs: number
  peaks: number[]
  url: string
  consent: boolean
  status: VoiceStatus
  caption: string
  /** The photo the guest pinned to it (staff see it in colour, to judge it). */
  photo: string | null
  /** Whether that photo shows on the site (staff can hide it without losing it). */
  photoShown: boolean
  notes: string
  source: string
  at: string
  decidedAt: string | null
  /** Who made the last decision on it (when the reader may see staff names). */
  decidedBy: string | null
  stats: VoiceStats
}

/** What guests did with a tape on /voices (from the site's own cookieless events). */
export interface VoiceStats {
  /** Times it was started. */
  plays: number
  /** Different tabs that played it (a visit, not a person: there are no accounts). */
  listeners: number
  /** Times it was in front of a guest (the list or the recorder), once per visit. */
  seen: number
  lastPlayed: string | null
  /** Plays on each of the last 14 Tehran days, oldest first. */
  days: number[]
  /** How far listens got: how many were measured, their average (0–100), and how many reached the end. */
  reaches: number
  reachAvg: number | null
  finished: number
  /** Of the measured listens, the share still listening at each twentieth of the tape (1 at the start). */
  curve: number[]
}

const NO_STATS: VoiceStats = { plays: 0, listeners: 0, seen: 0, lastPlayed: null, days: Array(14).fill(0), reaches: 0, reachAvg: null, finished: 0, curve: [] }
const tehranDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' })

/** Every tape's numbers in one read of the events (the counts only ever leave the server). */
async function voiceStats(): Promise<Map<string, VoiceStats>> {
  const out = new Map<string, VoiceStats>()
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'analytics-events',
      overrideAccess: true,
      where: { and: [{ name: { in: ['voice_play', 'voice_seen', 'voice_reach'] } }, { createdAt: { greater_than: new Date(Date.now() - 365 * 864e5).toISOString() } }] },
      select: { name: true, props: true, sid: true, createdAt: true },
      sort: 'createdAt',
      pagination: false,
      limit: 100000,
      depth: 0,
    })
    const now = Date.now()
    const dayKeys = Array.from({ length: 14 }, (_, i) => tehranDay.format(now - (13 - i) * 864e5))
    const sids = new Map<string, Set<string>>()
    const reaches = new Map<string, number[]>()
    for (const e of res.docs) {
      const props = (e.props ?? {}) as Record<string, unknown>
      const id = props.id == null ? '' : String(props.id)
      if (!id) continue
      let s = out.get(id)
      if (!s) out.set(id, (s = { ...NO_STATS, days: Array(14).fill(0) }))
      if (e.name === 'voice_seen') s.seen++
      else if (e.name === 'voice_reach') {
        const r = Number(props.reach)
        if (Number.isFinite(r)) reaches.set(id, [...(reaches.get(id) ?? []), Math.max(0, Math.min(100, r))])
      } else {
        s.plays++
        s.lastPlayed = e.createdAt
        if (e.sid) sids.set(id, (sids.get(id) ?? new Set()).add(e.sid))
        const d = dayKeys.indexOf(tehranDay.format(new Date(e.createdAt)))
        if (d >= 0) s.days[d]!++
      }
    }
    for (const [id, s] of out) {
      s.listeners = sids.get(id)?.size ?? 0
      const r = reaches.get(id) ?? []
      s.reaches = r.length
      if (r.length) {
        s.reachAvg = Math.round(r.reduce((a, b) => a + b, 0) / r.length)
        s.finished = r.filter((x) => x >= 95).length
        s.curve = Array.from({ length: 21 }, (_, i) => r.filter((x) => x >= i * 5).length / r.length)
      }
    }
  } catch {
    // no numbers is better than no room
  }
  return out
}

export async function getBooth(staff: Staff): Promise<{ voices: BoothVoice[]; canErase: boolean }> {
  const payload = await getPayloadClient()
  const [res, stats] = await Promise.all([
    payload.find({ collection: 'voices', sort: '-createdAt', limit: 300, depth: 1, populate: { 'voice-photos': { url: true, sizes: true }, users: { name: true } }, pagination: false, user: staff, overrideAccess: false }),
    voiceStats(),
  ])
  return {
    voices: res.docs
      .filter((v) => v.url)
      .map((v) => ({
        id: v.id,
        title: v.title ?? '',
        name: v.displayName ?? '',
        mood: v.mood,
        theme: v.theme,
        durationMs: v.durationMs,
        peaks: Array.isArray(v.peaks) ? (v.peaks as number[]) : [],
        url: relativeUrl(v.url)!,
        consent: Boolean(v.consentPublish),
        status: (v.status ?? 'pending') as VoiceStatus,
        caption: v.curatorCaption ?? '',
        photo: v.photo && typeof v.photo === 'object' ? relativeUrl(v.photo.sizes?.frame?.url || v.photo.url) : null,
        photoShown: v.photoShown !== false,
        notes: v.moderatorNotes ?? '',
        source: v.source ?? 'web',
        at: v.createdAt,
        decidedAt: v.moderatedAt ?? null,
        decidedBy: v.moderatedBy && typeof v.moderatedBy === 'object' ? v.moderatedBy.name || null : null,
        stats: stats.get(String(v.id)) ?? NO_STATS,
      })),
    canErase: holds(staff, 'staff'),
  }
}
