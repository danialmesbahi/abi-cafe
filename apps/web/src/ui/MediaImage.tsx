import Image from 'next/image'
import { asMedia, relativeUrl, type MediaLike } from '@/lib/media'

/** Payload media → optimised <Image> with the image's own blurred colours as placeholder. */
export function MediaImage({
  media,
  sizes = '100vw',
  priority,
  className,
  fill,
  fallbackAlt = '',
}: {
  media: MediaLike
  sizes?: string
  priority?: boolean
  className?: string
  fill?: boolean
  fallbackAlt?: string
}) {
  const m = asMedia(media)
  const src = relativeUrl(m?.url)
  if (!m || !src) return null
  const objectPosition = m.focalX != null && m.focalY != null ? `${m.focalX}% ${m.focalY}%` : undefined
  const common = {
    src,
    alt: m.alt || fallbackAlt,
    sizes,
    priority,
    fetchPriority: priority ? ('high' as const) : undefined,
    className,
    placeholder: m.blurDataURL ? ('blur' as const) : ('empty' as const),
    blurDataURL: m.blurDataURL || undefined,
    style: objectPosition ? { objectPosition } : undefined,
  }
  return fill ? <Image {...common} fill /> : <Image {...common} width={m.width ?? 1200} height={m.height ?? 800} />
}
