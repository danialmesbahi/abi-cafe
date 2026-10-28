import 'server-only'
import type { VoiceMood, VoiceTheme } from '@abi/contracts/constants'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'

/** Public view model: never includes private moderation fields. */
export interface PublicVoice {
  id: string
  title: string
  displayName: string
  mood: VoiceMood
  theme: VoiceTheme
  durationMs: number
  peaks: number[]
  url: string
  mimeType: string
  caption?: string
  /** The photo the guest pinned to their voice (shown as a print in the voice's own ink). */
  photo?: { url: string; width: number; height: number }
  /** How often it was played on the site in the last half year (the shelf's «پرشنیده‌ها»). */
  plays: number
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
    depth: 1,
    populate: { 'voice-photos': { url: true, width: true, height: true, sizes: true } },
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
      photo: true,
      photoShown: true,
      status: true,
      createdAt: true,
    },
  })
  const plays = await playCounts()
  const voices = res.docs
    .filter((v) => v.url)
    .map((v) => ({
      id: String(v.id),
      title: v.title ?? '',
      displayName: v.displayName ?? '',
      mood: v.mood as VoiceMood,
      theme: v.theme as VoiceTheme,
      durationMs: v.durationMs,
      peaks: Array.isArray(v.peaks) ? (v.peaks as number[]) : [],
      url: relativeUrl(v.url)!,
      mimeType: v.mimeType ?? 'audio/webm',
      caption: v.curatorCaption || undefined,
      // a photo staff have hidden stays off the site (its file is private too, see `syncPhoto`)
      photo: v.photoShown === false ? undefined : photoOf(v.photo),
      plays: plays.get(String(v.id)) ?? 0,
      featured: v.status === 'featured',
      createdAt: v.createdAt,
    }))
  return featuredFirst ? voices.sort((a, b) => Number(b.featured) - Number(a.featured)) : voices
}

/** How many voices the public shelf on /voices holds (the same read rules as above). */
export async function countPublicVoices(): Promise<number> {
  const payload = await getPayloadClient()
  const { totalDocs } = await payload.count({ collection: 'voices', overrideAccess: false })
  return totalDocs
}

function photoOf(p: unknown): PublicVoice['photo'] {
  if (!p || typeof p !== 'object') return undefined
  const pic = p as { url?: string | null; width?: number | null; height?: number | null; sizes?: { frame?: { url?: string | null; width?: number | null; height?: number | null } } }
  const frame = pic.sizes?.frame
  const url = relativeUrl(frame?.url || pic.url)
  if (!url) return undefined
  return { url, width: frame?.width || pic.width || 720, height: frame?.height || pic.height || 720 }
}

/** Plays per voice from the site's own analytics (only counts leave this function). */
async function playCounts(): Promise<Map<string, number>> {
  const counts = new Map<string, number>()
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'analytics-events',
      overrideAccess: true,
      where: { and: [{ name: { equals: 'voice_play' } }, { createdAt: { greater_than: new Date(Date.now() - 180 * 864e5).toISOString() } }] },
      select: { props: true },
      pagination: false,
      limit: 20000,
      depth: 0,
    })
    for (const e of res.docs) {
      const id = (e.props as { id?: unknown } | null)?.id
      if (typeof id === 'string') counts.set(id, (counts.get(id) ?? 0) + 1)
    }
  } catch {
    // counts are a nicety; the shelf still works without them
  }
  return counts
}
