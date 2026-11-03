import { getInstagramAvatar } from '@/modules/site/instagram'
import { getSiteSettings } from '@/modules/site/queries'

/**
 * The café's Instagram profile picture, served from our own origin (Instagram's own image links
 * are signed and expire). Read-only; kept 12 hours. When Instagram cannot be reached (it is filtered
 * in Iran, so a server there needs a way out), the last picture saved in the repository stands in
 * (design/generated/v2/feedback/instagram-abicafebar.jpg, @abicafebar on 2026-10-18), so the page never shows a broken one.
 */
export const revalidate = 43200

export async function GET() {
  const site = await getSiteSettings('fa')
  const pic = await getInstagramAvatar(site.instagram)
  // a relative Location, so it works behind any host or tunnel
  if (!pic) return new Response(null, { status: 302, headers: { Location: '/brand/feedback/instagram-abicafebar.webp' } })
  return new Response(pic.body, {
    headers: {
      'Content-Type': pic.type,
      'Cache-Control': 'public, max-age=3600, s-maxage=43200, stale-while-revalidate=604800',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
