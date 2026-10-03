'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { homeOrder } from '@/modules/site/sections'
import { actor, logRoom, say, type Done } from '../server'
import type { Window } from './data'

/** The homepage's words, choices and section order (the art direction itself stays as designed). */
export async function saveWindowAction(w: Window): Promise<Done> {
  try {
    const me = await actor('home')
    const headline = w.headline.trim().slice(0, 28)
    if (!headline) return { ok: false, error: 'تیتر بزرگ نمی‌تواند خالی باشد.' }
    const payload = await getPayloadClient()
    await payload.updateGlobal({
      slug: 'home-page',
      data: {
        headline,
        lede: w.lede.trim().slice(0, 220),
        announcement: w.announcement.replace(/\s+/g, ' ').trim().slice(0, 70),
        counterTitle: w.counterTitle.trim().slice(0, 60) || 'امروز این‌ها را بچش',
        featuredItems: w.featuredItems.slice(0, 4),
        wallTitle: w.wallTitle.trim().slice(0, 60) || 'روی دیوار',
        wallText: w.wallText.trim().slice(0, 600),
        wallArtist: w.wallArtist.trim().slice(0, 80),
        wallLink: w.wallLink,
        featuredPosts: w.featuredPosts.slice(0, 4),
        survey: w.survey,
        sections: homeOrder(Array.isArray(w.sections) ? w.sections : []),
      },
      user: me,
      overrideAccess: false,
    })
    await logRoom('home', 'صفحه‌ی اول به‌روز شد', me)
    revalidatePath('/counter/home')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
