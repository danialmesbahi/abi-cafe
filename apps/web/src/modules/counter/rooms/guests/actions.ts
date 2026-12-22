'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa, formatNumber, toFaDigits } from '@/lib/persian'
import { NOTE_MAX, TILL_LINE_MAX, cleanTags } from '@/modules/members/crm'
import { memberNoLabel } from '@/modules/members/ranks'
import type { Staff } from '../../session'
import { actor, logRoom, say, type Done } from '../server'

/** One card changed from «دفتر مهمان‌ها»: written as this person, so the card's own field rules decide. */
async function change(me: Staff, id: number, data: Record<string, unknown>) {
  const payload = await getPayloadClient()
  const doc = await payload.update({ collection: 'members', id, data: data as never, user: me, overrideAccess: false, depth: 0 })
  revalidatePath('/counter/guests', 'layout')
  return `کارت ${memberNoLabel(doc.memberNo ?? 0)}`
}
const isId = (id: unknown): id is number => Number.isInteger(id) && (id as number) > 0
const LOST: Done<never> = { ok: false, error: 'این مهمان پیدا نشد.' }

/** «خط صندوق»: the one line the till reads beside this guest's name. */
export async function saveLineAction(id: number, raw: string): Promise<Done<{ line: string }>> {
  try {
    const me = await actor('guests')
    if (!isId(id)) return LOST
    const line = cleanFa(String(raw ?? '')).replace(/\s+/g, ' ').trim()
    if (line.length > TILL_LINE_MAX) return { ok: false, error: `خط صندوق حداکثر ${formatNumber(TILL_LINE_MAX)} حرف است.` }
    const card = await change(me, id, { staffNote: line || null })
    await logRoom('guests', line ? `خط صندوق ${card} نوشته شد` : `خط صندوق ${card} پاک شد`, me)
    return { ok: true, line }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function saveTagsAction(id: number, raw: string[]): Promise<Done<{ tags: string[] }>> {
  try {
    const me = await actor('guests')
    if (!isId(id)) return LOST
    const tags = cleanTags(raw)
    await change(me, id, { tags })
    return { ok: true, tags }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function addNoteAction(id: number, raw: string): Promise<Done> {
  try {
    const me = await actor('guests')
    if (!isId(id)) return LOST
    const text = cleanFa(String(raw ?? '')).trim()
    if (!text) return { ok: false, error: 'یادداشت خالی است.' }
    if (text.length > NOTE_MAX) return { ok: false, error: `یادداشت حداکثر ${formatNumber(NOTE_MAX)} حرف است.` }
    const payload = await getPayloadClient()
    await payload.create({ collection: 'member-notes', data: { member: id, text } as never, user: me, overrideAccess: false, depth: 0 })
    revalidatePath(`/counter/guests/${id}`)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function removeNoteAction(noteId: number): Promise<Done> {
  try {
    const me = await actor('guests')
    if (!isId(noteId)) return { ok: false, error: 'این یادداشت پیدا نشد.' }
    const payload = await getPayloadClient()
    const doc = await payload.delete({ collection: 'member-notes', id: noteId, user: me, overrideAccess: false, depth: 0 })
    await logRoom('guests', `یک یادداشت مهمان پاک شد (شماره ${toFaDigits(noteId)})`, me)
    revalidatePath(`/counter/guests/${typeof doc.member === 'object' ? doc.member.id : doc.member}`)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A blocked card is signed out everywhere, can't be stamped and can't be made again with the same number. */
export async function blockGuestAction(id: number, blocked: boolean): Promise<Done> {
  try {
    const me = await actor('guests')
    if (!isId(id)) return LOST
    const card = await change(me, id, { status: blocked ? 'blocked' : 'active' })
    await logRoom('guests', blocked ? `${card} بسته شد` : `${card} باز شد`, me)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A photo that should not be there comes off the card; the guest is back to their character. */
export async function dropPhotoAction(id: number): Promise<Done> {
  try {
    const me = await actor('guests')
    if (!isId(id)) return LOST
    const payload = await getPayloadClient()
    const was = await payload.findByID({ collection: 'members', id, depth: 0, user: me, overrideAccess: false })
    const photo = typeof was.photo === 'object' ? was.photo?.id : was.photo
    if (!photo) return { ok: true }
    const card = await change(me, id, { photo: null })
    // the file goes too: the card's own rules just let this person take it off
    await payload.delete({ collection: 'member-photos', id: photo, overrideAccess: true }).catch(() => undefined)
    await logRoom('guests', `عکس ${card} برداشته شد`, me)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
