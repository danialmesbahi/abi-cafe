import type { Metadata } from 'next'

type OpenGraph = NonNullable<Metadata['openGraph']>

/** The café's share card (1200×630), used wherever a page has no picture of its own. */
export const OG_IMAGE = { url: '/brand/og.jpg', width: 1200, height: 630, alt: 'کافه آبی' }

/**
 * A page's Open Graph block. Next.js replaces the layout's `openGraph` as a whole when a page
 * sets its own, so every page builds it here: the shared card, name and locale stay, and the
 * page adds its address (og:url) and anything of its own (title, type, images).
 * Title and description fall back to the page's own metadata.
 */
export function og(path: string, extra: Partial<OpenGraph> & { type?: 'website' | 'article' } = {}): OpenGraph {
  return {
    type: 'website',
    siteName: 'کافه آبی',
    locale: 'fa_IR',
    images: [OG_IMAGE],
    url: path,
    ...extra,
  } as OpenGraph
}
