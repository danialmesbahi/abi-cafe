import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { CALL_REASON_KEYS, type CallReason, type CallState, type GuestCall, type StaffCalls } from './limits'
import type { Staff } from '@/modules/counter/session'
import { toLatinDigits } from '@/lib/persian'

/**
 * «صدا زدن»: the live side. The database holds every call; this process holds a version number and
 * those waiting on it, so a phone's long ask (20 s at most) is answered the moment anything moves.
 * A plain request crosses the CDN and the proxies untouched, and a phone that drops off simply
 * asks again and reads the truth. One web process, on `globalThis` as lib/live.ts.
 */
const WAIT_MS = 20_000
/** a device that has asked this recently is on duty right now (a long ask is renewed every ≤ 20 s) */
const ONLINE_MS = 35_000
/** no device showed the call in this long: the guest is told it did not reach anyone */
export const UNREACHED_MS = 10_000
/** shown, but nobody took it in this long */
const UNANSWERED_MS = 4 * 60_000
/** an unanswered call stops ringing after this long */
const OPEN_MS = 30 * 60_000
/** the guest keeps seeing «داره میاد» this long */
const COMING_MS = 15 * 60_000
/** a reason's key rests this long after every press */
const COOLDOWN_MS = 20_000

interface Live {
  id: number
  tableId: number
  table: string
  reason: CallReason
  status: 'open' | 'coming'
  at: number
  who: string | null
  guest: string | null
  ackedAt: number | null
}
interface Hub {
  v: number
  waiters: Set<() => void>
  seen: Map<number, number>
  heard: Map<number, number>
  busy: Set<string>
  /** when each table last pressed each reason (`table:reason`) */
  pressed: Map<string, number>
  calls: { v: number; until: number; list: Live[] } | null
  duty: { v: number; map: Map<CallReason, Set<number>> } | null
}
const KEY = Symbol.for('abi.tableCalls.2')
const g = globalThis as typeof globalThis & { [KEY]?: Hub }
const hub = (): Hub => (g[KEY] ??= { v: Date.now(), waiters: new Set(), seen: new Map(), heard: new Map(), busy: new Set(), pressed: new Map(), calls: null, duty: null })

export const callsVersion = () => hub().v

function bump() {
  const h = hub()
  h.v = Math.max(h.v + 1, Date.now())
  h.calls = null
  h.duty = null
  for (const wake of h.waiters) wake()
  h.waiters.clear()
}

/** Wait until the version is no longer `since`, at most 20 seconds or until the asker leaves. */
export function waitForChange(since: number, signal: AbortSignal): Promise<void> {
  const h = hub()
  if (since !== h.v || signal.aborted) return Promise.resolve()
  return new Promise((done) => {
    const finish = () => {
      clearTimeout(timer)
      h.waiters.delete(finish)
      signal.removeEventListener('abort', finish)
      done()
    }
    const timer = setTimeout(finish, WAIT_MS)
    h.waiters.add(finish)
    signal.addEventListener('abort', finish, { once: true })
  })
}

/** Run one change at a time per key (one web process): two taps can't make two calls or two answers. */
async function alone<T>(key: string, busy: T, work: () => Promise<T>): Promise<T> {
  const h = hub()
  if (h.busy.has(key)) return busy
  h.busy.add(key)
  try {
    return await work()
  } finally {
    h.busy.delete(key)
  }
}

async function liveCalls(): Promise<Live[]> {
  const h = hub()
  const now = Date.now()
  if (h.calls && h.calls.v === h.v && h.calls.until > now) return h.calls.list
  const v = h.v
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'table-calls',
    where: { and: [{ status: { in: ['open', 'coming'] } }, { createdAt: { greater_than: new Date(now - OPEN_MS - COMING_MS).toISOString() } }] },
    sort: 'createdAt',
    limit: 300,
    pagination: false,
    depth: 0,
    overrideAccess: true,
  })
  const ids = [...new Set(docs.map((d) => d.member as number | null | undefined).filter((m) => typeof m === 'number'))]
  const guests = ids.length ? await payload.find({ collection: 'members', where: { id: { in: ids } }, select: { name: true }, limit: ids.length, pagination: false, depth: 0, overrideAccess: true }) : { docs: [] }
  const nameOf = new Map(guests.docs.map((m) => [m.id, m.name || null]))
  const list = docs
    .map((d): Live => ({
      id: d.id as number,
      tableId: d.table as number,
      table: String(d.tableName),
      reason: d.reason as CallReason,
      status: d.status as 'open' | 'coming',
      at: new Date(d.createdAt).getTime(),
      who: d.ackedName ? String(d.ackedName) : null,
      guest: nameOf.get(d.member as number) ?? null,
      ackedAt: d.ackedAt ? new Date(d.ackedAt).getTime() : null,
    }))
    .filter((c) => (c.status === 'open' ? now - c.at < OPEN_MS : now - (c.ackedAt ?? c.at) < COMING_MS))
  // (the age limits above move by themselves, so a kept list is only good for a moment)
  if (h.v === v) h.calls = { v, until: now + 15_000, list }
  return list
}

