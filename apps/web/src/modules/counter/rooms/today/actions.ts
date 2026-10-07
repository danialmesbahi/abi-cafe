'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { tehranDate } from '@/lib/tehran'
import { actor, logRoom, say, type Done } from '../server'

/**
 * «تموم شد» / «دوباره هست». Out-for-today is a date, so tomorrow the item is simply back.
 * Putting something back also lifts a lasting «فعلاً تمام شده» from the menu room.
 */
export async function setOutAction(id: number, out: boolean): Promise<Done> {
  try {
    const me = await actor('today', 'menu')
    const payload = await getPayloadClient()
    const before = await payload.findByID({ collection: 'menu-items', id, depth: 0, user: me, overrideAccess: false, select: { title: true, status: true } })
    const data = out ? { soldOutOn: tehranDate() } : { soldOutOn: '', ...(before.status === 'soldOut' ? { status: 'available' as const } : {}) }
    await payload.update({ collection: 'menu-items', id, data, user: me, overrideAccess: false })
    await logRoom('today', `${before.title}: ${out ? 'امروز تموم شد' : 'دوباره هست'}`, me)
    revalidatePath('/counter/today')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Pin or unpin a special, with its short line («امروز با شیر بادام هم داریم»). */
export async function setSpecialAction(id: number, special: boolean, note?: string): Promise<Done> {
  try {
    const me = await actor('today', 'menu')
    const payload = await getPayloadClient()
    const clean = (note ?? '').trim().slice(0, 90)
    if (special) {
      const pinned = await payload.count({ collection: 'menu-items', where: { and: [{ isSpecial: { equals: true } }, { id: { not_equals: id } }] }, overrideAccess: true })
      if (pinned.totalDocs >= 4) return { ok: false, error: 'تخته جای چهار ویژه دارد. یکی را بردار تا این یکی سنجاق شود.' }
    }
    const doc = await payload.update({
      collection: 'menu-items',
      id,
      data: { isSpecial: special, ...(note !== undefined ? { specialNote: clean } : {}) },
      user: me,
      overrideAccess: false,
    })
    await logRoom('today', `${doc.title}: ${special ? `ویژه شد${clean ? ` («${clean}»)` : ''}` : 'از ویژه‌ها برداشته شد'}`, me)
    revalidatePath('/counter/today')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The day's announcement: the sidewalk chalkboard in the homepage's hero and the line on the menu («امشب موسیقی زنده داریم»). Short: 70 characters. */
export async function setAnnouncementAction(text: string): Promise<Done> {
  try {
    const me = await actor('today', 'home')
    const clean = text.replace(/\s+/g, ' ').trim().slice(0, 70)
    const payload = await getPayloadClient()
    await payload.updateGlobal({ slug: 'home-page', data: { announcement: clean }, user: me, overrideAccess: false })
    await logRoom('today', clean ? `اعلان روز: «${clean}»` : 'اعلان روز پاک شد', me)
    revalidatePath('/counter/today')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** «شیر بادام تموم شد»: one option of a shelf, out for today only, from every drink that takes it. */
export async function setOptionOutAction(shelf: number, option: string, out: boolean): Promise<Done> {
  try {
    const me = await actor('today', 'menu')
    const payload = await getPayloadClient()
    const doc = await payload.findByID({ collection: 'menu-choices', id: shelf, depth: 0, user: me, overrideAccess: false })
    const today = tehranDate()
    const options = (doc.options ?? []).map((o) => ({ ...o, outOn: o.id === option ? (out ? today : null) : o.outOn === today ? o.outOn : null }))
    await payload.update({ collection: 'menu-choices', id: shelf, data: { options }, user: me, overrideAccess: false })
    const label = doc.options?.find((o) => o.id === option)?.label ?? ''
    await logRoom('today', `${doc.name}، ${label}: ${out ? 'امروز تموم شد' : 'دوباره هست'}`, me)
    revalidatePath('/counter/today')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
