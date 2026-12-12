import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { storedModes, withCeiling } from './boot'
import { DEFAULT_MODES, type Modes } from './sections'
import { setSnapshot, snapshot } from './state'

/**
 * Loading the switches of «موتورخانه» into this process. Kept apart from ./server.ts, which also
 * reads who is behind the counter: the counter's session asks for the switches on every read, so
 * this file must never import `@/modules/counter/session` (that was an import cycle).
 */

export async function readStoredModes(): Promise<Modes> {
  return storedModes(await getPayloadClient())
}

/** Read the switches from the database into this process. */
export async function loadEngine(): Promise<Modes> {
  try {
    const modes = withCeiling(await readStoredModes())
    setSnapshot(modes)
    return modes
  } catch {
    // no database (a build without one, a hiccup): keep what we had, else the defaults
    const modes = snapshot()?.modes ?? withCeiling(DEFAULT_MODES)
    setSnapshot(modes)
    return modes
  }
}

/** The switches, loaded if this process has none yet (or they are older than a minute). */
export async function ensureEngine(): Promise<void> {
  const s = snapshot()
  if (!s || Date.now() - s.at > 60_000) await loadEngine()
}
