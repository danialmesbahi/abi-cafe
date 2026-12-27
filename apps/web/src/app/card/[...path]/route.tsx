/* eslint-disable @next/next/no-img-element */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { toFaDigits } from '@/lib/persian'
import { clip } from '@/lib/seo'
import { getAuthor, getJournalCategories, getPostBySlug, getTerms } from '@/modules/content/queries'
import { offSections } from '@/modules/engine/server'
import { sectionOfPath } from '@/modules/engine/sections'
import { menuHighlights } from '@/modules/menu/highlights'
import { getMenu } from '@/modules/menu/queries'
import { getSiteSettings } from '@/modules/site/queries'
import { visualWord } from '../shape'

/**
 * Share cards (1200×630) for the pages that have no picture of their own: the page's title in
 * Lalezar on the café's paper, under the blue-and-white striped awning of the storefront, with
 * the logo. The font is Lalezar's Arabic and Latin subsets in one file (public/brand/share), and
 * the Persian is shaped and ordered by ../shape.ts, because the renderer does neither well. Only known pages get a card, and the words come from the CMS, so nobody can make the
 * café's domain draw text of their choosing.
 *
 *   /card/menu.png, /card/about.png, /card/journal.png, /card/voices.png
 *   /card/journal/category/<slug>.png, /card/journal/author/<slug>.png, /card/journal/tag/<slug>.png,
 *   /card/journal/write.png, /card/journal/<slug>.png
 */

const NAVY = '#1f2466'
const PAPER = '#f6efe4'
const WHITE = '#fbf6ec'

type Card = { title: string; line?: string }

/** Only what the font draws (Persian, Latin, digits, everyday punctuation): anything else, like an
 * emoji in a title, would break the renderer, so it is left out of the card. */
const drawable = (s: string) => toFaDigits(s).replace(/[^\p{Script=Arabic}\p{Script=Latin}\d\s\u200c.,،؛:!?؟«»()\-–…]/gu, '').replace(/\s+/g, ' ').trim()

async function cardFor(parts: string[]): Promise<Card | null> {
  const key = parts.join('/')
  // a section switched off in «موتورخانه» has no card either
  const section = sectionOfPath(`/${key}`)
  if (section && (await offSections()).includes(section)) return null
  if (key === 'menu') {
    const { categories } = await getMenu('fa')
    const hi = menuHighlights(categories)
    return { title: 'منوی کافه آبی', line: hi.length ? hi.join('، ') : undefined }
  }
  if (key === 'about') {
    const site = await getSiteSettings('fa')
    return { title: 'درباره آبی', line: `کافه هنری در ${site.city || 'بوشهر'}` }
  }
  if (key === 'journal') return { title: 'مجله آبی', line: 'روایت‌ها، هنرمندان و طعم‌های بوشهر' }
  if (key === 'journal/write') return { title: 'در مجله آبی بنویس', line: 'با اسم خودت روی دیوار قاب می‌شود' }
  if (key === 'voices') return { title: 'صداهای آبی', line: 'پیام‌های صوتی آدم‌های کافه' }
  if (parts[0] === 'journal' && parts[1] === 'category' && parts[2] && parts.length === 3) {
    const cat = (await getJournalCategories()).find((c) => c.slug === parts[2])
    return cat ? { title: cat.title, line: cat.description ? clip(cat.description, 70) : 'از مجله کافه آبی' } : null
  }
  if (parts[0] === 'journal' && parts[1] === 'author' && parts[2] && parts.length === 3) {
    const author = await getAuthor(parts[2])
    return author ? { title: author.name, line: author.role ? `${author.role}، نویسنده مجله آبی` : 'نویسنده مجله آبی' } : null
  }
  if (parts[0] === 'journal' && parts[1] === 'tag' && parts[2] && parts.length === 3) {
    const tag = (await getTerms()).tags.find((t) => t.slug === parts[2])
    return tag ? { title: tag.title, line: 'از مجله کافه آبی' } : null
  }
  if (parts[0] === 'journal' && parts[1] && parts.length === 2) {
    const post = await getPostBySlug(parts[1])
    // the excerpt's first sentence, so the card's second line ends where a thought ends
    const first = post?.excerpt?.split(/(?<=[.!?؟])\s/)[0]
    return post ? { title: post.title, line: first ? clip(first, 90) : undefined } : null
  }
  return null
}

/** A line of words placed right to left, each written as it is seen (../shape.ts). */
function Words({ text, size, style }: { text: string; size: number; style?: React.CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'row-reverse', flexWrap: 'wrap', columnGap: Math.round(size * 0.26), maxWidth: 1030, fontSize: size, ...style }}>
      {text.split(' ').map((w, i) => (
        <div key={i} style={{ display: 'flex' }}>
          {visualWord(w)}
        </div>
      ))}
    </div>
  )
}

// In the standalone server the app runs from the repo root; in dev and `next start`, from apps/web.
async function asset(name: string) {
  for (const dir of [process.cwd(), path.join(process.cwd(), 'apps/web')]) {
    try {
      return await readFile(path.join(dir, 'public/brand', name))
    } catch {}
  }
  throw new Error(`missing ${name}`)
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path.map((p) => decodeURIComponent(p))
  const last = parts.at(-1)
  if (!last?.endsWith('.png')) return new Response('Not found', { status: 404 })
  parts[parts.length - 1] = last.slice(0, -4)

  const card = await cardFor(parts).catch(() => null)
  if (!card) return new Response('Not found', { status: 404 })

  const [display, logo] = await Promise.all([asset('share/lalezar.ttf'), asset('icon-512.png')])
  const title = drawable(card.title)
  const line = card.line ? drawable(card.line) : ''
  const size = title.length > 40 ? 64 : title.length > 24 ? 80 : 104

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: PAPER, color: NAVY, fontFamily: 'Lalezar' }}>
        {/* the storefront's awning: blue and white stripes with a scalloped edge */}
        <div style={{ display: 'flex', height: 64 }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} style={{ width: 60, height: 64, background: i % 2 ? WHITE : NAVY }} />
          ))}
        </div>
        <div style={{ display: 'flex', height: 30, marginTop: -1 }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} style={{ width: 60, height: 30, borderRadius: '0 0 30px 30px', background: i % 2 ? WHITE : NAVY }} />
          ))}
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', padding: '0 84px 24px', textAlign: 'right' }}>
          <Words text="کافه آبی، بوشهر" size={34} style={{ opacity: 0.7 }} />
          <Words text={title} size={size} style={{ lineHeight: 1.3, marginTop: 8 }} />
          {line && <Words text={line} size={38} style={{ marginTop: 14, opacity: 0.85 }} />}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', padding: '0 84px 44px' }}>
          <img src={`data:image/png;base64,${logo.toString('base64')}`} width={96} height={96} alt="" />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Lalezar', data: display, weight: 400, style: 'normal' }],
      headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' },
    },
  )
}
