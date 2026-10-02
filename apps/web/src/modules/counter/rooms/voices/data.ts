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
  notes: string
  source: string
  at: string
  decidedAt: string | null
}

export async function getBooth(staff: Staff): Promise<{ voices: BoothVoice[]; canErase: boolean }> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'voices', sort: '-createdAt', limit: 300, depth: 0, pagination: false, user: staff, overrideAccess: false })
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
        notes: v.moderatorNotes ?? '',
        source: v.source ?? 'web',
        at: v.createdAt,
        decidedAt: v.moderatedAt ?? null,
      })),
    canErase: holds(staff, 'staff'),
  }
}
