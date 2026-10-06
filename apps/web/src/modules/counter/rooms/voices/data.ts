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
  notes: string
  source: string
  at: string
  decidedAt: string | null
}

export async function getBooth(staff: Staff): Promise<{ voices: BoothVoice[]; canErase: boolean }> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'voices', sort: '-createdAt', limit: 300, depth: 1, populate: { 'voice-photos': { url: true, sizes: true } }, pagination: false, user: staff, overrideAccess: false })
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
        notes: v.moderatorNotes ?? '',
        source: v.source ?? 'web',
        at: v.createdAt,
        decidedAt: v.moderatedAt ?? null,
      })),
    canErase: holds(staff, 'staff'),
  }
}
