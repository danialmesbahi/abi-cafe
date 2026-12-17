import type { SiteSetting } from '@/payload-types'
import { absolute, SITE_URL } from './site'

/**
 * Schema.org builders. Only facts entered in the CMS are emitted; missing fields are
 * omitted rather than guessed, so search and answer engines never learn fiction.
 */
export const ORG_ID = `${SITE_URL}/#cafe`
export const SITE_ID = `${SITE_URL}/#website`

const DAY_MAP = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

/**
 * Another, unrelated café is also called «کافه آبی» (in Shiraz). Names with the city and this
 * line keep search and answer engines from merging the two (the same words go in /llms.txt).
 */
export const CITY_NAMES = ['کافه آبی بوشهر', 'Cafe Abi Bushehr']
/** How guests type the name without the hat on آ («کافه ابی»): Search Console shows it is searched as
 *  often as the proper spelling, so the café answers to both. */
export const TYPED_NAMES = ['کافه ابی', 'کافه ابی بوشهر']
export const NOT_TO_CONFUSE = 'کافه آبی در بوشهر است و با «کافه آبی» شیراز ارتباطی ندارد.'

/** `priceRange` is worked out from the menu's own prices (modules/site/queries), never typed in. */
export function cafeJsonLd(site: SiteSetting, extra: { priceRange?: string } = {}) {
  // the café's own pages elsewhere (Instagram, Google Maps, Neshan, Balad…): one place, many profiles
  const sameAs = [site.instagram && `https://www.instagram.com/${site.instagram}/`, ...(site.profiles ?? []).map((p) => p.url)].filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    '@id': ORG_ID,
    name: site.name,
    alternateName: [...new Set([site.latinName, 'Abi Cafe', 'کافه آبی', ...CITY_NAMES, ...TYPED_NAMES].filter(Boolean))],
    description: site.description || undefined,
    disambiguatingDescription: NOT_TO_CONFUSE,
    url: SITE_URL,
    // a square raster logo: Google's logo guidelines ask for a crawlable bitmap of at least 112px
    logo: { '@type': 'ImageObject', url: absolute('/brand/icon-512.png'), width: 512, height: 512 },
    image: [absolute('/brand/og.jpg'), absolute('/brand/hero/front-wide-1600.webp'), absolute('/brand/scenes/hero-interior.webp')],
    hasMenu: absolute('/menu'),
    servesCuisine: ['Coffee', 'Tea', 'قهوه', 'چای'],
    knowsAbout: ['art', 'specialty coffee', 'Bushehr'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address || undefined,
      addressLocality: site.city || 'بوشهر',
      addressRegion: 'استان بوشهر',
      addressCountry: 'IR',
    },
    containedInPlace: { '@type': 'City', name: 'Bushehr', alternateName: 'بوشهر' },
    geo: site.lat && site.lng ? { '@type': 'GeoCoordinates', latitude: site.lat, longitude: site.lng } : undefined,
    hasMap: site.mapUrl || (site.lat && site.lng ? `https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}` : undefined),
    currenciesAccepted: 'IRR',
    priceRange: extra.priceRange,
    telephone: site.phone || undefined,
    openingHoursSpecification: site.hours?.length
      ? site.hours.map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: (h.days ?? []).filter((d) => DAY_MAP.includes(d)).map((d) => `https://schema.org/${d}`),
          opens: h.opens,
          closes: h.closes,
        }))
      : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  }
}

export function websiteJsonLd(site: SiteSetting) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE_URL,
    name: site.name,
    // the name Google shows above the result, with the city for the café of the same name elsewhere,
    // and the ways people type it (no madda, Latin) so every spelling lands on the same site
    alternateName: [...new Set([site.latinName || 'Cafe Abi', 'Abi Cafe', 'abicafe', ...CITY_NAMES, ...TYPED_NAMES])],
    inLanguage: 'fa-IR',
    publisher: { '@id': ORG_ID },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absolute(it.path) })),
  }
}

/**
 * One JSON-LD document per script: several entities go into one `@graph` under one `@context`.
 * A bare top-level array is valid JSON-LD, but readers that expect an object (Safari's own page
 * reader among them) read `doc['@context']` off the array and throw on every page.
 */
export function ldDocument(data: unknown): unknown {
  if (!Array.isArray(data)) return data
  const graph = data.map((d) => {
    if (!d || typeof d !== 'object') return d
    const { '@context': _context, ...rest } = d as Record<string, unknown>
    return rest
  })
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** Safe inline JSON-LD (escapes </script>). */
export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(ldDocument(data)).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
