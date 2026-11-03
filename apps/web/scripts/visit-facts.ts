import type { Payload } from 'payload'

/**
 * The café's visit facts as its public listings showed them on 2026-10-05, so a fresh site is
 * not blank for search and answer engines. Sources: the Instagram bio of @abicafebar (hours,
 * street), Google Maps (place, coordinates, hours) and Neshan. The café's Instagram on the
 * site is that main page, @abicafebar (site-settings `instagram`; the gallery's own page is
 * @abicafeart). The manager corrects them
 * in «تنظیمات کافه»; these are written only into empty fields and never over staff edits.
 */
const MAP = 'https://maps.google.com/?cid=4010606940539202526'

export const VISIT_FACTS = {
  address: 'محله سنگی غربی، خیابان عاشوری، خیابان پل پوردرویش',
  lat: 28.9736193,
  lng: 50.8313105,
  mapUrl: MAP,
  hours: [{ days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '23:00' }],
  aboutStory:
    'کافه آبی در محله سنگی غربی بوشهر هم کافه است و هم گالری: قهوه، چای جنوبی، و دیوارهایی برای آثار هنرمندان.\n\nمنوی کافه هر روز از ۸ صبح تا ۱۱ شب سرو می‌شود؛ صبح‌ها صبحانه و شب‌ها شام هم به آن اضافه می‌شود.',
  faq: [
    { question: 'کافه آبی کجاست؟', answer: 'بوشهر، محله سنگی غربی، خیابان عاشوری، خیابان پل پوردرویش. مسیر روی نقشه در همین صفحه است.' },
    { question: 'ساعت کار کافه آبی چیست؟', answer: 'هر روز هفته از ۸ صبح تا ۱۱ شب.' },
    { question: 'صبحانه و شام هم دارید؟', answer: 'بله. منوی کافه همه روز سرو می‌شود و صبح‌ها صبحانه و شب‌ها شام هم به آن اضافه می‌شود.' },
    { question: 'منوی کافه را کجا ببینم؟', answer: 'منوی کامل کافه در صفحه منوی همین سایت است.' },
  ],
  profiles: [MAP, 'https://neshan.org/maps/places/0224cec92eeb14bbe84b1324141ee1ec'],
}

/** Fill only what is still empty in «اطلاعات کافه». */
export async function fillVisitFacts(payload: Payload, context: Record<string, unknown> = {}) {
  const s = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const f = VISIT_FACTS
  const data = {
    ...(s.address ? {} : { address: f.address }),
    ...(s.lat != null && s.lng != null ? {} : { lat: f.lat, lng: f.lng }),
    ...(s.mapUrl ? {} : { mapUrl: f.mapUrl }),
    ...(s.hours?.length ? {} : { hours: f.hours as never }),
    ...(s.aboutStory ? {} : { aboutStory: f.aboutStory }),
    ...(s.faq?.length ? {} : { faq: f.faq }),
    ...(s.profiles?.length ? {} : { profiles: f.profiles.map((url) => ({ url })) }),
  }
  if (Object.keys(data).length) await payload.updateGlobal({ slug: 'site-settings', data, context })
  return Object.keys(data)
}
