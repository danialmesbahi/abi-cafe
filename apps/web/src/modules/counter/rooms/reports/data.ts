import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { getPayloadClient } from '@/lib/payload'
import { asMedia, relativeUrl } from '@/lib/media'

type Row = Record<string, unknown>
type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }

export interface Logbook {
  days: number
  views: number
  sessions: number
  qr: number
  trays: number
  surveys: number
  voices: number
  /** guests by hour of the day (Tehran), 0–23 */
  hours: number[]
  daily: { day: string; views: number; qr: number }[]
  topItems: { slug: string; title: string; opens: number; thumb: string | null }[]
  searches: { q: string; count: number }[]
  qrCodes: { code: string; opens: number }[]
  devices: { device: string; count: number }[]
  /** Google's page-experience numbers on guests' phones: the 75th percentile, as Google judges */
  vitals: { metric: 'LCP' | 'INP' | 'CLS'; p75: number; count: number }[]
}

/** The café's logbook for the last `days` days: first-party, cookieless counts only. */
export async function getLogbook(days: number): Promise<Logbook> {
  const payload = await getPayloadClient()
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const q = (query: unknown) => db.execute(query).then((r) => r.rows)
  const since = sql`now() - make_interval(days => ${days})`
  const [totals, hours, daily, items, searches, qr, devices, surveys, voices, vitals] = await Promise.all([
    q(sql`select count(*) filter (where name = 'page_view')::int as views,
                 count(distinct sid)::int as sessions,
                 count(*) filter (where name = 'qr_open')::int as qr,
                 count(*) filter (where name = 'menu_tray_add')::int as trays
          from analytics_events where created_at > ${since}`),
    q(sql`select extract(hour from created_at at time zone 'Asia/Tehran')::int as h, count(*)::int as n
          from analytics_events where name = 'page_view' and created_at > ${since} group by 1`),
    q(sql`select to_char(date_trunc('day', created_at at time zone 'Asia/Tehran'), 'YYYY-MM-DD') as day,
                 count(*) filter (where name = 'page_view')::int as views,
                 count(*) filter (where name = 'qr_open')::int as qr
          from analytics_events where created_at > ${since} group by 1 order by 1`),
    q(sql`select props->>'slug' as slug, max(props->>'title') as title, count(*)::int as opens
          from analytics_events where name = 'menu_item_open' and created_at > ${since}
          group by 1 order by 3 desc limit 8`),
    q(sql`select lower(trim(props->>'q')) as q, count(*)::int as count
          from analytics_events where name = 'menu_search' and created_at > ${since} and length(trim(props->>'q')) > 1
          group by 1 order by 2 desc limit 14`),
    q(sql`select coalesce(props->>'code', 'بدون کد') as code, count(*)::int as opens
          from analytics_events where name = 'qr_open' and created_at > ${since}
          group by 1 order by 2 desc limit 10`),
    q(sql`select coalesce(device::text, 'نامعلوم') as device, count(distinct sid)::int as count
          from analytics_events where created_at > ${since} group by 1 order by 2 desc`),
    q(sql`select count(*)::int as n from survey_responses where created_at > ${since}`),
    q(sql`select count(*)::int as n from voices where created_at > ${since}`),
    q(sql`select props->>'metric' as metric, percentile_cont(0.75) within group (order by (props->>'value')::float) as p75, count(*)::int as count
          from analytics_events where name = 'web_vital' and created_at > ${since} and props->>'metric' in ('LCP', 'INP', 'CLS')
          group by 1`),
  ])
  const slugs = items.map((r) => String(r.slug)).filter(Boolean)
  const menu = slugs.length ? await payload.find({ collection: 'menu-items', where: { slug: { in: slugs } }, depth: 1, limit: slugs.length, pagination: false, overrideAccess: true, select: { slug: true, image: true } }) : { docs: [] }
  const thumbOf = new Map(menu.docs.map((m) => [m.slug, relativeUrl(asMedia(m.image)?.sizes?.thumb?.url || asMedia(m.image)?.url) ?? null]))
  const t = totals[0] ?? {}
  const byHour = Array.from({ length: 24 }, () => 0)
  for (const r of hours) byHour[Number(r.h)] = Number(r.n)
  return {
    days,
    views: Number(t.views ?? 0),
    sessions: Number(t.sessions ?? 0),
    qr: Number(t.qr ?? 0),
    trays: Number(t.trays ?? 0),
    surveys: Number(surveys[0]?.n ?? 0),
    voices: Number(voices[0]?.n ?? 0),
    hours: byHour,
    daily: daily.map((r) => ({ day: String(r.day), views: Number(r.views), qr: Number(r.qr) })),
    topItems: items.map((r) => ({ slug: String(r.slug), title: String(r.title ?? r.slug), opens: Number(r.opens), thumb: thumbOf.get(String(r.slug)) ?? null })),
    searches: searches.map((r) => ({ q: String(r.q), count: Number(r.count) })),
    qrCodes: qr.map((r) => ({ code: String(r.code), opens: Number(r.opens) })),
    devices: devices.map((r) => ({ device: String(r.device), count: Number(r.count) })),
    vitals: (['LCP', 'INP', 'CLS'] as const).flatMap((metric) => {
      const r = vitals.find((v) => v.metric === metric)
      return r ? [{ metric, p75: Number(r.p75), count: Number(r.count) }] : []
    }),
  }
}
