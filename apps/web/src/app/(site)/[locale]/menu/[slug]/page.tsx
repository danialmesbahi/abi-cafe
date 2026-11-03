import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { clip, og } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { ItemPage } from '@/modules/menu/components/ItemPage'
import { findItem, itemPath, menuOnce, priceLine, servedLine } from '@/modules/menu/itemPage'
import { getSiteSettings } from '@/modules/site/queries'

// built ahead for every item, and again on every menu change (lib/revalidate.ts)
export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const { categories } = await menuOnce('fa')
    return categories.flatMap((c) => c.items.map((i) => ({ slug: i.slug })))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const found = await findItem(locale, decodeURIComponent(slug))
  if (!found) return {}
  const { item, category, settings } = found
  const price = priceLine(item, settings.showPrices)
  const served = servedLine(category)
  const path = itemPath(item.slug)
  // «چای کرک در کافه آبی بوشهر، ۹۰٬۰۰۰ تومان: …»: the words a search for the dish and the city meets
  const description = clip(
    [`${item.title} در کافه آبی بوشهر${price ? `، ${price}` : ''}`, item.description || (item.ingredients.length ? item.ingredients.join('، ') : null), served].filter(Boolean).join('. '),
  )
  return {
    title: { absolute: `${item.title}${item.latinName ? ` (${item.latinName})` : ''} | منوی کافه آبی بوشهر` },
    description,
    alternates: { canonical: path },
    openGraph: og(path, {
      title: `${item.title} در کافه آبی`,
      description,
      ...(item.image ? { images: [{ url: absolute(item.image.src), width: item.image.width, height: item.image.height, alt: item.image.alt || item.title }] } : {}),
    }),
  }
}

export default async function MenuItemPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  const [found, site] = await Promise.all([findItem(locale, decodeURIComponent(slug)), getSiteSettings(locale)])
  if (!found) notFound()
  const { item, category, settings } = found
  const url = absolute(itemPath(item.slug))
  const availability = item.status === 'soldOut' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock'
  const priced = settings.showPrices ? [...(item.price ? [{ label: undefined as string | undefined, price: item.price }] : []), ...item.variants.filter((v) => v.price)] : []

  const itemLd = {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    '@id': `${url}#item`,
    name: item.title,
    alternateName: item.latinName,
    url,
    description: item.description,
    image: item.image ? absolute(item.image.src) : undefined,
    inLanguage: 'fa-IR',
    suitableForDiet: item.tags.includes('vegan') ? 'https://schema.org/VeganDiet' : undefined,
    // the same section the menu's own structured data lists it in (menu/page.tsx)
    subjectOf: { '@id': absolute('/menu#menu') },
    ...(priced.length
      ? { offers: priced.map((p) => ({ '@type': 'Offer', name: p.label, price: p.price! * 10, priceCurrency: 'IRR', availability, offeredBy: { '@id': ORG_ID } })) }
      : {}),
  }

  return (
    <>
      <ItemPage item={item} category={category} showPrices={settings.showPrices} place={[site.city || 'بوشهر', site.address].filter(Boolean).join('، ')} />
      <JsonLd
        data={[
          itemLd,
          breadcrumbJsonLd([
            { name: 'کافه آبی', path: '/' },
            { name: 'منو', path: '/menu' },
            { name: item.title, path: itemPath(item.slug) },
          ]),
        ]}
      />
    </>
  )
}
