import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import { ratingBounds } from '@abi/contracts/constants'
import { getPayloadClient } from '@/lib/payload'
import { toFaDigits } from '@/lib/persian'
import { asMedia, relativeUrl } from '@/lib/media'
import { toQuestionShapes, type StoredQuestion } from '@/modules/surveys/shape'
import { RANGES, type RangeKey } from './ranges'

type Row = Record<string, unknown>
type Drizzle = { execute: (q: unknown) => Promise<{ rows: Row[] }> }

/** A number for the chosen days and for the same stretch just before them. */
export interface Pair {
  now: number
  prev: number
}
/** A share of two counts (0–1), or null when there was nothing to share. */
export interface Rate {
  now: number | null
  prev: number | null
}
export interface ItemRow {
  slug: string
  title: string
  thumb: string | null
  opens: number
  /** guests who opened it, and how many of them put it on the tray */
  guests: number
  picks: number
}
export interface Ranked {
  label: string
  count: number
}

export interface Stats {
  range: RangeKey
  /** Tehran days the window covers (1 for today) */
  days: number
  window: { from: string; to: string; prevFrom: string; prevTo: string }
  guests: {
    sessions: Pair
    views: Pair
    qrSessions: Pair
    qr: Pair
    /** guests per bucket (an hour for today, else a day), this stretch and the one before */
    trend: { now: number[]; prev: number[]; hourly: boolean; labels: string[] }
    /** guests by weekday (Saturday first) × Tehran hour */
    heat: number[][]
    sources: Ranked[]
    qrCodes: Ranked[]
    pages: Ranked[]
    devices: Ranked[]
    reads: Pair
    readSeconds: number | null
  }
  menu: {
    sessions: Pair
    openSessions: Pair
    traySessions: Pair
    mapSessions: Pair
    opens: Pair
    trays: Pair
    items: ItemRow[]
    /** what went on the tray most (adds, from anywhere: the list, the sheet, the homepage) */
    onTray: Ranked[]
    /** opened often, rarely put on the tray */
    missed: ItemRow[]
    categories: Ranked[]
    searches: Ranked[]
    ways: Ranked[]
  }
  voices: {
    recSessions: Pair
    submits: Pair
    arrived: Pair
    pending: number
    plays: Pair
    listeners: Pair
    reachAvg: number | null
    finished: number | null
    top: Ranked[]
  }
  music: { plays: Pair; listeners: Pair; top: Ranked[] }
  surveys: {
    starts: Pair
    responses: Pair
    rating: Rate
    ratings: number
    /** answers to «امتیاز» questions, 1 to 5 */
    ratingSpread: number[]
    moods: Ranked[]
    medianSec: number | null
    bySurvey: { title: string; responses: number; rating: number | null }[]
  }
  games: { issued: Pair; used: Pair; waiting: number; revoked: number }
  health: {
    vitals: { metric: 'LCP' | 'INP' | 'CLS'; p75: number; count: number }[]
    clientErrors: Pair
    notFound: Pair
    serverErrors: Pair
    missingPages: Ranked[]
  }
}

const DAY = 864e5
const TEHRAN = 3.5 * 36e5 // Iran keeps +03:30 all year
const MENU_EVENTS = sql`('menu_category_view', 'menu_item_open', 'menu_search', 'menu_tray_add', 'menu_flavor_map')`

/** The window for a range: from Tehran midnight `days − 1` days ago until now; the one before is as long and ends as far back. */
export function windowOf(range: RangeKey, now = Date.now()) {
  const days = RANGES[range].days
  const today = Math.floor((now + TEHRAN) / DAY) * DAY - TEHRAN
  const from = today - (days - 1) * DAY
  return { days, from, to: now, prevFrom: from - days * DAY, prevTo: now - days * DAY }
}

const HOSTS: [RegExp, string][] = [
  [/instagram|^l\.instagram/, 'اینستاگرام'],
  [/google/, 'گوگل'],
  [/t\.me|telegram/, 'تلگرام'],
  [/whatsapp|wa\.me/, 'واتس‌اپ'],
  [/bing/, 'بینگ'],
  [/neshan/, 'نشان'],
  [/balad/, 'بلد'],
]
const sourceLabel = (s: string) => (s === 'qr' ? 'QR میزها' : s === 'direct' ? 'مستقیم یا نامعلوم' : (HOSTS.find(([re]) => re.test(s))?.[1] ?? s.replace(/^www\./, '')))

