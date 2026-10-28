'use server'

import { revalidatePath } from 'next/cache'
import { VOICE_MOODS, VOICE_THEMES, type VoiceMood, type VoiceTheme } from '@abi/contracts/constants'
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

/** Show or hide the photo pinned to a voice on the site; the photo itself stays (staff still see it). */
export async function voicePhotoShownAction(id: number, shown: boolean): Promise<Done> {
  try {
    const me = await actor('voices')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'voices', id, data: { photoShown: Boolean(shown) }, user: me, overrideAccess: false })
    revalidatePath('/counter/voices')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** What the sender wrote about their voice, put right by staff (a misspelt name, a rude word, the wrong feeling). */
export async function voiceDetailsAction(id: number, d: { title: string; name: string; theme: string; mood: string }): Promise<Done> {
  try {
    if (!(VOICE_THEMES as readonly string[]).includes(d.theme)) return { ok: false, error: 'این موضوع شناخته نشد.' }
    if (!(VOICE_MOODS as readonly string[]).includes(d.mood)) return { ok: false, error: 'این حس شناخته نشد.' }
    const me = await actor('voices')
    const payload = await getPayloadClient()
    await payload.update({
      collection: 'voices',
      id,
      data: { title: d.title.trim().slice(0, 80), displayName: d.name.trim().slice(0, 40), theme: d.theme as VoiceTheme, mood: d.mood as VoiceMood },
      user: me,
      overrideAccess: false,
    })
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
