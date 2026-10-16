/**
 * The ways a guest can tell the café something, for «صندوق نظر» on the home page. Each one is
 * shown only when it really exists: an open survey, voices switched on, the café's Instagram;
 * a review on Google Maps is always there (its page from «سر در», else a search). All are shown
 * side by side: reviews on the maps are never offered only to happy guests (Google forbids
 * review gating), and they are what lifts the café in local search. Plain module.
 */

export type WayKey = 'survey' | 'voice' | 'map' | 'insta'

export interface MapPlace {
  label: string
  url: string
}

const MAP_HOSTS: { test: RegExp; label: string }[] = [
  { test: /(^|\.)neshan\.org$/, label: 'نشان' },
  { test: /(^|\.)balad\.ir$/, label: 'بلد' },
  { test: /(^|\.)(maps\.app\.goo\.gl|goo\.gl|g\.page)$|(^|\.)google\.[a-z.]+$/, label: 'گوگل مپ' },
]

/** The café's pages on the maps guests in Iran use, one per service, in a stable order. */
export function mapPlaces(urls: (string | null | undefined)[]): MapPlace[] {
  const found = new Map<string, MapPlace>()
  for (const raw of urls) {
    if (!raw) continue
    let u: URL
    try {
      u = new URL(raw)
    } catch {
      continue
    }
    if (u.protocol !== 'https:') continue
    // google.com counts only for its maps
    const host = u.hostname.toLowerCase()
    const hit = MAP_HOSTS.find((m) => m.test.test(host))
    if (!hit) continue
    if (hit.label === 'گوگل مپ' && /(^|\.)google\./.test(host) && !u.pathname.startsWith('/maps')) continue
    if (!found.has(hit.label)) found.set(hit.label, { label: hit.label, url: u.toString() })
  }
  return MAP_HOSTS.map((m) => found.get(m.label)).filter((p): p is MapPlace => Boolean(p))
}

/**
 * Where a guest writes a review on Google Maps: the café's own Google Maps page when «سر در» has
 * one, else a Google Maps search for the café by name and city.
 */
export function googleMapsReview(urls: (string | null | undefined)[], name: string, city: string): string {
  const own = mapPlaces(urls).find((p) => p.label === 'گوگل مپ')
  return own?.url ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${city}`)}`
}

/** Instagram's own link to a direct message with the café. */
export const instagramDm = (handle: string) => `https://ig.me/m/${encodeURIComponent(handle.replace(/^@/, ''))}`
