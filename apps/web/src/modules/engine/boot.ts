import type { Payload } from 'payload'
import { cleanModes, DEFAULT_MODES, SECTIONS, type Modes, type Section, type SectionId } from './sections'
import { setSnapshot } from './state'

/**
 * Loading the switches (no `server-only` here: Payload's own CLI reads the config that calls
 * this at start, see `onInit` in payload.config.ts).
 */

/** Sections forced off from the server itself (ENGINE_FORCE_OFF=journal,voices), above the panel. */
const forcedOff = () =>
  (process.env.ENGINE_FORCE_OFF ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter((s): s is SectionId => (SECTIONS as readonly Section[]).some((x) => x.id === s))

export function withCeiling(modes: Modes): Modes {
  const out: Modes = { guest: { ...modes.guest }, counter: { ...modes.counter } }
  for (const id of forcedOff()) {
    const s = (SECTIONS as readonly Section[]).find((x) => x.id === id)!
    if (s.guest) out.guest[id] = 'off'
    if (s.counter) out.counter[id] = 'off'
  }
  return out
}

export async function storedModes(payload: Payload): Promise<Modes> {
  const doc = (await payload.findGlobal({ slug: 'engine-room', depth: 0, overrideAccess: true })) as { modes?: unknown }
  return doc.modes && typeof doc.modes === 'object' ? cleanModes(doc.modes) : DEFAULT_MODES
}

/** Read the switches into this process; on any failure keep the safe defaults. */
export async function bootEngine(payload: Payload): Promise<Modes> {
  let modes: Modes
  try {
    modes = withCeiling(await storedModes(payload))
  } catch {
    modes = withCeiling(DEFAULT_MODES)
  }
  setSnapshot(modes)
  return modes
}