async function dutyMap(): Promise<Map<CallReason, Set<number>>> {
  const h = hub()
  if (h.duty && h.duty.v === h.v) return h.duty.map
  const v = h.v
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'call-duties', limit: 20, pagination: false, depth: 0, overrideAccess: true })
  const map = new Map<CallReason, Set<number>>()
  for (const d of docs) map.set(d.reason as CallReason, new Set(((d.staff ?? []) as (number | { id: number })[]).map((s) => (typeof s === 'object' ? s.id : s))))
  if (h.v === v) h.duty = { v, map }
  return map
}

/** Who answers each reason (for «میزها و QR»). */
export async function callDuties(): Promise<Record<CallReason, number[]>> {
  const map = await dutyMap()
  return Object.fromEntries(CALL_REASON_KEYS.map((r) => [r, [...(map.get(r) ?? [])]])) as Record<CallReason, number[]>
}

export async function setCallDuty(reason: CallReason, staff: number[], who: Staff) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'call-duties', where: { reason: { equals: reason } }, limit: 1, depth: 0, user: who, overrideAccess: false })
  if (docs[0]) await payload.update({ collection: 'call-duties', id: docs[0].id, data: { staff }, user: who, overrideAccess: false })
  else await payload.create({ collection: 'call-duties', data: { reason, staff }, user: who, overrideAccess: false })
  bump()
}

function stateOf(c: Live, duty: Map<CallReason, Set<number>>, now: number): CallState {
  if (c.status === 'coming') return 'coming'
  const h = hub()
  const age = now - c.at
  if (h.heard.has(c.id)) return age >= UNANSWERED_MS ? 'unanswered' : 'ringing'
  const online = [...(duty.get(c.reason) ?? [])].some((id) => now - (h.seen.get(id) ?? 0) < ONLINE_MS)
  return online && age < UNREACHED_MS ? 'ringing' : 'unreached'
}

/** How long each reason's key still rests at this table. */
export function tableCooldowns(tableId: number): Partial<Record<CallReason, number>> {
  const now = Date.now()
  const wait: Partial<Record<CallReason, number>> = {}
  for (const r of CALL_REASON_KEYS) {
    const left = (hub().pressed.get(`${tableId}:${r}`) ?? 0) + COOLDOWN_MS - now
    if (left > 0) wait[r] = left
  }
  return wait
}

export async function tableCalls(tableId: number): Promise<GuestCall[]> {
  const [list, duty] = await Promise.all([liveCalls(), dutyMap()])
  const now = Date.now()
  return list.filter((c) => c.tableId === tableId).map((c) => ({ id: c.id, reason: c.reason, state: stateOf(c, duty, now), who: c.who }))
}

/** A device of this person asked just now; `heard` are the calls it has on screen. */
export function deviceAsked(staffId: number, heard: number[]) {
  const h = hub()
  const now = Date.now()
  h.seen.set(staffId, now)
  let fresh = false
  for (const id of heard) {
    if (h.heard.has(id)) continue
    h.heard.set(id, now)
    fresh = true
  }
  if (h.heard.size > 2000) h.heard.clear()
  if (fresh) bump()
}

const numberIn = (name: string) => {
  const n = toLatinDigits(name).match(/\d+/)
  const no = n ? Number(n[0]) : NaN
  return no >= 1 && no <= 40 ? no : null
}

