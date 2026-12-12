import { DEFAULT_MODES, SECTIONS, type CounterMode, type GuestMode, type Modes, type Section, type SectionId } from './sections'
import type { KeyName } from '@/modules/identity/keys'

/**
 * The modes in force, held once per server process (globalThis, so the proxy, Payload's access
 * rules and the pages all see the same switches). Filled from the database by ./server.ts at
 * start and on every change. Client-safe: in a browser it is simply empty and changes nothing.
 */
type Snapshot = { modes: Modes; at: number }
const G = globalThis as typeof globalThis & { __abiEngine?: Snapshot }

export const snapshot = (): Snapshot | undefined => G.__abiEngine
export const setSnapshot = (modes: Modes) => {
  G.__abiEngine = { modes, at: Date.now() }
}

/** Modes now; before the first load, the defaults (the journal stays off even then). */
const modesNow = (): Modes => G.__abiEngine?.modes ?? DEFAULT_MODES
export const guestModeNow = (id: SectionId): GuestMode => modesNow().guest[id] ?? 'on'
export const counterModeNow = (id: SectionId): CounterMode => modesNow().counter[id] ?? 'on'

function keysIn(mode: CounterMode): Set<KeyName> {
  const out = new Set<KeyName>()
  for (const s of SECTIONS as readonly Section[]) if (s.counter && counterModeNow(s.id as SectionId) === mode) s.counter.forEach((k) => out.add(k))
  return out
}
/** Keys whose rooms are switched off: nobody holds them while they are off. */
export const offKeys = () => (typeof window === 'undefined' ? keysIn('off') : new Set<KeyName>())
/** Keys whose rooms are under repair: the door stays, the room and its writes are closed. */
export const pausedKeys = () => (typeof window === 'undefined' ? keysIn('maintenance') : new Set<KeyName>())
