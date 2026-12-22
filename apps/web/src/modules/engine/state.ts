import { DEFAULT_MODES, SECTIONS, type CounterMode, type GuestMode, type Modes, type Section, type SectionId } from './sections'
import type { KeyName } from '@/modules/identity/keys'

/**
 * The modes in force, held once per server process (globalThis, so the proxy, Payload's access
 * rules and the pages all see the same switches). Filled from the database by ./load.ts at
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
/** No cards, no stamps: the points room and the guests' book stay shut for as long as `MEMBERS_ENABLED` keeps the cards shut. */
const cardsShut = () => process.env.MEMBERS_ENABLED === 'false' || (process.env.NODE_ENV === 'production' && process.env.MEMBERS_ENABLED !== 'true')

/** Keys whose rooms are switched off: nobody holds them while they are off. */
export const offKeys = () => {
  if (typeof window !== 'undefined') return new Set<KeyName>()
  const off = keysIn('off')
  if (cardsShut()) off.add('points').add('guests')
  return off
}
/** Keys whose rooms are under repair: the door stays, the room and its writes are closed. */
export const pausedKeys = () => (typeof window === 'undefined' ? keysIn('maintenance') : new Set<KeyName>())
