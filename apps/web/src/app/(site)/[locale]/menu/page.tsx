import type { Metadata } from 'next'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { og } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { MenuExperience } from '@/modules/menu/components/MenuExperience'
import { MEALS } from '@/modules/menu/constants'
import { getMenu } from '@/modules/menu/queries'

const MEAL_LABEL = Object.fromEntries(MEALS.map((m) => [m.value, m.label])) as Record<(typeof MEALS)[number]['value'], string>

// Static + revalidated on every CMS change (see menu collection hooks): QR scans get cached HTML.
export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const { categories } = await getMenu(locale)
  const names = categories.map((c) => c.title).join('، ')
  return {
    title: 'منو',
    description: `منوی کافه آبی در بوشهر: ${names}.`,
    alternates: { canonical: '/menu' },
    openGraph: og('/menu', { title: 'منوی کافه آبی' }),
  }
}

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const { categories, settings } = await getMenu(locale)

  const menuLd = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': absolute('/menu#menu'),
    name: 'منوی کافه آبی',
    inLanguage: 'fa-IR',
    url: absolute('/menu'),
    provider: { '@id': ORG_ID },
    hasMenuSection: categories.map((c) => ({
      '@type': 'MenuSection',
      name: c.title,
      // a meal says when it is served, so answer engines can tell breakfast from dinner
      description: [c.intro, c.meal !== 'always' && c.servedFrom && c.servedTo ? `${MEAL_LABEL[c.meal]}، از ${c.servedFrom} تا ${c.servedTo}` : null].filter(Boolean).join(' • ') || undefined,
      hasMenuItem: c.items.map((i) => {
        const availability = i.status === 'soldOut' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock'
        const priced = settings.showPrices ? [...(i.price ? [{ label: undefined, price: i.price }] : []), ...i.variants.filter((v) => v.price)] : []
        return {
          '@type': 'MenuItem',
          name: i.title,
          alternateName: i.latinName,
          description: i.description,
          image: i.image ? absolute(i.image.src) : undefined,
          suitableForDiet: i.tags.includes('vegan') ? 'https://schema.org/VeganDiet' : undefined,
          ...(priced.length
            ? { offers: priced.map((p) => ({ '@type': 'Offer', name: p.label, price: p.price! * 10, priceCurrency: 'IRR', availability })) }
            : {}),
        }
      }),
    })),
  }

  return (
    <>
      <MenuExperience categories={categories} settings={settings} />
      <JsonLd data={[menuLd, breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'منو', path: '/menu' }])]} />
    </>
  )
}
