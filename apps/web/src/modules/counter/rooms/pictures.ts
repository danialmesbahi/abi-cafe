'use server'

import { getPayloadClient } from '@/lib/payload'
import { actor, say, type Done } from './server'
import { toDeskImage, type DeskImage } from './menu/data'

/** A picture for any room (an item, a sleeve, a cover): sent from the phone, ready to preview at once. */
export async function uploadPictureAction(form: FormData): Promise<Done<{ image: DeskImage }>> {
  try {
    const me = await actor('menu', 'journal', 'music', 'home', 'settings', 'art', 'events')
    const file = form.get('file')
    if (!(file instanceof File) || !file.size) return { ok: false, error: 'تصویری انتخاب نشده.' }
    if (!/^image\/(png|jpe?g|webp|avif)$/.test(file.type)) return { ok: false, error: 'فقط PNG، JPG، WebP یا AVIF.' }
    if (file.size > 12 * 1024 * 1024) return { ok: false, error: 'تصویر بزرگ‌تر از ۱۲ مگابایت است.' }
    const alt = String(form.get('alt') ?? '').trim().slice(0, 140) || file.name.replace(/\.[^.]+$/, '')
    const payload = await getPayloadClient()
    const doc = await payload.create({
      collection: 'media',
      data: { alt },
      file: { data: Buffer.from(await file.arrayBuffer()), mimetype: file.type, name: file.name, size: file.size },
      user: me,
      overrideAccess: false,
    })
    return { ok: true, image: toDeskImage(doc)! }
  } catch (e) {
    return { ok: false, error: say(e, 'تصویر بالا نرفت. دوباره امتحان کن.') }
  }
}
