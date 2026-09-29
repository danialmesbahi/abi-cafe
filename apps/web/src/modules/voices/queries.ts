import 'server-only'
import type { Mood, VoiceTheme } from '@abi/contracts/constants'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'

/** Public view model: never includes private moderation fields. */
export interface PublicVoice {
  id: string
  title: string
  displayName: string
  mood: Mood
  theme: VoiceTheme
  durationMs: number
  peaks: number[]
  url: string
  mimeType: string
  caption?: string
  featured: boolean
  createdAt: string
}

export async function getPublicVoices({ limit = 60, featuredFirst = true }: { limit?: number; featuredFirst?: boolean } = {}): Promise<PublicVoice[]> {
  const payload = await getPayloadClient()
  // overrideAccess:false → the collection's public read rules (approved/featured + consent) apply.
  const res = await payload.find({
    collection: 'voices',
    overrideAccess: false,
    sort: '-createdAt',
    limit,
    depth: 0,
    select: {
      title: true,
      displayName: true,
      mood: true,
      theme: true,
      durationMs: true,
      peaks: true,
      url: true,
      filename: true,
      prefix: true,
      mimeType: true,
      curatorCaption: true,
      status: true,
      createdAt: true,
    },
  })
  const voices = res.docs
    .filter((v) => v.url)
    .map((v) => ({
      id: String(v.id),
      title: v.title ?? '',
      displayName: v.displayName ?? '',
      mood: v.mood as Mood,
      theme: v.theme as VoiceTheme,
      durationMs: v.durationMs,
      peaks: Array.isArray(v.peaks) ? (v.peaks as number[]) : [],
      url: relativeUrl(v.url)!,
      mimeType: v.mimeType ?? 'audio/webm',
      caption: v.curatorCaption || undefined,
      featured: v.status === 'featured',
      createdAt: v.createdAt,
    }))
  return featuredFirst ? voices.sort((a, b) => Number(b.featured) - Number(a.featured)) : voices
}
