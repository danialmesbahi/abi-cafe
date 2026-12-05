'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { revalidateSite } from '@/lib/revalidate'
import { counterModesFor, guestModesFor, SECTIONS, type Modes, type Section, type SectionId } from './sections'
import { engineSession, ENGINE_PATH, lockEngine, unlockEngine, writeMode, type Unlock } from './server'

/** «موتورخانه»'s actions: each one checks the owner and the panel's own session again on the server. */

export async function unlockAction(code: string): Promise<Unlock> {
  const res = await unlockEngine(String(code ?? '').slice(0, 12))
  if (res.ok) revalidatePath(ENGINE_PATH)
  return res
}

export async function lockAction() {
  await lockEngine()
  redirect('/counter')
}

export type SwitchResult = { ok: true; modes: Modes } | { ok: false; error: string; expired?: boolean }

export async function setModeAction(id: string, side: string, mode: string): Promise<SwitchResult> {
  const owner = await engineSession()
  if (!owner) return { ok: false, error: 'نشست موتورخانه تمام شد. دوباره کد بزن.', expired: true }
  const section = (SECTIONS as readonly Section[]).find((s) => s.id === id)
  if (!section || (side !== 'guest' && side !== 'counter')) return { ok: false, error: 'این کلید پیدا نشد.' }
  const allowed: readonly string[] = side === 'guest' ? (section.guest ? guestModesFor(section) : []) : section.counter ? counterModesFor(section) : []
  if (!allowed.includes(mode)) return { ok: false, error: 'این حالت برای این بخش نیست.' }
  try {
    const modes = await writeMode(owner, id as SectionId, side, mode)
    // every page, list and feed the switch touches is rebuilt now
    revalidatePath('/', 'layout')
    revalidatePath('/[locale]', 'layout')
    for (const p of ['/sitemap.xml', '/llms.txt', '/llms-full.txt', '/manifest.webmanifest']) revalidatePath(p)
    // the guest pages are built again now, and pages already open refresh themselves (lib/live.ts)
    revalidateSite(['/', '/menu', '/voices', '/journal', '/surveys', '/about'])
    return { ok: true, modes }
  } catch {
    return { ok: false, error: 'کلید عوض نشد. دوباره امتحان کن.' }
  }
}
