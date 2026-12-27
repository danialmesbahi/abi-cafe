import { mediaAbsoluteUrl } from '@/lib/media'
import { absolute } from '@/lib/site'
import { authorsOf } from '@/modules/content/ld'
import { personOf } from '@/modules/content/guests'
import { getPosts } from '@/modules/content/queries'
import { offSections } from '@/modules/engine/server'

export const revalidate = 3600

const xml = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** /journal/feed.xml: the newest stories for feed readers, news aggregators and the crawlers that follow feeds. */
export async function GET() {
  if ((await offSections()).includes('journal')) return new Response('Not found', { status: 404 })
  const { docs } = await getPosts({ limit: 30 })
  const items = docs.map((p) => {
    const url = xml(absolute(`/journal/${p.slug}`))
    const cover = mediaAbsoluteUrl(p.cover as never, 'og')
    const names = p.member ? [personOf(p.member).name] : authorsOf(p).map((a) => a.name)
    return [
      '<item>',
      `<title>${xml(p.title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      p.publishedAt && `<pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>`,
      ...names.map((n) => `<dc:creator>${xml(n)}</dc:creator>`),
      p.category && typeof p.category === 'object' && `<category>${xml(p.category.title)}</category>`,
      p.excerpt && `<description>${xml(p.excerpt)}</description>`,
      cover && `<media:content url="${xml(cover)}" medium="image"/>`,
      '</item>',
    ]
      .filter(Boolean)
      .join('')
  })
  const newest = docs[0]?.publishedAt
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>مجله کافه آبی</title><link>${absolute('/journal')}</link><description>روایت‌ها، هنرمندان و طعم‌های بوشهر</description><language>fa-ir</language><atom:link href="${absolute('/journal/feed.xml')}" rel="self" type="application/rss+xml"/>${newest ? `<lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>` : ''}
${items.join('\n')}
</channel></rss>`
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
