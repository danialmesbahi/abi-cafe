import type { Media } from '@/payload-types'

export type MediaLike = Media | number | string | null | undefined

export const asMedia = (m: MediaLike): Media | null => (m && typeof m === 'object' ? m : null)

const ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Payload builds absolute URLs from serverURL; same-origin files are served relative (next/image local). */
export function relativeUrl(url: string | null | undefined): string | null {
  if (!url) return null
  return url.startsWith(ORIGIN) ? url.slice(ORIGIN.length) || '/' : url
}

/** Absolute URL for a media size (for OG / JSON-LD). */
export function mediaAbsoluteUrl(m: MediaLike, size?: 'og' | 'wide' | 'card', siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? ''): string | null {
  const media = asMedia(m)
  if (!media) return null
  const url = relativeUrl((size && media.sizes?.[size]?.url) || media.url)
  if (!url) return null
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}
