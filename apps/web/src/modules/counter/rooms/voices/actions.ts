'use server'

import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { actor, say, type Done } from '../server'
import type { VoiceStatus } from './data'

const STATUSES: VoiceStatus[] = ['pending', 'approved', 'featured', 'hidden', 'rejected']

/** A decision on a voice. Publishing without the sender's consent is refused by the collection itself. */
export async function decideVoiceAction(id: number, status: VoiceStatus): Promise<Done> {
  try {
    if (!STATUSES.includes(status)) return { ok: false, error: 'این تصمیم شناخته نشد.' }
    const me = await actor('voices')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'voices', id, data: { status }, user: me, overrideAccess: false })
    revalidatePath('/counter/voices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** The public caption beside a voice, and the private note only staff read. */
export async function voiceWordsAction(id: number, words: { caption: string; notes: string }): Promise<Done> {
  try {
    const me = await actor('voices')
    const payload = await getPayloadClient()
    await payload.update({
      collection: 'voices',
      id,
      data: { curatorCaption: words.caption.trim().slice(0, 240), moderatorNotes: words.notes.trim().slice(0, 2000) },
      user: me,
      overrideAccess: false,
    })
    revalidatePath('/counter/voices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Take an unsuitable photo off a voice; the voice stays (the photo itself is deleted by the collection). */
export async function dropVoicePhotoAction(id: number): Promise<Done> {
  try {
    const me = await actor('voices')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'voices', id, data: { photo: null }, user: me, overrideAccess: false })
    revalidatePath('/counter/voices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Erase a recording for good (the keeper only: e.g. a sender asked for it). */
export async function eraseVoiceAction(id: number): Promise<Done> {
  try {
    const me = await actor('staff')
    const payload = await getPayloadClient()
    await payload.delete({ collection: 'voices', id, user: me, overrideAccess: false })
    revalidatePath('/counter/voices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
