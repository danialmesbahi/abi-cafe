import { getPayloadClient } from '@/lib/payload'
import { absolute } from '@/lib/site'
import { getMenu } from '@/modules/menu/queries'
import { formatPrice } from '@/lib/persian'

export const revalidate = 3600

const MEAL_EN = { always: 'all day', breakfast: 'breakfast', lunch: 'lunch', dinner: 'dinner' } as const
const TAG_EN = { vegan: 'vegan', 'caffeine-free': 'caffeine-free', local: 'Bushehri flavour' } as const

/**
 * /llms.txt: a factual, plain-text map of the café for answer engines.
 * Everything here comes straight from the CMS: no marketing claims, no invented facts.
 */
export async function GET() {
  const payload = await getPayloadClient()
  const [site, menu, posts] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 0 }),
    getMenu(),
    payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit: 30, depth: 0, select: { title: true, slug: true, excerpt: true } }),
  ])

  const lines: string[] = []
  lines.push(`# ${site.name} (${site.latinName ?? 'Cafe Abi'})`, '')
  if (site.description) lines.push(`> ${site.description}`, '')
  lines.push('## Facts')
  lines.push(`- Type: art café (CafeOrCoffeeShop)`)
  lines.push(`- City: ${site.city ?? 'بوشهر'} (Bushehr), Iran`)
  if (site.address) lines.push(`- Address: ${site.address}`)
  if (site.phone) lines.push(`- Phone: ${site.phone}`)
  if (site.instagram) lines.push(`- Instagram: https://www.instagram.com/${site.instagram}/`)
  if (site.hours?.length) lines.push(`- Opening hours: ${site.hours.map((h) => `${(h.days ?? []).join(', ')} ${h.opens}-${h.closes}`).join('; ')}`)
  for (const p of site.profiles ?? []) lines.push(`- Profile: ${p.url}`)
  lines.push(`- Website language: Persian (fa-IR)`, '')

  if (site.aboutStory) lines.push('## About', site.aboutStory, '')
  if (site.faq?.length) {
    lines.push('## Questions guests ask')
    for (const q of site.faq) lines.push(`### ${q.question}`, q.answer)
    lines.push('')
  }

  lines.push('## Pages')
  lines.push(`- [About](${absolute('/about')}): the café, where and when, questions guests ask`)
  lines.push(`- [Menu](${absolute('/menu')}): full drinks and food menu`)
  lines.push(`- [Journal](${absolute('/journal')}): stories, artists, Bushehr culture`)
  lines.push(`- [Voices](${absolute('/voices')}): moderated voice messages from guests`, '')

  lines.push('## Menu')
  lines.push('The café menu is served all day; meal sections (breakfast, lunch, dinner) are served only in their listed hours (Tehran time).', '')
  for (const c of menu.categories) {
    lines.push(`### ${c.title}${c.meal !== 'always' ? ` (${MEAL_EN[c.meal]}${c.servedFrom && c.servedTo ? `, ${c.servedFrom}-${c.servedTo}` : ''})` : ''}`)
    if (c.intro) lines.push(c.intro)
    for (const i of c.items) {
      const price = menu.settings.showPrices ? formatPrice(i.price) : null
      const tags = i.tags.filter((t) => t in TAG_EN).map((t) => TAG_EN[t as keyof typeof TAG_EN])
      lines.push(`- ${i.title}${i.latinName ? ` (${i.latinName})` : ''}${price ? `: ${price} تومان` : ''}${tags.length ? ` [${tags.join(', ')}]` : ''}${i.status === 'soldOut' ? ' [currently unavailable]' : ''}${i.description ? `. ${i.description}` : ''}`)
    }
    for (const n of c.notes) lines.push(`- ${n.title}: ${n.body}`)
  }
  if (menu.settings.offMenuNote) lines.push('', menu.settings.offMenuNote)
  lines.push('')

  if (posts.docs.length) {
    lines.push('## Journal')
    for (const p of posts.docs) lines.push(`- [${p.title}](${absolute(`/journal/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ''}`)
  }

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
