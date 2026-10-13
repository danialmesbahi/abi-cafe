import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { getPayloadClient } from '@/lib/payload'

/**
 * «دیدبانی»: what the engine room watches, all from the site's own first-party log (no cookies,
 * no IPs, no names): who is on the site now, the guest's path from the QR to the tray, how fast
 * each page is on real phones, what breaks, what is knocked on in vain, and the machinery's health.
 */
type Row = Record<string, unknown>
type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }

export interface Watch {
  now: { visitors: number; pages: { path: string; n: number }[]; sources: { source: string; n: number }[] }
  today: { views: number; visitors: number }
  funnel: { step: string; n: number }[]
  speed: { path: string; lcp: number | null; inp: number | null; cls: number | null; n: number }[]
  errors: { kind: 'client' | 'server'; msg: string; path: string; n: number; last: string }[]
  missing: { path: string; n: number; last: string }[]
  health: { dbMs: number | null; games: boolean | null; locked: number; passes: number }
}

const num = (v: unknown) => (v == null ? null : Number(v))

export async function getWatch(): Promise<Watch> {
  const payload = await getPayloadClient()
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const q = (query: unknown) => db.execute(query).then((r) => r.rows)
  const t0 = Date.now()
  const ping = await q(sql`select 1`).then(() => Date.now() - t0).catch(() => null)
  const midnight = sql`(date_trunc('day', now() at time zone 'Asia/Tehran') at time zone 'Asia/Tehran')`
  const week = sql`now() - interval '7 days'`

  const [visitors, pages, sources, today, funnel, speed, errors, missing, locked, passes, games] = await Promise.all([
    q(sql`select count(distinct sid)::int as n from analytics_events where created_at > now() - interval '5 minutes' and sid <> 'server'`),
    q(sql`select path, count(*)::int as n from analytics_events
          where name = 'page_view' and created_at > now() - interval '5 minutes' group by path order by n desc limit 6`),
    q(sql`select coalesce(nullif(source, ''), 'مستقیم') as source, count(distinct sid)::int as n from analytics_events
          where created_at > now() - interval '30 minutes' and sid <> 'server' group by 1 order by n desc limit 5`),
    q(sql`select count(*) filter (where name = 'page_view')::int as views, count(distinct sid) filter (where sid <> 'server')::int as visitors
          from analytics_events where created_at > ${midnight}`),
    q(sql`select count(distinct sid) filter (where name = 'qr_open')::int as qr,
                 count(distinct sid) filter (where name = 'page_view' and (path = '/menu' or path like '/m/%' or path = '/m'))::int as menu,
                 count(distinct sid) filter (where name = 'menu_item_open')::int as item,
                 count(distinct sid) filter (where name = 'menu_tray_add')::int as tray
          from analytics_events where created_at > ${week}`),
    q(sql`select path,
                 percentile_cont(0.75) within group (order by (props->>'value')::float) filter (where props->>'metric' = 'LCP') as lcp,
                 percentile_cont(0.75) within group (order by (props->>'value')::float) filter (where props->>'metric' = 'INP') as inp,
                 percentile_cont(0.75) within group (order by (props->>'value')::float) filter (where props->>'metric' = 'CLS') as cls,
                 count(*)::int as n
          from analytics_events where name = 'web_vital' and created_at > ${week}
          group by path order by n desc limit 8`),
    q(sql`select name, props->>'msg' as msg, path, count(*)::int as n, max(created_at) as last
          from analytics_events where name in ('client_error', 'server_error') and created_at > ${week}
          group by name, props->>'msg', path order by last desc limit 12`),
    q(sql`select path, count(*)::int as n, max(created_at) as last from analytics_events
          where name = 'not_found' and created_at > ${week} group by path order by n desc limit 10`),
    q(sql`select count(*)::int as n from users where lock_until > now()`).catch(() => [{ n: 0 }]),
    q(sql`select count(*)::int as n from game_passes where status = 'active' and expires_at > now()`).catch(() => [{ n: 0 }]),
    fetch(`${process.env.GAMES_INTERNAL_URL || 'http://127.0.0.1:2567'}/health`, { cache: 'no-store', signal: AbortSignal.timeout(2000) })
      .then((r) => r.ok)
      .catch(() => false),
  ])

  const f = funnel[0] ?? {}
  return {
    now: {
      visitors: Number(visitors[0]?.n ?? 0),
      pages: pages.map((r) => ({ path: String(r.path), n: Number(r.n) })),
      sources: sources.map((r) => ({ source: String(r.source), n: Number(r.n) })),
    },
    today: { views: Number(today[0]?.views ?? 0), visitors: Number(today[0]?.visitors ?? 0) },
    funnel: [
      { step: 'اسکن QR', n: Number(f.qr ?? 0) },
      { step: 'منو را دید', n: Number(f.menu ?? 0) },
      { step: 'آیتمی را باز کرد', n: Number(f.item ?? 0) },
      { step: 'به سینی اضافه کرد', n: Number(f.tray ?? 0) },
    ],
    speed: speed.map((r) => ({ path: String(r.path), lcp: num(r.lcp), inp: num(r.inp), cls: num(r.cls), n: Number(r.n) })),
    errors: errors.map((r) => ({ kind: r.name === 'server_error' ? 'server' : 'client', msg: String(r.msg ?? ''), path: String(r.path), n: Number(r.n), last: new Date(String(r.last)).toISOString() })),
    missing: missing.map((r) => ({ path: String(r.path), n: Number(r.n), last: new Date(String(r.last)).toISOString() })),
    health: { dbMs: ping, games, locked: Number(locked[0]?.n ?? 0), passes: Number(passes[0]?.n ?? 0) },
  }
}
