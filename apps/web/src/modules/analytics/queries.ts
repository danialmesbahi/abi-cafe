import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

type Row = Record<string, unknown>
type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }

/** Aggregations the Local API cannot express (GROUP BY). Read-only, parameterised. */
async function rows(payload: Payload, q: unknown): Promise<Row[]> {
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const res = await db.execute(q)
  return res.rows
}

export interface Insights {
  pendingVoices: number
  views7d: number
  qrOpens7d: number
  sessions7d: number
  surveyResponses7d: number
  voices7d: number
  topItems: { slug: string; title: string; opens: number }[]
  topCategories: { slug: string; views: number }[]
  qrByCode: { code: string; opens: number }[]
  searches: { q: string; count: number }[]
  daily: { day: string; views: number; qr: number }[]
}

export async function getInsights(payload: Payload): Promise<Insights> {
  const since7 = new Date(Date.now() - 7 * 864e5).toISOString()
  const count = async (collection: 'voices' | 'survey-responses' | 'analytics-events', where: object) =>
    (await payload.count({ collection, where: where as never, overrideAccess: true })).totalDocs

  const [pendingVoices, views7d, qrOpens7d, surveyResponses7d, voices7d] = await Promise.all([
    count('voices', { status: { equals: 'pending' } }),
    count('analytics-events', { and: [{ name: { equals: 'page_view' } }, { createdAt: { greater_than: since7 } }] }),
    count('analytics-events', { and: [{ name: { equals: 'qr_open' } }, { createdAt: { greater_than: since7 } }] }),
    count('survey-responses', { createdAt: { greater_than: since7 } }),
    count('voices', { createdAt: { greater_than: since7 } }),
  ])

  const [sessions, items, cats, qr, searches, daily] = await Promise.all([
    rows(payload, sql`select count(distinct sid)::int as n from analytics_events where created_at > now() - interval '7 days'`),
    rows(
      payload,
      sql`select props->>'slug' as slug, max(props->>'title') as title, count(*)::int as opens
          from analytics_events where name = 'menu_item_open' and created_at > now() - interval '30 days'
          group by 1 order by 3 desc limit 8`,
    ),
    rows(
      payload,
      sql`select props->>'slug' as slug, count(*)::int as views
          from analytics_events where name = 'menu_category_view' and created_at > now() - interval '30 days'
          group by 1 order by 2 desc limit 8`,
    ),
    rows(
      payload,
      sql`select coalesce(props->>'code', '-') as code, count(*)::int as opens
          from analytics_events where name = 'qr_open' and created_at > now() - interval '30 days'
          group by 1 order by 2 desc limit 8`,
    ),
    rows(
      payload,
      sql`select lower(props->>'q') as q, count(*)::int as count
          from analytics_events where name = 'menu_search' and created_at > now() - interval '30 days'
          group by 1 order by 2 desc limit 8`,
    ),
    rows(
      payload,
      sql`select to_char(date_trunc('day', created_at), 'YYYY-MM-DD') as day,
                 count(*) filter (where name = 'page_view')::int as views,
                 count(*) filter (where name = 'qr_open')::int as qr
          from analytics_events where created_at > now() - interval '14 days'
          group by 1 order by 1`,
    ),
  ])

  return {
    pendingVoices,
    views7d,
    qrOpens7d,
    sessions7d: Number(sessions[0]?.n ?? 0),
    surveyResponses7d,
    voices7d,
    topItems: items.map((r) => ({ slug: String(r.slug), title: String(r.title ?? r.slug), opens: Number(r.opens) })),
    topCategories: cats.map((r) => ({ slug: String(r.slug), views: Number(r.views) })),
    qrByCode: qr.map((r) => ({ code: String(r.code), opens: Number(r.opens) })),
    searches: searches.map((r) => ({ q: String(r.q), count: Number(r.count) })),
    daily: daily.map((r) => ({ day: String(r.day), views: Number(r.views), qr: Number(r.qr) })),
  }
}