const PAGES: [RegExp, string][] = [
  [/^\/$/, 'صفحه اول'],
  [/^\/menu/, 'منو'],
  [/^\/voices/, 'صداها'],
  [/^\/surveys/, 'نظرسنجی'],
  [/^\/journal/, 'مجله'],
  [/^\/games/, 'بازی‌ها'],
  [/^\/about/, 'درباره آبی'],
  [/^\/music|^\/gramophone/, 'گرامافون'],
]
const pageLabel = (p: string) => {
  const path = p.replace(/^\/en(?=\/|$)/, '') || '/'
  return PAGES.find(([re]) => re.test(path))?.[1] ?? toFaDigits(path)
}
const WAYS: Record<string, string> = {
  list: 'فهرست منو',
  search: 'جستجو',
  map: 'نقشه طعم',
  picks: 'پیشنهادهای صفحه اول',
  season: 'آیتم‌های فصل',
  surprise: 'تاس',
  related: 'آیتم‌های مشابه',
  add: 'دکمه افزودن',
}
const DEVICES: Record<string, string> = { mobile: 'گوشی', tablet: 'تبلت', desktop: 'رایانه' }

const n = (v: unknown) => Number(v ?? 0) || 0
const pair = (a: Row | undefined, b: Row | undefined, k: string): Pair => ({ now: n(a?.[k]), prev: n(b?.[k]) })
/** fold rows of label/count into a ranked list, merging labels that read the same */
function rank(rows: Row[], label: (r: Row) => string, limit = 8): Ranked[] {
  const m = new Map<string, number>()
  for (const r of rows) {
    const l = label(r)
    m.set(l, (m.get(l) ?? 0) + n(r.count))
  }
  return [...m].map(([l, count]) => ({ label: l, count })).sort((a, b) => b.count - a.count).slice(0, limit)
}

