import type { TableState } from './limits'

/**
 * The tables' code → state map the analytics endpoint reads on every batch, kept for a minute
 * and dropped whenever a table changes (the collection's hook). No imports: the Payload config
 * loads this outside Next too.
 */
let cache: { at: number; states: Map<string, TableState> } | null = null

export const cachedStates = () => (cache && Date.now() - cache.at < 60_000 ? cache.states : null)
export const keepStates = (states: Map<string, TableState>) => void (cache = { at: Date.now(), states })
export function forgetTableCodes() {
  cache = null
}
