'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, logRoom, say, type Done } from '../server'

const TONES = ['sky', 'cream', 'navy', 'red', 'palm', 'sand'] as const
type Words = { title: string; artist: string; note: string; sleeve: number | null; tone: string; published: boolean }

function clean(w: Words) {
  const title = w.title.trim().slice(0, 80)
  if (!title) throw Object.assign(new Error('نام آهنگ را بنویس.'), { status: 400 })
  return {
    title,
    artist: w.artist.trim().slice(0, 80) || null,
    note: w.note.trim().slice(0, 200) || null,
    sleeve: w.sleeve,
    tone: (TONES as readonly string[]).includes(w.tone) ? (w.tone as (typeof TONES)[number]) : 'sky',
    published: w.published,
  }
}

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

/** A new record: the audio file and its sleeve details travel together. */
export async function addRecordAction(form: FormData): Promise<Done<{ id: number; url: string }>> {
  try {
    const me = await actor('music')
    const file = form.get('file')
    if (!(file instanceof File) || !file.size) return { ok: false, error: 'فایل آهنگ را انتخاب کن.' }
    if (!/^audio\//.test(file.type) && !/\.(mp3|m4a|ogg|wav|aac)$/i.test(file.name)) return { ok: false, error: 'فقط فایل صوتی (mp3، m4a، ogg، wav).' }
    if (file.size > 14 * 1024 * 1024) return { ok: false, error: 'فایل بزرگ‌تر از ۱۴ مگابایت است.' }
    const w = JSON.parse(String(form.get('words') ?? '{}')) as Words
    const payload = await getPayloadClient()
    const last = await payload.find({ collection: 'tracks', sort: '-order', limit: 1, depth: 0, overrideAccess: true })
    const doc = await payload.create({
      collection: 'tracks',
      data: { ...clean(w), order: (last.docs[0]?.order ?? 0) + 10 },
      file: { data: Buffer.from(await file.arrayBuffer()), mimetype: file.type || 'audio/mpeg', name: file.name, size: file.size },
      user: me,
      overrideAccess: false,
    })
    await logRoom('music', `صفحه‌ی تازه روی گرامافون: ${doc.title}`, me)
    revalidatePath('/counter/music')
    return { ok: true, id: doc.id, url: doc.url ?? '' }
  } catch (e) {
    return { ok: false, error: say(e, 'آهنگ بالا نرفت. دوباره امتحان کن.') }
  }
}

export async function reorderRecordsAction(ids: number[]): Promise<Done> {
  try {
    const me = await actor('music')
    const payload = await getPayloadClient()
    for (const [n, id] of ids.entries()) {
      await payload.update({ collection: 'tracks', id, data: { order: (n + 1) * 10 }, user: me, overrideAccess: false, context: { disableRevalidate: n < ids.length - 1 } })
    }
    revalidatePath('/counter/music')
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
