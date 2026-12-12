import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import type { Staff } from '../../session'
import { WEEK, type Day, type Shift } from './week'
import { taxRate } from '@/modules/menu/tax'

export interface Signboard {
  name: string
  latinName: string
  description: string
  instagram: string
  phone: string
  address: string
  city: string
  lat: number | null
  lng: number | null
  mapUrl: string
  /** each day's shifts (none = closed that day) */
  week: Record<Day, Shift[]>
  showPrices: boolean
  priceUnitNote: string
  /** VAT added to every order, in percent; the guest's tray adds it to its total */
  taxPercent: number
  offMenuNote: string
  /** «درباره آبی»: the café's story, the questions guests ask, its pages elsewhere */
  aboutStory: string
  faq: { question: string; answer: string }[]
  profiles: string[]
}

export async function getSignboard(staff: Staff): Promise<Signboard> {
  const payload = await getPayloadClient()
  const s = await payload.findGlobal({ slug: 'site-settings', depth: 0, user: staff, overrideAccess: false })
  const week = Object.fromEntries(WEEK.map((d) => [d, [] as Shift[]])) as Record<Day, Shift[]>
  for (const range of s.hours ?? []) for (const d of range.days ?? []) week[d as Day]?.push({ opens: range.opens, closes: range.closes })
  for (const d of WEEK) week[d].sort((a, b) => a.opens.localeCompare(b.opens))
  return {
    name: s.name ?? 'کافه آبی',
    latinName: s.latinName ?? '',
    description: s.description ?? '',
    instagram: s.instagram ?? '',
    phone: s.phone ?? '',
    address: s.address ?? '',
    city: s.city ?? 'بوشهر',
    lat: s.lat ?? null,
    lng: s.lng ?? null,
    mapUrl: s.mapUrl ?? '',
    week,
    showPrices: s.showPrices !== false,
    priceUnitNote: s.priceUnitNote ?? '',
    taxPercent: taxRate(s.taxPercent),
    offMenuNote: s.offMenuNote ?? '',
    aboutStory: s.aboutStory ?? '',
    faq: (s.faq ?? []).map((q) => ({ question: q.question, answer: q.answer })),
    profiles: (s.profiles ?? []).map((p) => p.url),
  }
}
