'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, logRoom, say, type Done } from '../server'
import type { DraftQuestion } from './data'

const TYPES = ['single', 'multiple', 'rating', 'scale', 'text', 'mood', 'voice']
type SurveyWords = { title: string; intro: string; outro: string; closesAt: string | null; oncePerVisitor: boolean; questions: DraftQuestion[] }

/** Questions as Payload blocks. Existing rows keep their ids (answers point at them); option codes stay stable. */
function toBlocks(qs: DraftQuestion[]) {
  if (!qs.length) throw Object.assign(new Error('دست‌کم یک پرسش لازم است.'), { status: 400 })
  if (qs.length > 20) throw Object.assign(new Error('بیشتر از بیست پرسش جا نمی‌شود.'), { status: 400 })
  return qs.map((q, n) => {
    if (!TYPES.includes(q.type)) throw Object.assign(new Error('نوع پرسش شناخته نشد.'), { status: 400 })
    const prompt = q.prompt.trim().slice(0, 200)
    if (!prompt) throw Object.assign(new Error(`متن پرسش ${(n + 1).toLocaleString('fa-IR')} را بنویس.`), { status: 400 })
    const base = { ...(q.id ? { id: q.id } : {}), blockType: q.type, prompt, help: q.help.trim().slice(0, 200) || null, required: q.required }
    if (q.type === 'single' || q.type === 'multiple') {
      const used = new Set<string>()
      const options = q.options
        .map((o) => ({ label: o.label.trim().slice(0, 80), value: o.value }))
        .filter((o) => o.label)
        .map((o, k) => {
          let value = /^[a-z0-9_-]{1,40}$/.test(o.value) ? o.value : `o${k + 1}`
          while (used.has(value)) value = `${value}x`
          used.add(value)
          return { label: o.label, value }
        })
      if (options.length < 2) throw Object.assign(new Error(`پرسش ${(n + 1).toLocaleString('fa-IR')} دست‌کم دو گزینه می‌خواهد.`), { status: 400 })
      return { ...base, options: options.slice(0, 12) }
    }
    if (q.type === 'rating') return { ...base, max: Math.max(3, Math.min(10, q.max ?? 5)) }
    if (q.type === 'scale')
      return { ...base, min: Math.max(0, Math.min(5, q.min ?? 0)), max: Math.max(3, Math.min(10, q.max ?? 10)), minLabel: q.minLabel.trim().slice(0, 40) || null, maxLabel: q.maxLabel.trim().slice(0, 40) || null }
    if (q.type === 'text') return { ...base, maxLength: Math.max(20, Math.min(2000, q.maxLength ?? 600)), placeholder: q.placeholder.trim().slice(0, 80) || null }
    return base
  })
}

export async function saveSurveyAction(id: number | null, w: SurveyWords): Promise<Done<{ id: number; slug: string }>> {
  try {
    const me = await actor('surveys')
    const title = w.title.trim().slice(0, 120)
    if (!title) return { ok: false, error: 'عنوان نظرسنجی را بنویس.' }
    const payload = await getPayloadClient()
    const data = {
      title,
      intro: w.intro.trim().slice(0, 600) || null,
      outro: w.outro.trim().slice(0, 600) || null,
      closesAt: w.closesAt || null,
      oncePerVisitor: w.oncePerVisitor,
      questions: toBlocks(w.questions),
    } as never
    const doc = id === null ? await payload.create({ collection: 'surveys', data: { ...(data as object), status: 'draft' } as never, user: me, overrideAccess: false }) : await payload.update({ collection: 'surveys', id, data, user: me, overrideAccess: false })
    if (id === null) await logRoom('surveys', `نظرسنجی تازه: ${title}`, me)
    revalidatePath('/counter/surveys')
    return { ok: true, id: doc.id, slug: doc.slug ?? String(doc.id) }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function setSurveyStatusAction(id: number, status: 'draft' | 'open' | 'closed'): Promise<Done> {
  try {
    const me = await actor('surveys')
    const payload = await getPayloadClient()
    const doc = await payload.update({ collection: 'surveys', id, data: { status }, user: me, overrideAccess: false })
    await logRoom('surveys', `${doc.title}: ${status === 'open' ? 'باز شد' : status === 'closed' ? 'بسته شد' : 'پیش‌نویس شد'}`, me)
    revalidatePath('/counter/surveys')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

export async function deleteSurveyAction(id: number): Promise<Done> {
  try {
    const me = await actor('surveys')
    const payload = await getPayloadClient()
    const answers = await payload.count({ collection: 'survey-responses', where: { survey: { equals: id } }, overrideAccess: true })
    if (answers.totalDocs) return { ok: false, error: 'این نظرسنجی پاسخ دارد؛ به‌جای حذف، ببندش تا پاسخ‌ها بمانند.' }
    const doc = await payload.delete({ collection: 'surveys', id, user: me, overrideAccess: false })
    await logRoom('surveys', `نظرسنجی حذف شد: ${doc.title}`, me)
    revalidatePath('/counter/surveys')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