export async function staffCalls(staff: Staff): Promise<StaffCalls> {
  const v = callsVersion()
  const [list, map] = await Promise.all([liveCalls(), dutyMap()])
  const duty = CALL_REASON_KEYS.filter((r) => map.get(r)?.has(staff.id as number))
  const calls = list
    .filter((c) => c.status === 'open' && duty.includes(c.reason))
    .map((c) => ({ id: c.id, table: c.table, no: numberIn(c.table), reason: c.reason, at: c.at, guest: c.guest }))
    .sort((a, b) => Number(b.reason === 'urgent') - Number(a.reason === 'urgent'))
  return { v, duty, calls }
}

export type PlaceResult = { ok: true; id: number } | { ok: false; error: 'busy' } | { ok: false; error: 'soon'; retryAfter: number }

/**
 * A call from a table. A second tap joins the call already ringing. Each press rests the reason's
 * key for 20 seconds; after that, `retry` rings again for a call nobody has taken yet. A call
 * someone is coming for stays until the guest says «اومد» (or it ages out).
 */
export function placeCall(table: { id: number; name: string }, reason: CallReason, retry: boolean, member: number | null): Promise<PlaceResult> {
  return alone<PlaceResult>(`t${table.id}:${reason}`, { ok: false, error: 'busy' }, async () => {
    const list = await liveCalls()
    const now = Date.now()
    const here = list.filter((c) => c.tableId === table.id && c.reason === reason)
    const same = here.find((c) => c.status === 'open')
    if (same && !retry) return { ok: true, id: same.id }
    const taken = here.find((c) => c.status === 'coming')
    if (!same && taken) return { ok: true, id: taken.id }
    const key = `${table.id}:${reason}`
    const left = (hub().pressed.get(key) ?? 0) + COOLDOWN_MS - now
    if (left > 0) return { ok: false, error: 'soon', retryAfter: Math.ceil(left / 1000) }
    const payload = await getPayloadClient()
    if (same) await payload.update({ collection: 'table-calls', id: same.id, data: { status: 'canceled' }, overrideAccess: true })
    const doc = await payload.create({ collection: 'table-calls', data: { table: table.id, tableName: table.name, reason, status: 'open', member }, overrideAccess: true })
    hub().pressed.set(key, now)
    if (hub().pressed.size > 2000) hub().pressed.clear()
    bump()
    // the guest's screen moves on by itself once these times pass
    setTimeout(bump, UNREACHED_MS + 300).unref?.()
    setTimeout(bump, UNANSWERED_MS + 300).unref?.()
    return { ok: true, id: doc.id as number }
  })
}

/**
 * The guest ends a call: «منصرف شدم» while it rings, «اومد» once someone came (which frees the
 * reason's key at once). A served call keeps its `ackedAt`, which is what tells it from a cancelled one.
 */
export async function cancelCall(id: number, tableId: number): Promise<boolean> {
  return alone(`c${id}`, false, async () => {
    const payload = await getPayloadClient()
    const doc = await payload.findByID({ collection: 'table-calls', id, depth: 0, overrideAccess: true, disableErrors: true })
    if (!doc || doc.table !== tableId || (doc.status !== 'open' && doc.status !== 'coming')) return false
    await payload.update({ collection: 'table-calls', id, data: { status: 'canceled' }, overrideAccess: true })
    if (doc.status === 'coming') hub().pressed.delete(`${tableId}:${doc.reason}`)
    bump()
    return true
  })
}

export type AcceptResult = { ok: true; table: string } | { ok: false; by: string | null }

/** «دارم میام»: the first one wins; for everyone else the call is simply gone. */
export function acceptCall(id: number, staff: Staff): Promise<AcceptResult> {
  return alone<AcceptResult>(`c${id}`, { ok: false, by: null }, async () => {
    const payload = await getPayloadClient()
    const doc = await payload.findByID({ collection: 'table-calls', id, depth: 0, overrideAccess: true, disableErrors: true })
    if (!doc) return { ok: false, by: null }
    if (doc.status !== 'open') return { ok: false, by: doc.ackedName ? String(doc.ackedName) : null }
    if (!(await dutyMap()).get(doc.reason as CallReason)?.has(staff.id as number)) return { ok: false, by: null }
    const first = String(staff.name ?? '').trim().split(/\s+/)[0] || null
    await payload.update({ collection: 'table-calls', id, data: { status: 'coming', ackedBy: staff.id as number, ackedName: first, ackedAt: new Date().toISOString() }, overrideAccess: true })
    bump()
    return { ok: true, table: String(doc.tableName) }
  })
}
