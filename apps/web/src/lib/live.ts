import { tehranDate } from './tehran'

/**
 * The site's live version: one number that moves whenever something guests see has changed and
 * its pages are rebuilt (lib/revalidate.ts). Open pages ask for it (`/api/public/live`,
 * ui/LiveRefresh.tsx) and quietly refresh when it moves, so a sold-out key pressed at the counter
 * reaches a menu that is already open on a guest's phone.
 *
 * Kept in this process's memory on `globalThis` (one web process; every route bundle sees the
 * same copy). A restart starts a new number, so open pages refresh once, which is what a new
 * release wants anyway.
 */
interface LiveState {
  v: number
  day: string | null
  /** when something guests see last changed (ms; 0 = nothing since this process started) */
  at: number
}

const KEY = Symbol.for('abi.live')
const g = globalThis as typeof globalThis & { [KEY]?: LiveState }

function state(): LiveState {
  return (g[KEY] ??= { v: Date.now(), day: null, at: 0 })
}

export const liveVersion = () => state().v
export const lastChange = () => state().at ?? 0

/**
 * Something guests see changed just now (called before its pages are rebuilt). A page rendered
 * before this moment (a copy the CDN edge still holds) refreshes itself as soon as it opens.
 */
export function markChanged() {
  state().at = Date.now()
}

/** Something guests see is fresh now: open pages pick it up on their next ask. */
export function bumpLive() {
  const s = state()
  s.v = Math.max(s.v + 1, Date.now())
}

/**
 * True once per Tehran day (and once after a start): "today only" things (sold out for today,
 * the day's board, a season's first or last day) expire by date, so the pages that show them are
 * rebuilt the first time anyone asks on a new day, never by a cron.
 */
export function newTehranDay(): boolean {
  const s = state()
  const today = tehranDate()
  if (s.day === today) return false
  s.day = today
  return true
}
