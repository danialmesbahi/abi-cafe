import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { formatPrice } from '@/lib/persian'
import { absolute } from '@/lib/site'
import { lexicalToPlainText } from '@/modules/content/lexical-text'
import { authorsOf, isRenewed } from '@/modules/content/ld'
import { personOf } from '@/modules/content/guests'
import { getMenu } from '@/modules/menu/queries'
import { itemPath } from '@/modules/menu/itemPage'
import { getPriceRange } from './queries'
import type { Post } from '@/payload-types'
import { offSections } from '@/modules/engine/server'
import { NOT_TO_CONFUSE, TYPED_NAMES } from '@/lib/jsonld'

const MEAL_EN = { always: 'all day', breakfast: 'breakfast', lunch: 'lunch', dinner: 'dinner' } as const
const TAG_EN = { vegan: 'vegan', 'caffeine-free': 'caffeine-free', local: 'Bushehri flavour' } as const
const WEEK = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

/** «Every day 08:00-23:00» when one range covers the week; otherwise each range with its days. */
function hoursLine(hours: { days?: string[] | null; opens: string; closes: string }[]) {
  if (hours.length === 1 && WEEK.every((d) => hours[0]!.days?.includes(d))) return `Every day ${hours[0]!.opens}-${hours[0]!.closes} (Tehran time)`
  return `${hours.map((h) => `${(h.days ?? []).join(', ')} ${h.opens}-${h.closes}`).join('; ')} (Tehran time)`
}

/**
 * /llms.txt and /llms-full.txt: a factual, plain-text map of the café for answer engines.
 * Everything here comes straight from the CMS: no marketing claims, no invented facts.
 * The full version adds each menu item's own address and every published story in full,
 * so an assistant can quote and cite without crawling the app.
 */
