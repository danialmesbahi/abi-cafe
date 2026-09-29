import type { Metadata } from 'next'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { absolute } from '@/lib/site'
import { MenuExperience } from '@/modules/menu/components/MenuExperience'
import { getMenu } from '@/modules/menu/queries'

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
    openGraph: { title: 'منوی کافه آبی', url: '/menu' },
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
      description: c.intro,
      hasMenuItem: c.items.map((i) => ({
        '@type': 'MenuItem',
        name: i.title,
        alternateName: i.latinName,
        description: i.description,
        ...(settings.showPrices && i.price
          ? { offers: { '@type': 'Offer', price: i.price * 10, priceCurrency: 'IRR', availability: i.status === 'soldOut' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock' } }
          : {}),
      })),
    })),
  }

  return (
    <>
      <MenuExperience categories={categories} settings={settings} />
      <JsonLd data={[menuLd, breadcrumbJsonLd([{ name: 'کافه آبی', path: '/' }, { name: 'منو', path: '/menu' }])]} />
    </>
  )
}
