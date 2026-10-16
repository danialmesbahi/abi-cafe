import { readFile } from 'node:fs/promises'
import { isPostId, thumbFile } from '@/modules/site/instagramFeed'

/**
 * A homepage Instagram post's picture, from the server's own shelf (`modules/site/instagramFeed.ts`),
 * so guests in Iran never load anything from Instagram. Read-only. A post's picture never changes,
 * so it is kept long; the homepage asks for it through `next/image`, which the bridge's shelf keeps.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!isPostId(id)) return new Response('Not found', { status: 404 })
  try {
    const body = await readFile(thumbFile(id))
    return new Response(new Uint8Array(body), {
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=604800, s-maxage=2592000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
}
