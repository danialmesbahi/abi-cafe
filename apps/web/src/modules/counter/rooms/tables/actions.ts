'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { cleanFa } from '@/lib/persian'
import { acceptCall, setCallDuty } from '@/modules/tables/calls'
import { drawCode } from '@/modules/tables/codes'
import { CALL_REASON, CALL_REASON_KEYS, TABLE_NAME_MAX, type CallReason } from '@/modules/tables/limits'
import { actor, logRoom, say, type Done } from '../server'

const nameOf = (raw: string) => cleanFa(String(raw ?? '')).replace(/\s+/g, ' ').trim()

/** Is this name already worn by another table still in use? (a blocked table's name is free again) */
async function nameTaken(name: string, except?: number) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'cafe-tables',
    where: { and: [{ name: { equals: name } }, { status: { not_equals: 'blocked' } }, ...(except ? [{ id: { not_equals: except } }] : [])] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  return docs.length > 0
}

/** A new table, with a code of its own that never changes. */
export async function createTableAction(raw: string): Promise<Done<{ id: number }>> {
  try {
    const me = await actor('tables')
    const name = nameOf(raw)
    if (!name) return { ok: false, error: 'نام یا شماره میز را بنویس.' }
    if (name.length > TABLE_NAME_MAX) return { ok: false, error: `نام میز حداکثر ${TABLE_NAME_MAX.toLocaleString('fa-IR')} حرف.` }
    if (await nameTaken(name)) return { ok: false, error: `«${name}» از قبل هست.` }
    const payload = await getPayloadClient()
    // a fresh code; on the rare clash with one ever drawn (blocked ones included), draw again
    for (let attempt = 0; ; attempt++) {
      try {
        const doc = await payload.create({ collection: 'cafe-tables', data: { name, code: drawCode(), status: 'active' }, user: me, overrideAccess: false })
        await logRoom('tables', `میز تازه: ${name}`, me)
        revalidatePath('/counter/tables')
        return { ok: true, id: doc.id as number }
      } catch (e) {
        if (attempt >= 3) throw e
      }
    }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function renameTableAction(id: number, raw: string): Promise<Done> {
  try {
    const me = await actor('tables')
    const name = nameOf(raw)
    if (!name) return { ok: false, error: 'نام یا شماره میز را بنویس.' }
    if (name.length > TABLE_NAME_MAX) return { ok: false, error: `نام میز حداکثر ${TABLE_NAME_MAX.toLocaleString('fa-IR')} حرف.` }
    if (await nameTaken(name, id)) return { ok: false, error: `«${name}» از قبل هست.` }
    const payload = await getPayloadClient()
    await payload.update({ collection: 'cafe-tables', id, data: { name }, user: me, overrideAccess: false })
    await logRoom('tables', `نام میز: ${name}`, me)
    revalidatePath('/counter/tables')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Switch a table's QR off for a while, or on again. The menu opens either way. */
export async function pauseTableAction(id: number, paused: boolean): Promise<Done> {
  try {
    const me = await actor('tables')
    const payload = await getPayloadClient()
    const doc = await payload.findByID({ collection: 'cafe-tables', id, depth: 0, user: me, overrideAccess: false })
    if (doc.status === 'blocked') return { ok: false, error: 'این میز مسدود است و دیگر روشن نمی‌شود.' }
    await payload.update({ collection: 'cafe-tables', id, data: { status: paused ? 'paused' : 'active' }, user: me, overrideAccess: false })
    await logRoom('tables', `${paused ? 'خاموش' : 'روشن'}: ${doc.name}`, me)
    revalidatePath('/counter/tables')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/**
 * Block a table's QR for good (a lost or copied card). There is no way back, so the person types
 * the table's name, and the server checks it again: a slip of the thumb never retires a printed card.
 */
export async function blockTableAction(id: number, typed: string): Promise<Done> {
  try {
    const me = await actor('tables')
    const payload = await getPayloadClient()
    const doc = await payload.findByID({ collection: 'cafe-tables', id, depth: 0, user: me, overrideAccess: false })
    if (doc.status === 'blocked') return { ok: true }
    if (nameOf(typed) !== doc.name) return { ok: false, error: 'نام میز درست نوشته نشده.' }
    await payload.update({ collection: 'cafe-tables', id, data: { status: 'blocked' }, user: me, overrideAccess: false })
    await logRoom('tables', `مسدود برای همیشه: ${doc.name}`, me)
    revalidatePath('/counter/tables')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** «دارم میام»: only for someone who answers this call's reason (checked inside acceptCall). */
export async function acceptCallAction(id: number): Promise<Done> {
  try {
    const me = await actor()
    const done = await acceptCall(id, me)
    if (done.ok) return { ok: true }
    return { ok: false, error: done.by ? `${done.by} زودتر قبول کرد.` : 'این زنگ دیگر باز نیست.' }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Who answers a reason: «میزها و QR». */
export async function setCallDutyAction(reason: CallReason, staff: number[]): Promise<Done> {
  try {
    const me = await actor('tables')
    if (!CALL_REASON_KEYS.includes(reason)) return { ok: false, error: 'این دلیل نیست.' }
    await setCallDuty(reason, [...new Set(staff.filter((n) => Number.isInteger(n) && n > 0))], me)
    await logRoom('tables', `مسئول‌های «${CALL_REASON[reason].label}» عوض شد`, me)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
