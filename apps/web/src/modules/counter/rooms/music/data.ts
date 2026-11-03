import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { relativeUrl } from '@/lib/media'
import type { Staff } from '../../session'
import { toDeskImage, type DeskImage } from '../menu/data'

export interface CrateRecord {
  id: number
  title: string
  artist: string
  note: string
  url: string
  tone: string
  sleeve: DeskImage | null
  published: boolean
  order: number
  /** seconds; null until the file has been measured */
  duration: number | null
}

export async function getCrate(staff: Staff): Promise<CrateRecord[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'tracks', sort: 'order', limit: 200, depth: 1, pagination: false, user: staff, overrideAccess: false })
  return res.docs.map((t) => ({
    id: t.id,
    title: t.title,
    artist: t.artist ?? '',
    note: t.note ?? '',
    url: relativeUrl(t.url) ?? '',
    tone: t.tone ?? 'sky',
    sleeve: toDeskImage(t.sleeve),
    published: t.published !== false,
    order: t.order ?? 10,
    duration: typeof t.duration === 'number' && t.duration > 0 ? Math.round(t.duration) : null,
  }))
}
