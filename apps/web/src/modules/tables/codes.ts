import { randomInt } from 'crypto'
import { getPayloadClient } from '@/lib/payload'
import { cachedStates, keepStates } from './cache'
import type { TableState } from './limits'

/**
 * Table codes on the server: drawing a new one, and what each code's table is now (./cache.ts).
 */
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789' // no 0/o, 1/l/i

export function drawCode(): string {
  let s = ''
  for (let i = 0; i < 6; i++) s += ALPHABET[randomInt(ALPHABET.length)]
  return s
}

export async function tableStates(): Promise<Map<string, TableState>> {
  const kept = cachedStates()
  if (kept) return kept
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'cafe-tables', limit: 1000, pagination: false, depth: 0, overrideAccess: true, select: { code: true, status: true } })
  const states = new Map(docs.map((d) => [String(d.code), d.status as TableState]))
  keepStates(states)
  return states
}

/**
 * A scan only counts for its table while the table is on. A paused or blocked table's code is
 * taken off the event (the guest still gets the menu, the visit counts as a plain QR visit).
 * Codes that are not tables (posters, campaigns) pass untouched.
 */
export function attribute<E extends { source?: string; props?: Record<string, unknown> }>(e: E, states: Map<string, TableState>): E {
  const fromSource = e.source?.startsWith('qr:') ? e.source.slice(3) : undefined
  const fromProps = typeof e.props?.code === 'string' ? e.props.code : undefined
  const off = (c?: string) => c !== undefined && states.has(c) && states.get(c) !== 'active'
  if (!off(fromSource) && !off(fromProps)) return e
  const out = { ...e }
  if (off(fromSource)) out.source = 'qr'
  if (off(fromProps)) {
    const { code: _code, ...rest } = e.props ?? {}
    out.props = rest
  }
  return out
}
