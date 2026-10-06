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

/**
 * A page's own share card (`/card/<path>.png`, app/card): its title in Lalezar on the café's
 * paper under the striped awning, so a link sent in Telegram or WhatsApp says what it opens.
 */
export function shareCard(path: string, alt: string) {
  return { url: `/card${path === '/' ? '/home' : path}.png`, width: 1200, height: 630, alt }
}

/** Shorten text for a description or a card at a word, never mid-word. */
export function clip(text: string, max = 160): string {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  return `${t.slice(0, max - 1).replace(/[\s،,.؛:]+\S*$/, '')}…`
}
