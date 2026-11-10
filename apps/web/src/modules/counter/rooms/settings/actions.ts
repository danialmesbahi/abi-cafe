'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, logRoom, say, type Done } from '../server'
import type { Signboard } from './data'
import { WEEK } from './week'
import { taxRate } from '@/modules/menu/tax'

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/

/**
 * Save the café's facts. Days with the same shifts are written as one range
 * («شنبه تا چهارشنبه ۹ تا ۲۳»), the way the site and search engines read them.
 */
export async function saveSignboardAction(b: Signboard): Promise<Done> {
  try {
    const me = await actor('settings')
    const ranges = new Map<string, { days: string[]; opens: string; closes: string }>()
    for (const day of WEEK) {
      for (const s of b.week[day] ?? []) {
        if (!TIME.test(s.opens) || !TIME.test(s.closes)) return { ok: false, error: 'ساعت‌ها را به شکل ۰۹:۰۰ بنویس.' }
        const key = `${s.opens}-${s.closes}`
        const r = ranges.get(key) ?? { days: [], opens: s.opens, closes: s.closes }
        r.days.push(day)
        ranges.set(key, r)
      }
    }
    const lat = b.lat === null || Number.isNaN(b.lat) ? null : Math.max(-90, Math.min(90, b.lat))
    const lng = b.lng === null || Number.isNaN(b.lng) ? null : Math.max(-180, Math.min(180, b.lng))
    const mapUrl = b.mapUrl.trim()
    if (mapUrl && !/^https:\/\//.test(mapUrl)) return { ok: false, error: 'پیوند نقشه باید با https:// شروع شود.' }
    const faq = b.faq
      .map((q) => ({ question: q.question.trim().slice(0, 120), answer: q.answer.trim().slice(0, 500) }))
      .filter((q) => q.question || q.answer)
      .slice(0, 12)
    if (faq.some((q) => !q.question || !q.answer)) return { ok: false, error: 'هر پرسش جواب می‌خواهد (و هر جواب پرسش).' }
    const profiles = b.profiles.map((u) => u.trim()).filter(Boolean).slice(0, 8)
    if (profiles.some((u) => !/^https:\/\/\S+$/.test(u))) return { ok: false, error: 'پیوند صفحه‌ها باید با https:// شروع شود.' }
    const payload = await getPayloadClient()
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        name: b.name.trim().slice(0, 60) || 'کافه آبی',
        latinName: b.latinName.trim().slice(0, 60),
        description: b.description.trim().slice(0, 300),
        instagram: b.instagram.trim().replace(/^@/, '').slice(0, 40),
        phone: b.phone.trim().slice(0, 30),
        address: b.address.trim().slice(0, 300),
        city: b.city.trim().slice(0, 40),
        lat,
        lng,
        mapUrl,
        hours: [...ranges.values()] as never,
        showPrices: b.showPrices,
        priceUnitNote: b.priceUnitNote.trim().slice(0, 80),
        taxPercent: Math.round(taxRate(b.taxPercent)),
        offMenuNote: b.offMenuNote.trim().slice(0, 600),
        aboutStory: b.aboutStory.trim().slice(0, 1500),
        faq,
        profiles: profiles.map((url) => ({ url })),
      },
      user: me,
      overrideAccess: false,
    })
    await logRoom('settings', 'اطلاعات کافه به‌روز شد', me)
    revalidatePath('/counter/settings')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
