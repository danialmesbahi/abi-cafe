import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import QRCode from 'qrcode'
import { getPayloadClient } from '@/lib/payload'
import { SITE_URL } from '@/lib/site'
import { tehranDate } from '@/lib/tehran'
import { callDuties } from '@/modules/tables/calls'
import type { CallReason, TableState } from '@/modules/tables/limits'
import type { Staff } from '../../session'

type Row = Record<string, unknown>
type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }

export interface Table {
  id: number
  name: string
  code: string
  state: TableState
  /** where the card's QR leads, and the QR itself (none for a blocked table: it is never printed again) */
  url: string
  qr: string | null
  createdAt: string
  blockedAt: string | null
  /** scans of its QR: since midnight (Tehran), the last 7 and 30 days; guests (tabs) in 30 days */
  today: number
  week: number
  month: number
  guests: number
}

export interface TablesBoard {
  tables: Table[]
  /** the address printed cards lead to; a local run's cards would not work outside this network */
  site: string
  local: boolean
  /** who answers each reason guests can call for, and everyone who could */
  duties: Record<CallReason, number[]>
  people: { id: number; name: string }[]
}

export const tableUrl = (code: string) => `${SITE_URL}/m/${code}`

/** The card's QR: one navy path, ECC «Q» (a printed card gets scratched and splashed). */
const qrSvg = (url: string) => QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'Q', color: { dark: '#1b2563', light: '#0000' } })

export async function getTables(staff: Staff): Promise<TablesBoard> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'cafe-tables', sort: 'createdAt', limit: 500, pagination: false, depth: 0, user: staff, overrideAccess: false })

  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  // Iran keeps +03:30 all year (no summer time since 2022)
  const midnight = new Date(`${tehranDate()}T00:00:00+03:30`).getTime()
  const since = (ms: number) => sql`${new Date(ms).toISOString()}::timestamptz`
  const rows = docs.length
    ? await db
        .execute(
          sql`select substr(source, 4) as code,
                     count(*) filter (where created_at >= ${since(midnight)})::int as today,
                     count(*) filter (where created_at >= ${since(Date.now() - 7 * 864e5)})::int as week,
                     count(*)::int as month,
                     count(distinct sid)::int as guests
              from analytics_events
              where name = 'qr_open' and source like 'qr:%' and created_at >= ${since(Date.now() - 30 * 864e5)}
              group by 1`,
        )
        .then((r) => r.rows)
        .catch(() => [] as Row[])
    : []
  const scans = new Map(rows.map((r) => [String(r.code), r]))
  const num = (v: unknown) => Number(v ?? 0) || 0

  const tables = await Promise.all(
    docs.map(async (d) => {
      const code = String(d.code)
      const state = d.status as TableState
      const s = scans.get(code)
      const url = tableUrl(code)
      return {
        id: d.id as number,
        name: String(d.name),
        code,
        state,
        url,
        qr: state === 'blocked' ? null : await qrSvg(url),
        createdAt: String(d.createdAt),
        blockedAt: d.blockedAt ? String(d.blockedAt) : null,
        today: num(s?.today),
        week: num(s?.week),
        month: num(s?.month),
        guests: num(s?.guests),
      } satisfies Table
    }),
  )
  const [duties, people] = await Promise.all([
    callDuties(),
    payload.find({ collection: 'users', where: { active: { not_equals: false } }, sort: 'name', limit: 200, pagination: false, depth: 0, overrideAccess: true, select: { name: true } }),
  ])
  return { duties, people: people.docs.map((u) => ({ id: u.id as number, name: String(u.name ?? '') })), tables, site: SITE_URL.replace(/^https?:\/\//, ''), local: /localhost|127\.0\.0\.1|^http:\/\/(10|192\.168)\./.test(SITE_URL) }
}
