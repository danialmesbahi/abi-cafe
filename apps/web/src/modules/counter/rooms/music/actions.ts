'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, logRoom, say, type Done } from '../server'

const TONES = ['sky', 'cream', 'navy', 'red', 'palm', 'sand'] as const
type Words = { title: string; artist: string; note: string; sleeve: number | null; tone: string; published: boolean }

function clean(w: Words) {
  const title = String(w.title ?? '').trim().slice(0, 80)
  if (!title) throw Object.assign(new Error('نام آهنگ را بنویس.'), { status: 400 })
  return {
    title,
    artist: String(w.artist ?? '').trim().slice(0, 80) || null,
    note: String(w.note ?? '').trim().slice(0, 200) || null,
    sleeve: typeof w.sleeve === 'number' && w.sleeve > 0 ? w.sleeve : null,
    tone: (TONES as readonly string[]).includes(w.tone) ? (w.tone as (typeof TONES)[number]) : 'sky',
    published: w.published !== false,
  }
}

/** A length the browser measured: whole seconds, under three hours. */
const seconds = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 && n < 3 * 3600 ? Math.round(n) : null)

export async function saveRecordAction(id: number, w: Words): Promise<Done> {
  try {
    const me = await actor('music')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'tracks', id, data: clean(w), user: me, overrideAccess: false })
    revalidatePath('/counter/music')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** On or off the homepage gramophone, at once (the row's lever). */
export async function setLiveAction(id: number, on: boolean): Promise<Done> {
  try {
    const me = await actor('music')
    const payload = await getPayloadClient()
    // the room keeps its own list; a refresh here could undo a move made a moment later
    await payload.update({ collection: 'tracks', id, data: { published: on }, user: me, overrideAccess: false })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A record's length, measured by the room's browser for records that came without one. */
export async function setLengthAction(id: number, length: number): Promise<Done> {
  try {
    const me = await actor('music')
    const s = seconds(length)
    if (!s) return { ok: false, error: 'مدت آهنگ درست نیست.' }
    const payload = await getPayloadClient()
    await payload.update({ collection: 'tracks', id, data: { duration: s }, user: me, overrideAccess: false, context: { disableRevalidate: true } })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A new record: the sound file, with the words and sleeve read from it, at the end of the crate. */
export async function addRecordAction(form: FormData): Promise<Done<{ id: number; url: string; order: number }>> {
  try {
    const me = await actor('music')
    const file = form.get('file')
    if (!(file instanceof File) || !file.size) return { ok: false, error: 'فایل آهنگ را انتخاب کن.' }
    if (!/^(audio|video)\//.test(file.type) && !/\.(mp3|m4a|ogg|oga|opus|wav|aac|flac|webm)$/i.test(file.name)) return { ok: false, error: 'فقط فایل صوتی (mp3، m4a، ogg، wav).' }
    if (file.size > 14 * 1024 * 1024) return { ok: false, error: 'فایل بزرگ‌تر از ۱۴ مگابایت است.' }
    const w = JSON.parse(String(form.get('words') ?? '{}')) as Words & { duration?: number }
    const payload = await getPayloadClient()
    const last = await payload.find({ collection: 'tracks', sort: '-order', limit: 1, depth: 0, user: me, overrideAccess: false })
    const order = (last.docs[0]?.order ?? 0) + 10
    const doc = await payload.create({
      collection: 'tracks',
      data: { ...clean(w), order, duration: seconds(w.duration) },
      file: { data: Buffer.from(await file.arrayBuffer()), mimetype: file.type || 'audio/mpeg', name: file.name, size: file.size },
      user: me,
      overrideAccess: false,
    })
    await logRoom('music', `صفحه تازه روی گرامافون: ${doc.title}`, me)
    revalidatePath('/counter/music')
    return { ok: true, id: doc.id, url: doc.url ?? '', order }
  } catch (e) {
    return { ok: false, error: say(e, 'آهنگ بالا نرفت. دوباره امتحان کن.') }
  }
}

/** The crate's new order; only the records whose place changed are written. The room keeps its own
 *  list, so the page is not refreshed under a hand that may already be moving the next record. */
export async function reorderRecordsAction(ids: number[]): Promise<Done> {
  try {
    const me = await actor('music')
    if (!Array.isArray(ids) || ids.some((id) => !Number.isInteger(id))) return { ok: false, error: 'ترتیب درست نیست.' }
    const payload = await getPayloadClient()
    const now = await payload.find({ collection: 'tracks', limit: 500, depth: 0, pagination: false, user: me, overrideAccess: false, select: { order: true } })
    const was = new Map(now.docs.map((d) => [d.id, d.order ?? 0]))
    const moves = ids.map((id, n) => ({ id, order: (n + 1) * 10 })).filter((m) => was.has(m.id) && was.get(m.id) !== m.order)
    for (const [n, m] of moves.entries()) {
      await payload.update({ collection: 'tracks', id: m.id, data: { order: m.order }, user: me, overrideAccess: false, context: { disableRevalidate: n < moves.length - 1 } })
    }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function removeRecordAction(id: number): Promise<Done> {
  try {
    const me = await actor('music')
    const payload = await getPayloadClient()
    const doc = await payload.delete({ collection: 'tracks', id, user: me, overrideAccess: false })
    await logRoom('music', `صفحه از جعبه برداشته شد: ${doc.title}`, me)
    revalidatePath('/counter/music')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