export async function llmsText({ full = false } = {}) {
  const payload = await getPayloadClient()
  const off = await offSections()
  const [site, menu, posts, priceRange] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 0 }),
    getMenu(),
    payload.find({
      collection: 'posts',
      where: { _status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: full ? 200 : 30,
      depth: full ? 1 : 0,
      select: { title: true, slug: true, excerpt: true, ...(full ? { content: true, publishedAt: true, updatedAt: true, keyPoints: true, sources: true, authors: true, member: true, category: true } : {}) },
    }),
    getPriceRange().catch(() => undefined),
  ])

  const stories = posts.docs as Post[]
  const lines: string[] = []
  lines.push(`# ${site.name} (${site.latinName ?? 'Cafe Abi'})`, '')
  if (site.description) lines.push(`> ${site.description}`, '')
  lines.push('## Facts')
  lines.push(`- Also written: ${TYPED_NAMES.join('، ')}، Abi Cafe`)
  lines.push(`- Type: art café (CafeOrCoffeeShop)`)
  lines.push(`- City: ${site.city ?? 'بوشهر'} (Bushehr), Iran`)
  if (site.address) lines.push(`- Address: ${site.address}`)
  if (site.lat != null && site.lng != null) lines.push(`- Coordinates: ${site.lat}, ${site.lng}`)
  if (site.mapUrl) lines.push(`- Map: ${site.mapUrl}`)
  if (site.phone) lines.push(`- Phone: ${site.phone}`)
  if (site.hours?.length) lines.push(`- Opening hours: ${hoursLine(site.hours)}`)
  if (priceRange) lines.push(`- Price range: ${priceRange} (from the menu below)`)
  if (site.instagram) lines.push(`- Instagram: https://www.instagram.com/${site.instagram}/ (the café's only Instagram account)`)
  for (const p of site.profiles ?? []) if (p.url !== site.mapUrl) lines.push(`- Profile: ${p.url}`)
  lines.push(`- Website: ${absolute('/')} (Persian, fa-IR)`)
  lines.push(`- Not to be confused with: the unrelated «کافه آبی» in Shiraz. ${NOT_TO_CONFUSE}`, '')

  if (site.aboutStory) lines.push('## About', site.aboutStory, '')
  if (site.faq?.length) {
    // the answers are written for the About page, so «this page» there means that page
    lines.push(`## Questions guests ask (from ${absolute('/about')})`)
    for (const q of site.faq) lines.push(`### ${q.question}`, q.answer)
    lines.push('')
  }

  lines.push('## Pages')
  // sections switched off in «موتورخانه» are not listed
  if (!off.includes('about')) lines.push(`- [About](${absolute('/about')}): the café, where and when, questions guests ask`)
  if (!off.includes('menu')) lines.push(`- [Menu](${absolute('/menu')}): full drinks and food menu; each item has its own page, ${absolute('/menu/<slug>')}`)
  if (!off.includes('journal')) lines.push(`- [Journal](${absolute('/journal')}): stories, artists, Bushehr culture; feed at ${absolute('/journal/feed.xml')}`)
  if (!off.includes('voices')) lines.push(`- [Voices](${absolute('/voices')}): moderated voice messages from guests`)
  if (!full) lines.push(`- [Full text](${absolute('/llms-full.txt')}): this file plus every menu item's link and every story in full`)
  lines.push('')

  lines.push('## Menu')
  lines.push('The café menu is served all day; meal sections (breakfast, lunch, dinner) are served only in their listed hours (Tehran time).', '')
  for (const c of menu.categories) {
    lines.push(`### ${c.title}${c.meal !== 'always' ? ` (${MEAL_EN[c.meal]}${c.servedFrom && c.servedTo ? `, ${c.servedFrom}-${c.servedTo}` : ''})` : ''}`)
    if (c.intro) lines.push(c.intro)
    for (const i of c.items) {
      const price = menu.settings.showPrices ? formatPrice(i.price) : null
      const tags = i.tags.filter((t) => t in TAG_EN).map((t) => TAG_EN[t as keyof typeof TAG_EN])
      const name = full ? `[${i.title}](${absolute(itemPath(i.slug))})` : i.title
      lines.push(`- ${name}${i.latinName ? ` (${i.latinName})` : ''}${price ? `: ${price} تومان` : ''}${tags.length ? ` [${tags.join(', ')}]` : ''}${i.status === 'soldOut' ? ' [currently unavailable]' : ''}${i.description ? `. ${i.description}` : ''}`)
    }
    for (const n of c.notes) lines.push(`- ${n.title}: ${n.body}`)
  }
  if (menu.settings.offMenuNote) lines.push('', menu.settings.offMenuNote)
  lines.push('')

  if (stories.length && !off.includes('journal')) {
    lines.push('## Journal')
    for (const p of stories) {
      const url = absolute(`/journal/${p.slug}`)
      if (!full) {
        lines.push(`- [${p.title}](${url})${p.excerpt ? `: ${p.excerpt}` : ''}`)
        continue
      }
      // who, when and the story in a few sentences first: what an answer engine quotes and credits
      const by = p.member ? `${personOf(p.member).name} (a guest of the café)` : authorsOf(p).map((a) => (a.role ? `${a.name} (${a.role})` : a.name)).join('، ')
      const facts = [
        by && `By: ${by}`,
        p.category && typeof p.category === 'object' && `Section: ${p.category.title}`,
        p.publishedAt && `Published: ${p.publishedAt.slice(0, 10)}`,
        p.updatedAt && isRenewed({ publishedAt: p.publishedAt, updatedAt: p.updatedAt }) && `Updated: ${p.updatedAt.slice(0, 10)}`,
      ].filter(Boolean)
      lines.push('', `### ${p.title}`, url)
      if (facts.length) lines.push(facts.join(' | '))
      if (p.excerpt) lines.push(`> ${p.excerpt}`)
      if (p.keyPoints?.length) lines.push('', 'Key points:', ...p.keyPoints.map((k) => `- ${k.text}`))
      lines.push('', lexicalToPlainText(p.content))
      if (p.sources?.length) lines.push('', 'Sources:', ...p.sources.map((s) => `- ${s.title}${s.url ? `: ${s.url}` : ''}`))
    }
  }

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