/** Everything the stats room shows, for one range: first-party, cookieless counts only, gathered on the server. */
export async function getStats(range: RangeKey): Promise<Stats> {
  const payload = await getPayloadClient()
  const db = (payload.db as unknown as { drizzle: Drizzle }).drizzle
  const q = (query: unknown) => db.execute(query).then((r) => r.rows)
  const w = windowOf(range)
  const ts = (ms: number) => sql`${new Date(ms).toISOString()}::timestamptz`
  const [from, to, prevFrom, prevTo] = [ts(w.from), ts(w.to), ts(w.prevFrom), ts(w.prevTo)]
  const inNow = sql`created_at >= ${from} and created_at < ${to}`
  const hourly = range === 'today'
  const bucket = hourly ? 3600 : 86400

  const totals = (a: unknown, b: unknown) =>
    q(sql`select count(distinct sid) filter (where name = 'page_view')::int as sessions,
                 count(*) filter (where name = 'page_view')::int as views,
                 count(distinct sid) filter (where name = 'qr_open')::int as qr_sessions,
                 count(*) filter (where name = 'qr_open')::int as qr,
                 count(distinct sid) filter (where name in ${MENU_EVENTS} or (name = 'page_view' and path ~ '^(/en)?/menu'))::int as menu_sessions,
                 count(distinct sid) filter (where name = 'menu_item_open')::int as open_sessions,
                 count(distinct sid) filter (where name = 'menu_tray_add')::int as tray_sessions,
                 count(distinct sid) filter (where name = 'menu_flavor_map')::int as map_sessions,
                 count(*) filter (where name = 'menu_item_open')::int as opens,
                 count(*) filter (where name = 'menu_tray_add')::int as trays,
                 count(distinct sid) filter (where name = 'voice_record_start')::int as rec_sessions,
                 count(*) filter (where name = 'voice_submit')::int as submits,
                 count(*) filter (where name = 'voice_play')::int as vplays,
                 count(distinct sid) filter (where name = 'voice_play')::int as vlisteners,
                 count(*) filter (where name = 'music_play')::int as mplays,
                 count(distinct sid) filter (where name = 'music_play')::int as mlisteners,
                 count(distinct sid) filter (where name = 'survey_start')::int as sstarts,
                 count(*) filter (where name = 'article_read')::int as reads,
                 count(*) filter (where name = 'client_error')::int as cerr,
                 count(*) filter (where name = 'not_found')::int as nf,
                 count(*) filter (where name = 'server_error')::int as serr
          from analytics_events where created_at >= ${a} and created_at < ${b}`).then((r) => r[0])
  const tables = (a: unknown, b: unknown) =>
    q(sql`select (select count(*) from voices where created_at >= ${a} and created_at < ${b})::int as arrived,
                 (select count(*) from game_passes where created_at >= ${a} and created_at < ${b})::int as issued,
                 (select count(*) from game_passes where activated_at >= ${a} and activated_at < ${b})::int as used`).then((r) => r[0])

  const [cur, prev, tNow, tPrev, trend, heat, items, trayTop, cats, searches, ways, qrCodes, sources, pages, devices, reads, voiceTop, reach, musicTop, vitals, missing, standing] =
    await Promise.all([
      totals(from, to),
      totals(prevFrom, prevTo),
      tables(from, to),
      tables(prevFrom, prevTo),
      q(sql`select (created_at >= ${from}) as cur,
                   floor(extract(epoch from created_at - case when created_at >= ${from} then ${from} else ${prevFrom} end) / ${sql.raw(String(bucket))})::int as b,
                   count(distinct sid)::int as n
            from analytics_events
            where name = 'page_view' and ((created_at >= ${from} and created_at < ${to}) or (created_at >= ${prevFrom} and created_at < ${prevTo}))
            group by 1, 2`),
      q(sql`select extract(dow from created_at at time zone 'Asia/Tehran')::int as d,
                   extract(hour from created_at at time zone 'Asia/Tehran')::int as h,
                   count(distinct sid)::int as n
            from analytics_events where name = 'page_view' and ${inNow} group by 1, 2`),
      // per item: how often it was opened, by how many guests, and how many of them put it on the tray
      q(sql`with opened as (select props->>'slug' as slug, sid, count(*) as n, max(props->>'title') as title
                              from analytics_events where name = 'menu_item_open' and ${inNow} and props->>'slug' is not null group by 1, 2),
                 added as (select distinct props->>'slug' as slug, sid from analytics_events where name = 'menu_tray_add' and ${inNow})
            select o.slug, max(o.title) as title, sum(o.n)::int as opens, count(*)::int as guests, count(a.sid)::int as picked
            from opened o left join added a on a.slug = o.slug and a.sid = o.sid
            group by 1 order by 3 desc limit 40`),
      q(sql`select props->>'slug' as slug, count(*)::int as count
            from analytics_events where name = 'menu_tray_add' and ${inNow} and props->>'slug' is not null group by 1 order by 2 desc limit 10`),
      q(sql`select props->>'slug' as slug, count(*)::int as count
            from analytics_events where name = 'menu_category_view' and ${inNow} group by 1 order by 2 desc limit 10`),
      q(sql`select lower(trim(props->>'q')) as q, count(*)::int as count
            from analytics_events where name = 'menu_search' and ${inNow} and length(trim(props->>'q')) > 1
            group by 1 order by 2 desc limit 10`),
      q(sql`select coalesce(props->>'via', 'list') as via, count(*)::int as count
            from analytics_events where name = 'menu_item_open' and ${inNow} group by 1`),
      // a table from «میزها و QR» by its name (paused and blocked tables' scans arrive without a code)
      q(sql`select coalesce(e.props->>'code', '') as code, max(t.name) as table_name, count(*)::int as count
            from analytics_events e left join cafe_tables t on t.code = e.props->>'code'
            where e.name = 'qr_open' and e.created_at >= ${from} and e.created_at < ${to} group by 1 order by 3 desc limit 10`),
      q(sql`select src, count(*)::int as count from (
              select case when bool_or(name = 'qr_open' or source like 'qr%') then 'qr' else coalesce(max(ref), 'direct') end as src
              from analytics_events where name in ('page_view', 'qr_open') and ${inNow} group by sid) s
            group by 1 order by 2 desc limit 12`),
      q(sql`select path, count(*)::int as count from analytics_events where name = 'page_view' and ${inNow} group by 1 order by 2 desc limit 30`),
      q(sql`select coalesce(device::text, 'نامعلوم') as device, count(distinct sid)::int as count
            from analytics_events where name = 'page_view' and ${inNow} group by 1 order by 2 desc`),
      q(sql`select avg((props->>'seconds')::float) as s from analytics_events where name = 'article_read' and ${inNow} and props->>'seconds' ~ '^[0-9.]+$'`),
      q(sql`select props->>'id' as id, max(props->>'title') as title, count(*)::int as count
            from analytics_events where name = 'voice_play' and ${inNow} and props->>'id' is not null group by 1 order by 3 desc limit 6`),
      q(sql`select avg(least(100, greatest(0, (props->>'reach')::float))) as avg,
                   avg(case when (props->>'reach')::float >= 95 then 1 else 0 end) as fin, count(*)::int as n
            from analytics_events where name = 'voice_reach' and ${inNow} and props->>'reach' ~ '^[0-9.]+$'`),
      q(sql`select props->>'id' as id, max(props->>'title') as title, count(*)::int as count
            from analytics_events where name = 'music_play' and ${inNow} and props->>'id' is not null group by 1 order by 3 desc limit 6`),
      q(sql`select props->>'metric' as metric, percentile_cont(0.75) within group (order by (props->>'value')::float) as p75, count(*)::int as count
            from analytics_events where name = 'web_vital' and ${inNow} and props->>'metric' in ('LCP', 'INP', 'CLS') group by 1`),
      q(sql`select path, count(*)::int as count from analytics_events where name = 'not_found' and ${inNow} group by 1 order by 2 desc limit 6`),
      q(sql`select (select count(*) from voices where status = 'pending')::int as pending,
                   (select count(*) from game_passes where status = 'new' and expires_at > now())::int as waiting,
                   (select count(*) from game_passes where status = 'revoked' and updated_at >= ${from})::int as revoked`),
    ])

  // the menu's own words: thumbnails for items, names for categories, titles for tapes and records
  const slugs = [...new Set([...items, ...trayTop].map((r) => String(r.slug)))]
  const [menu, catDocs, voiceDocs, trackDocs, surveyDocs, responses] = await Promise.all([
    slugs.length
      ? payload.find({ collection: 'menu-items', where: { slug: { in: slugs } }, depth: 1, limit: slugs.length, pagination: false, overrideAccess: true, select: { slug: true, title: true, image: true } })
      : { docs: [] },
    cats.length
      ? payload.find({ collection: 'menu-categories', where: { slug: { in: cats.map((c) => String(c.slug)) } }, depth: 0, limit: 20, pagination: false, overrideAccess: true, select: { slug: true, title: true } })
      : { docs: [] },
    voiceTop.length
      ? payload.find({ collection: 'voices', where: { id: { in: voiceTop.map((v) => String(v.id)) } }, depth: 0, limit: 10, pagination: false, overrideAccess: true, select: { title: true, displayName: true } })
      : { docs: [] },
    musicTop.length
      ? payload.find({ collection: 'tracks', where: { id: { in: musicTop.map((v) => String(v.id)) } }, depth: 0, limit: 10, pagination: false, overrideAccess: true, select: { title: true } })
      : { docs: [] },
    payload.find({ collection: 'surveys', depth: 0, limit: 200, pagination: false, overrideAccess: true, select: { title: true, questions: true } }),
    payload.find({
      collection: 'survey-responses',
      where: { createdAt: { greater_than_equal: new Date(w.prevFrom).toISOString() } },
      depth: 0,
      limit: 20000,
      pagination: false,
      overrideAccess: true,
      select: { survey: true, answers: true, elapsedSec: true, createdAt: true },
    }),
  ])

  const itemOf = new Map(menu.docs.map((m) => [m.slug, m]))
  const rows: ItemRow[] = items.map((r) => {
    const m = itemOf.get(String(r.slug))
    const img = asMedia(m?.image)
    return {
      slug: String(r.slug),
      title: String(m?.title ?? r.title ?? r.slug),
      thumb: relativeUrl(img?.sizes?.thumb?.url || img?.url) ?? null,
      opens: n(r.opens),
      guests: n(r.guests),
      picks: n(r.picked),
    }
  })
  const catTitle = new Map(catDocs.docs.map((c) => [c.slug, c.title]))
  const voiceTitle = new Map(voiceDocs.docs.map((v) => [String(v.id), v.title || (v.displayName ? `صدای ${v.displayName}` : '')]))
  const trackTitle = new Map(trackDocs.docs.map((t) => [String(t.id), t.title]))

  // surveys: «امتیاز» answers on one 1–5 line, the guests' moods, and how long a whole answer took
  const shapes = new Map<string, { title: string; ratings: Map<string, { min: number; max: number }>; moods: Set<string> }>()
  for (const s of surveyDocs.docs) {
    const qs = toQuestionShapes((s.questions ?? []) as StoredQuestion[])
    shapes.set(String(s.id), {
      title: String(s.title ?? ''),
      ratings: new Map(qs.filter((x) => x.type === 'rating').map((x) => [x.id, ratingBounds(x)])),
      moods: new Set(qs.filter((x) => x.type === 'mood').map((x) => x.id)),
    })
  }
  const spread = [0, 0, 0, 0, 0]
  const moods = new Map<string, number>()
  const secs: number[] = []
  const per = new Map<string, { responses: number; sum: number; n: number }>()
  let rNow = 0
  let rPrev = 0
  let sumNow = 0
  let sumPrev = 0
  let cntNow = 0
  let cntPrev = 0
  for (const r of responses.docs) {
    const at = new Date(r.createdAt).getTime()
    const isNow = at >= w.from
    if (!isNow && at >= w.prevTo) continue
    const sid = String(typeof r.survey === 'object' && r.survey ? r.survey.id : r.survey)
    const shape = shapes.get(sid)
    const answers = (r.answers && typeof r.answers === 'object' ? r.answers : {}) as Record<string, unknown>
    if (isNow) {
      rNow++
      if (typeof r.elapsedSec === 'number' && r.elapsedSec > 0) secs.push(r.elapsedSec)
    } else rPrev++
    const row = isNow && shape ? (per.get(sid) ?? per.set(sid, { responses: 0, sum: 0, n: 0 }).get(sid)!) : null
    if (row) row.responses++
    for (const [qid, b] of shape?.ratings ?? []) {
      const v = answers[qid]
      if (typeof v !== 'number' || b.max <= b.min) continue
      const five = 1 + ((Math.min(b.max, Math.max(b.min, v)) - b.min) / (b.max - b.min)) * 4
      if (isNow) {
        sumNow += five
        cntNow++
        spread[Math.min(4, Math.max(0, Math.round(five) - 1))]!++
        row!.sum += five
        row!.n++
      } else {
        sumPrev += five
        cntPrev++
      }
    }
    if (isNow) for (const qid of shape?.moods ?? []) for (const m of [answers[qid]].flat()) if (typeof m === 'string') moods.set(m, (moods.get(m) ?? 0) + 1)
  }
  secs.sort((a, b) => a - b)

  const trendNow = Array.from({ length: hourly ? 24 : w.days }, () => 0)
  const trendPrev = [...trendNow]
  for (const r of trend) {
    const arr = r.cur ? trendNow : trendPrev
    const b = n(r.b)
    if (b >= 0 && b < arr.length) arr[b] = n(r.n)
  }
  if (hourly) {
    // an hour that has not come yet today is not a zero
    const hoursSoFar = Math.floor((w.to - w.from) / 36e5) + 1
    trendNow.length = Math.min(24, hoursSoFar)
  }
  const dayFmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'short', timeZone: 'Asia/Tehran' })
  const labels = hourly ? Array.from({ length: 24 }, (_, h) => String(h)) : trendNow.map((_, i) => dayFmt.format(new Date(w.from + i * DAY + 12 * 36e5)))

  const grid = Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => 0))
  for (const r of heat) grid[(n(r.d) + 1) % 7]![n(r.h)] = n(r.n) // Sunday is 0 in Postgres; the week starts on Saturday

  const iso = (ms: number) => new Date(ms).toISOString()
  const vit = (['LCP', 'INP', 'CLS'] as const).flatMap((metric) => {
    const r = vitals.find((v) => v.metric === metric)
    return r ? [{ metric, p75: Number(r.p75), count: n(r.count) }] : []
  })

  return {
    range,
    days: w.days,
    window: { from: iso(w.from), to: iso(w.to), prevFrom: iso(w.prevFrom), prevTo: iso(w.prevTo) },
    guests: {
      sessions: pair(cur, prev, 'sessions'),
      views: pair(cur, prev, 'views'),
      qrSessions: pair(cur, prev, 'qr_sessions'),
      qr: pair(cur, prev, 'qr'),
      trend: { now: trendNow, prev: trendPrev, hourly, labels },
      heat: grid,
      sources: rank(sources, (r) => sourceLabel(String(r.src))),
      qrCodes: qrCodes.map((r) => ({ label: r.table_name ? String(r.table_name) : String(r.code) ? `میز ${toFaDigits(String(r.code).replace(/^t/i, ''))}` : 'QR بدون میز', count: n(r.count) })),
      pages: rank(pages, (r) => pageLabel(String(r.path))),
      devices: devices.map((r) => ({ label: DEVICES[String(r.device)] ?? 'نامعلوم', count: n(r.count) })),
      reads: pair(cur, prev, 'reads'),
      readSeconds: reads[0]?.s == null ? null : Number(reads[0].s),
    },
    menu: {
      sessions: pair(cur, prev, 'menu_sessions'),
      openSessions: pair(cur, prev, 'open_sessions'),
      traySessions: pair(cur, prev, 'tray_sessions'),
      mapSessions: pair(cur, prev, 'map_sessions'),
      opens: pair(cur, prev, 'opens'),
      trays: pair(cur, prev, 'trays'),
      items: rows.slice(0, 10),
      onTray: trayTop.map((r) => ({ label: String(itemOf.get(String(r.slug))?.title ?? r.slug), count: n(r.count) })),
      missed: rows
        .filter((r) => r.opens >= 5)
        .sort((a, b) => a.picks / a.guests - b.picks / b.guests || b.opens - a.opens)
        .slice(0, 5),
      categories: cats.map((r) => ({ label: String(catTitle.get(String(r.slug)) ?? r.slug), count: n(r.count) })),
      searches: searches.map((r) => ({ label: String(r.q), count: n(r.count) })),
      ways: rank(ways, (r) => WAYS[String(r.via)] ?? String(r.via)),
    },
    voices: {
      recSessions: pair(cur, prev, 'rec_sessions'),
      submits: pair(cur, prev, 'submits'),
      arrived: pair(tNow, tPrev, 'arrived'),
      pending: n(standing[0]?.pending),
      plays: pair(cur, prev, 'vplays'),
      listeners: pair(cur, prev, 'vlisteners'),
      reachAvg: n(reach[0]?.n) ? Number(reach[0]!.avg) : null,
      finished: n(reach[0]?.n) ? Number(reach[0]!.fin) : null,
      top: voiceTop.map((r) => ({ label: voiceTitle.get(String(r.id)) || String(r.title ?? '') || 'صدای بی‌نام', count: n(r.count) })),
    },
    music: {
      plays: pair(cur, prev, 'mplays'),
      listeners: pair(cur, prev, 'mlisteners'),
      top: musicTop.map((r) => ({ label: String(trackTitle.get(String(r.id)) ?? r.title ?? 'صفحه بی‌نام'), count: n(r.count) })),
    },
    surveys: {
      starts: pair(cur, prev, 'sstarts'),
      responses: { now: rNow, prev: rPrev },
      rating: { now: cntNow ? sumNow / cntNow : null, prev: cntPrev ? sumPrev / cntPrev : null },
      ratings: cntNow,
      ratingSpread: spread,
      moods: [...moods].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count),
      medianSec: secs.length ? secs[Math.floor(secs.length / 2)]! : null,
      bySurvey: [...per]
        .map(([id, p]) => ({ title: shapes.get(id)?.title ?? '', responses: p.responses, rating: p.n ? p.sum / p.n : null }))
        .sort((a, b) => b.responses - a.responses)
        .slice(0, 6),
    },
    games: { issued: pair(tNow, tPrev, 'issued'), used: pair(tNow, tPrev, 'used'), waiting: n(standing[0]?.waiting), revoked: n(standing[0]?.revoked) },
    health: {
      vitals: vit,
      clientErrors: pair(cur, prev, 'cerr'),
      notFound: pair(cur, prev, 'nf'),
      serverErrors: pair(cur, prev, 'serr'),
      missingPages: missing.map((r) => ({ label: String(r.path), count: n(r.count) })),
    },
  }
}
