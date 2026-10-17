import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'
import { ON_GRAMOPHONE } from './crate'

export interface RecordVM {
  id: string
  title: string
  artist?: string
  note?: string
  url: string
  tone: 'sky' | 'cream' | 'navy' | 'red' | 'palm' | 'sand'
  sleeve?: { src: string; alt: string; blur?: string }
}

export async function getRecords(locale = 'fa'): Promise<RecordVM[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'tracks',
    overrideAccess: false,
    sort: 'order',
    limit: ON_GRAMOPHONE,
    depth: 1,
    locale: locale as 'fa',
  })
  return res.docs
    .filter((t) => t.url)
    .map((t) => {
      const s = asMedia(t.sleeve)
      return {
        id: String(t.id),
        title: t.title,
        artist: t.artist || undefined,
        note: t.note || undefined,
        url: relativeUrl(t.url)!,
        tone: (t.tone ?? 'sky') as RecordVM['tone'],
        sleeve: s?.url ? { src: relativeUrl(s.sizes?.thumb?.url || s.url)!, alt: s.alt, blur: s.blurDataURL || undefined } : undefined,
      }
    })
}
