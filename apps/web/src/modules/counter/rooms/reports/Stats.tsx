'use client'
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useState } from 'react'
import { MOOD_LABELS } from '@/modules/voices/constants'
import { Icon } from '@/ui/Icon'
import { Empty } from '@/ui/Empty'
import { Press } from '@/ui/Press'
import { Card, cardClass } from '@/ui/Card'
import { SegmentLink, Segmented } from '@/ui/Segmented'
import { DeskSide, SideDesk } from '@/ui/SideDesk'
import type { ItemRow, Pair, Ranked, Rate, Stats as Data } from './data'
import { RANGES, VIEWS, type RangeKey, type ViewKey } from './ranges'
import styles from './stats.module.css'

const fa = (n: number) => Math.round(n).toLocaleString('fa-IR')
const fa1 = (n: number) => n.toLocaleString('fa-IR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const pct = (x: number | null) => (x == null ? '—' : `${fa(x * 100)}٪`)
const share = (a: number, b: number) => (b > 0 ? a / b : null)
const rateOf = (a: Pair, b: Pair): Rate => ({ now: share(a.now, b.now), prev: share(a.prev, b.prev) })
const dayFmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' })
const WEEK = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه']

/** Google's page-experience lines (good / poor), in the café's words. */
const VITAL = {
  LCP: { label: 'آمدن صفحه', good: 2500, poor: 4000, say: (v: number) => `${fa1(v / 1000)} ثانیه` },
  INP: { label: 'پاسخ به لمس', good: 200, poor: 500, say: (v: number) => `${fa(v)} میلی‌ثانیه` },
  CLS: { label: 'ثابت ماندن صفحه', good: 0.1, poor: 0.25, say: (v: number) => (v < 0.005 ? '۰' : v.toLocaleString('fa-IR', { maximumFractionDigits: 2 })) },
} as const
const VERDICT = { good: 'خوب', fair: 'قابل قبول', poor: 'کند' } as const
const verdictOf = (m: keyof typeof VITAL, v: number) => (v <= VITAL[m].good ? 'good' : v <= VITAL[m].poor ? 'fair' : 'poor')

const VIEW_LABEL: Record<ViewKey, string> = {
  overview: 'نمای کلی',
  menu: 'منو',
  guests: 'مهمان‌ها و QR',
  voices: 'صداها',
  music: 'گرامافون',
  surveys: 'نظرسنجی',
  games: 'بازی',
  health: 'سلامت سایت',
}

/* ─────────── the comparison under each number */

type Kind = 'count' | 'rate' | 'score'
function Delta({ now, prev, kind = 'count', better = 'up', vs }: { now: number | null; prev: number | null; kind?: Kind; better?: 'up' | 'down'; vs: string }) {
  if (now == null || prev == null || (kind === 'count' && now === 0 && prev === 0)) return <span className={styles.delta} data-flat="">{now == null ? 'بی‌داده' : 'بدون تغییر'}</span>
  if (kind === 'count' && prev === 0) return <span className={styles.delta} data-good="">تازه</span>
  const diff = kind === 'count' ? (now - prev) / prev : now - prev
  const size = kind === 'count' ? Math.abs(diff) * 100 : kind === 'rate' ? Math.abs(diff) * 100 : Math.abs(diff)
  const said = kind === 'score' ? fa1(size) : fa(size)
  if ((kind === 'score' ? size < 0.05 : size < 0.5)) return <span className={styles.delta} data-flat="">بدون تغییر</span>
  const up = diff > 0
  const unit = kind === 'count' ? '٪' : kind === 'rate' ? ' واحد' : ''
  return (
    <span className={styles.delta} data-good={up === (better === 'up') ? '' : undefined} data-bad={up !== (better === 'up') ? '' : undefined}>
      <Icon name="caret" size={10} className={up ? undefined : styles.down} />
      <span className="sr-only">{up ? 'بیشتر از' : 'کمتر از'} {vs}: </span>
      {said}
      {unit}
    </span>
  )
}

function Kpi({ label, value, hint, children, tone }: { label: string; value: string; hint?: string; children?: React.ReactNode; tone?: 'voice' }) {
  return (
    <Card className={styles.kpi} data-tone={tone}>
      <span className={styles.kpiLabel}>{label}</span>
      <b className={styles.kpiValue}>{value}</b>
      {children}
      {hint && <span className={styles.kpiHint}>{hint}</span>}
    </Card>
  )
}

function Report({ title, note, children, wide }: { title: string; note?: React.ReactNode; children: React.ReactNode; wide?: boolean }) {
  return (
    <Card as="section" className={styles.card} data-wide={wide ? '' : undefined}>
      <header className={styles.cardHead}>
        <h2>{title}</h2>
        {note && <span>{note}</span>}
      </header>
      {children}
    </Card>
  )
}

/** a report with nothing in its range: the one empty line, in the report's paper ink */
const NoData = ({ children = 'در این بازه هنوز چیزی ثبت نشده.' }: { children?: React.ReactNode }) => (
  <Empty surface="staff" line className={styles.empty}>
    {children}
  </Empty>
)

function Bars({ rows, unit, empty }: { rows: Ranked[]; unit?: string; empty?: string }) {
  if (!rows.length) return <NoData>{empty}</NoData>
  const max = Math.max(1, ...rows.map((r) => r.count))
  return (
    <ol className={styles.bars}>
      {rows.map((r) => (
        <li key={r.label} className={styles.bar}>
          <i style={{ inlineSize: `${(r.count / max) * 100}%` }} aria-hidden="true" />
          <span className={styles.barLabel}>{r.label}</span>
          <span className={styles.barValue}>
            {fa(r.count)}
            {unit && <small> {unit}</small>}
          </span>
        </li>
      ))}
    </ol>
  )
}

function Items({ rows, empty }: { rows: ItemRow[]; empty?: string }) {
  if (!rows.length) return <NoData>{empty}</NoData>
  const max = Math.max(1, ...rows.map((r) => r.opens))
  return (
    <ol className={styles.items} data-settle-off>
      {rows.map((r) => (
        <li key={r.slug} className={styles.item}>
          <span className={styles.thumb} aria-hidden="true">
            {r.thumb ? <img src={r.thumb} alt="" loading="lazy" /> : null}
          </span>
          <span className={styles.itemText}>
            <span className={styles.itemName}>{r.title}</span>
            <span className={styles.itemMeter} aria-hidden="true">
              <i style={{ inlineSize: `${(r.opens / max) * 100}%` }} />
              <b style={{ inlineSize: `${(r.opens / max) * (r.guests ? r.picks / r.guests : 0) * 100}%` }} />
            </span>
          </span>
          <span className={styles.itemNums}>
            <span>
              {fa(r.opens)} <small>باز شد</small>
            </span>
            <span className={styles.pick}>
              {pct(share(r.picks, r.guests))} <small>انتخاب</small>
            </span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function Funnel({ steps, of }: { steps: [string, number][]; of: string }) {
  const top = steps[0]?.[1] ?? 0
  if (!top) return <NoData />
  return (
    <ol className={styles.funnel}>
      {steps.map(([label, v], i) => {
        const before = i ? steps[i - 1]![1] : v
        return (
          <li key={label} className={styles.step}>
            <span>{label}</span>
            <span className={styles.stepTrack} aria-hidden="true">
              <i style={{ inlineSize: `${Math.max(2, (v / top) * 100)}%` }} />
            </span>
            <span className={styles.stepNum}>
              {fa(v)}
              <small>{i ? pct(share(v, before)) : of}</small>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

/** Guests per day (or per hour today): this stretch as a filled line, the one before as a faint dashed one. Time runs right to left, like the page. */
function Trend({ trend, vs }: { trend: Data['guests']['trend']; vs: string }) {
  const len = trend.hourly ? 24 : trend.now.length
  const nowPts = trend.now
  const max = Math.max(1, ...nowPts, ...trend.prev.slice(0, len))
  const nice = niceMax(max)
  // positions in percent of the plot: the line stretches with the card, the words stay their size
  const x = (i: number) => 100 - (len > 1 ? (i / (len - 1)) * 100 : 50)
  const y = (v: number) => (1 - v / nice) * 100
  const line = (arr: number[]) => arr.map((v, i) => `${i ? 'L' : 'M'}${(x(i) * 10).toFixed(1)},${y(v).toFixed(2)}`).join(' ')
  const last = nowPts.length - 1
  const ticks = trend.hourly ? [0, 6, 12, 18, 23] : tickIdx(len)
  if (!nowPts.some(Boolean) && !trend.prev.some(Boolean)) return <NoData />
  return (
    <figure className={styles.trend}>
      <div className={styles.plot} role="img" aria-label={`مهمان در هر ${trend.hourly ? 'ساعت' : 'روز'}؛ بیشترین ${fa(Math.max(...nowPts, 0))}`}>
        {[0.5, 1].map((g) => (
          <span key={g} className={styles.yTick} style={{ insetBlockStart: `${y(nice * g)}%` }}>
            {fa(nice * g)}
          </span>
        ))}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          {[0.25, 0.5, 0.75, 1].map((g) => (
            <line key={g} x1={0} x2={1000} y1={y(nice * g)} y2={y(nice * g)} className={styles.grid} />
          ))}
          <line x1={0} x2={1000} y1={100} y2={100} className={styles.base} />
          {trend.prev.some(Boolean) && <path d={line(trend.prev.slice(0, len))} className={styles.prevLine} />}
          {last >= 0 && (
            <>
              <path d={`${line(nowPts)} L${(x(last) * 10).toFixed(1)},100 L${(x(0) * 10).toFixed(1)},100 Z`} className={styles.area} />
              <path d={line(nowPts)} className={styles.nowLine} />
            </>
          )}
        </svg>
        {last >= 0 && <i className={styles.endDot} style={{ insetInlineStart: `${100 - x(last)}%`, insetBlockStart: `${y(nowPts[last]!)}%` }} />}
      </div>
      <div className={styles.xTicks} aria-hidden="true">
        {ticks.map((i) => (
          <span key={i} style={{ insetInlineStart: `${100 - x(i)}%` }} data-edge={i === 0 ? 'start' : i === len - 1 ? 'end' : undefined} data-minor={ticks.indexOf(i) % 2 ? '' : undefined}>
            {trend.hourly ? fa(i) : trend.labels[i]}
          </span>
        ))}
      </div>
      <figcaption className={styles.legend}>
        <span data-now="">این بازه</span>
        <span data-prev="">{vs}</span>
      </figcaption>
    </figure>
  )
}
function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v))
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return Math.max(4, m * p)
  return v
}
function tickIdx(len: number) {
  if (len <= 7) return Array.from({ length: len }, (_, i) => i)
  const step = Math.ceil((len - 1) / 5)
  const out: number[] = []
  for (let i = 0; i < len; i += step) out.push(i)
  if (out[out.length - 1] !== len - 1 && len - 1 - out[out.length - 1]! > step / 2) out.push(len - 1)
  return out
}

/** When guests come: the week (Saturday first) by the hour, deeper sky where more came. */
function Heat({ grid }: { grid: number[][] }) {
  const max = Math.max(0, ...grid.flat())
  if (!max) return <NoData />
  let peak = [0, 0]
  grid.forEach((row, d) => row.forEach((v, h) => v > grid[peak[0]!]![peak[1]!]! && (peak = [d, h])))
  const hours = Array.from({ length: 16 }, (_, i) => i + 8) // the café's day: 8 in the morning to midnight
  const early = grid.some((row) => row.slice(0, 8).some(Boolean))
  const cols = early ? Array.from({ length: 24 }, (_, i) => i) : hours
  return (
    <div className={styles.heatWrap}>
      <p className={styles.peak}>
        شلوغ‌ترین: <b>{WEEK[peak[0]!]}، ساعت {fa(peak[1]!)} تا {fa((peak[1]! + 1) % 24)}</b>
      </p>
      <div className={styles.heat} style={{ '--cols': cols.length } as React.CSSProperties} role="table" aria-label="مهمان‌ها بر اساس روز هفته و ساعت">
        {WEEK.map((d, i) => (
          <div key={d} className={styles.heatRow} role="row">
            <span className={styles.heatDay} role="rowheader">
              {d}
            </span>
            {cols.map((h) => {
              const v = grid[i]![h]!
              return <i key={h} role="cell" aria-label={`${d} ساعت ${fa(h)}: ${fa(v)}`} style={{ '--a': v ? 0.14 + (v / max) * 0.86 : 0 } as React.CSSProperties} />
            })}
          </div>
        ))}
        <div className={styles.heatRow} aria-hidden="true">
          <span />
          {cols.map((h) => (
            <span key={h} className={styles.heatHour}>
              {h % 3 === 0 ? fa(h) : ''}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─────────── the room */

export function Stats({ data, view: first }: { data: Data; view: ViewKey }) {
  const [view, setView] = useState<ViewKey>(first)
  const R = RANGES[data.range]
  const vs = R.prev
  const g = data.guests
  const m = data.menu
  const pick = rateOf(m.traySessions, m.sessions)
  const vitalsWorst = data.health.vitals.reduce<'good' | 'fair' | 'poor' | null>((w, v) => {
    const k = verdictOf(v.metric, v.p75)
    return !w || (k === 'poor' || (k === 'fair' && w === 'good')) ? k : w
  }, null)

  const headline: Record<ViewKey, string> = {
    overview: `${fa(g.sessions.now)} مهمان`,
    menu: pick.now == null ? '—' : `${pct(pick.now)} سینی`,
    guests: `${fa(g.qr.now)} اسکن`,
    voices: `${fa(data.voices.plays.now)} شنیدن`,
    music: `${fa(data.music.plays.now)} پخش`,
    surveys: data.surveys.rating.now == null ? `${fa(data.surveys.responses.now)} پاسخ` : `${fa1(data.surveys.rating.now)} از ۵`,
    games: `${fa(data.games.issued.now)} بلیت`,
    health: vitalsWorst ? VERDICT[vitalsWorst] : '—',
  }

  const go = (v: ViewKey) => {
    setView(v)
    const u = new URL(location.href)
    if (v === 'overview') u.searchParams.delete('view')
    else u.searchParams.set('view', v)
    history.replaceState(history.state, '', u)
  }
  const rangeHref = (r: RangeKey) => {
    const p = new URLSearchParams()
    if (r !== '7') p.set('days', r)
    if (view !== 'overview') p.set('view', view)
    const s = p.toString()
    return s ? `?${s}` : '?'
  }
  const from = new Date(data.window.from)
  const span = data.range === 'today' ? `امروز، ${dayFmt.format(from)}` : `${dayFmt.format(from)} تا ${dayFmt.format(new Date(data.window.to))}`

  return (
    <SideDesk className={styles.room}>
      <DeskSide as="aside" aria-label="بازه و بخش‌ها">
        <section className={styles.rangePanel}>
          <header className={styles.panelHead}>
            <h2>بازه</h2>
            <span>{span}</span>
          </header>
          <Segmented nav label="بازه" className={styles.seg}>
            {(Object.keys(RANGES) as RangeKey[]).map((r) => (
              <SegmentLink key={r} on={data.range === r} href={rangeHref(r)} replace scroll={false} className={styles.segKey}>
                {RANGES[r].label}
              </SegmentLink>
            ))}
          </Segmented>
          <p className={styles.vs}>هر عدد با {vs} سنجیده می‌شود.</p>
        </section>
        <nav className={styles.views} aria-label="بخش‌های آمار">
          {VIEWS.map((v) => (
            <Press key={v} className={styles.viewKey} aria-current={view === v ? 'true' : undefined} onClick={() => go(v)}>
              <span>{VIEW_LABEL[v]}</span>
              <em>
                {headline[v]}
                {v === 'voices' && data.voices.pending > 0 && <b className={styles.waiting} aria-label={`${fa(data.voices.pending)} منتظر`}>{fa(data.voices.pending)}</b>}
              </em>
            </Press>
          ))}
        </nav>
      </DeskSide>

      <div className={styles.main} aria-live="polite">
        <h2 className="sr-only">{VIEW_LABEL[view]}</h2>
        {view === 'overview' && (
          <>
            <div className={styles.kpis} data-n="6">
              <Kpi label="مهمان" value={fa(g.sessions.now)}>
                <Delta {...g.sessions} vs={vs} />
              </Kpi>
              <Kpi label="سر میز (با QR)" value={pct(share(g.qrSessions.now, g.sessions.now))}>
                <Delta {...rateOf(g.qrSessions, g.sessions)} kind="rate" vs={vs} />
              </Kpi>
              <Kpi label="سینی چیدند" value={pct(pick.now)} hint="از مهمان‌های منو">
                <Delta {...pick} kind="rate" vs={vs} />
              </Kpi>
              <Kpi label="رضایت" value={data.surveys.rating.now == null ? '—' : `${fa1(data.surveys.rating.now)} از ۵`}>
                <Delta {...data.surveys.rating} kind="score" vs={vs} />
              </Kpi>
              <Kpi label="شنیدن صدا" value={fa(data.voices.plays.now)}>
                <Delta {...data.voices.plays} vs={vs} />
              </Kpi>
              <Kpi label="بلیت بازی" value={fa(data.games.issued.now)}>
                <Delta {...data.games.issued} vs={vs} />
              </Kpi>
            </div>
            <Report title={g.trend.hourly ? 'مهمان در هر ساعت' : 'مهمان در هر روز'} note={`${fa(g.views.now)} بازدید`} wide>
              <Trend trend={g.trend} vs={vs} />
            </Report>
            <div className={styles.cols}>
              <Report title="مسیر منو" note="از مهمان‌ها">
                <Funnel
                  of="همه"
                  steps={[
                    ['آمدن', g.sessions.now],
                    ['دیدن منو', m.sessions.now],
                    ['چیدن در سینی', m.traySessions.now],
                  ]}
                />
              </Report>
              <Report title="در یک نگاه">
                <Highlights data={data} />
              </Report>
            </div>
          </>
        )}

        {view === 'menu' && (
          <>
            <div className={styles.kpis} data-n="4">
              <Kpi label="باز کردن آیتم" value={fa(m.opens.now)}>
                <Delta {...m.opens} vs={vs} />
              </Kpi>
              <Kpi label="سینی چیدند" value={pct(pick.now)} hint="از مهمان‌های منو">
                <Delta {...pick} kind="rate" vs={vs} />
              </Kpi>
              <Kpi label="آیتم در هر سینی" value={m.traySessions.now ? fa1(m.trays.now / m.traySessions.now) : '—'}>
                <Delta now={share(m.trays.now, m.traySessions.now)} prev={share(m.trays.prev, m.traySessions.prev)} kind="score" vs={vs} />
              </Kpi>
              <Kpi label="نقشه طعم" value={fa(m.mapSessions.now)} hint="مهمانی که نقشه را باز کرد">
                <Delta {...m.mapSessions} vs={vs} />
              </Kpi>
            </div>
            <Report title="پربازدیدترین آیتم‌ها" note="باز شد، و انتخاب پس از باز کردن" wide>
              <Items rows={m.items} />
            </Report>
            <div className={styles.cols}>
              <Report title="بیشترین در سینی" note="بار">
                <Bars rows={m.onTray} empty="در این بازه چیزی در سینی نرفته." />
              </Report>
              <Report title="دیده شد، انتخاب نشد" note="دست‌کم ۵ بار باز شده">
                <Items rows={m.missed} empty="آیتمی که زیاد باز شده و کم انتخاب شده باشد نیست." />
              </Report>
              <Report title="جستجوی مهمان‌ها" note="بار">
                <Bars rows={m.searches} empty="در این بازه کسی در منو جستجو نکرده." />
              </Report>
              <Report title="دسته‌ها" note="دیده شد">
                <Bars rows={m.categories} />
              </Report>
              <Report title="راه رسیدن به آیتم" note="بار" wide>
                <Bars rows={m.ways} />
              </Report>
            </div>
          </>
        )}

        {view === 'guests' && (
          <>
            <div className={styles.kpis} data-n="4">
              <Kpi label="مهمان" value={fa(g.sessions.now)} hint="هر بار باز شدن سایت در یک زبانه">
                <Delta {...g.sessions} vs={vs} />
              </Kpi>
              <Kpi label="بازدید صفحه" value={fa(g.views.now)}>
                <Delta {...g.views} vs={vs} />
              </Kpi>
              <Kpi label="صفحه در هر مهمان" value={g.sessions.now ? fa1(g.views.now / g.sessions.now) : '—'}>
                <Delta now={share(g.views.now, g.sessions.now)} prev={share(g.views.prev, g.sessions.prev)} kind="score" vs={vs} />
              </Kpi>
              <Kpi label="اسکن QR" value={fa(g.qr.now)}>
                <Delta {...g.qr} vs={vs} />
              </Kpi>
            </div>
            <Report title="کی می‌آیند" note="روز هفته و ساعت" wide>
              <Heat grid={g.heat} />
            </Report>
            <div className={styles.cols}>
              <Report title="از کجا آمدند" note="مهمان">
                <Bars rows={g.sources} />
              </Report>
              <Report title="QR میزها" note="اسکن">
                <Bars rows={g.qrCodes} empty="در این بازه QRی اسکن نشده." />
              </Report>
              <Report title="صفحه‌ها" note="بازدید">
                <Bars rows={g.pages} />
              </Report>
              <Report title="دستگاه" note="مهمان">
                <Bars rows={g.devices} />
              </Report>
              {g.reads.now > 0 && (
                <Report title="مجله" note="خواندن نوشته">
                  <dl className={styles.facts}>
                    <div>
                      <dt>نوشته خوانده شد</dt>
                      <dd>
                        {fa(g.reads.now)} بار <Delta {...g.reads} vs={vs} />
                      </dd>
                    </div>
                    {g.readSeconds != null && (
                      <div>
                        <dt>میانگین خواندن</dt>
                        <dd>{fa(g.readSeconds)} ثانیه</dd>
                      </div>
                    )}
                  </dl>
                </Report>
              )}
            </div>
          </>
        )}

        {view === 'voices' && (
          <>
            <div className={styles.kpis} data-n="6">
              <Kpi label="صدای تازه" value={fa(data.voices.arrived.now)}>
                <Delta {...data.voices.arrived} vs={vs} />
              </Kpi>
              <Kpi label="منتظر بررسی" value={fa(data.voices.pending)} hint="همین حالا" tone={data.voices.pending ? 'voice' : undefined} />
              <Kpi label="شنیدن" value={fa(data.voices.plays.now)}>
                <Delta {...data.voices.plays} vs={vs} />
              </Kpi>
              <Kpi label="شنونده" value={fa(data.voices.listeners.now)}>
                <Delta {...data.voices.listeners} vs={vs} />
              </Kpi>
              <Kpi label="تا کجا شنیدند" value={data.voices.reachAvg == null ? '—' : `${fa(data.voices.reachAvg)}٪`} hint="میانگین هر بار شنیدن" />
              <Kpi label="تا ته شنیدند" value={pct(data.voices.finished)} />
            </div>
            <div className={styles.cols}>
              <Report title="از ضبط تا رسیدن" note="مهمان">
                <Funnel
                  of="همه"
                  steps={[
                    ['شروع ضبط', data.voices.recSessions.now],
                    ['فرستادن', data.voices.submits.now],
                  ]}
                />
              </Report>
              <Report title="پرشنونده‌ترین صداها" note="بار">
                <Bars rows={data.voices.top} empty="در این بازه صدایی شنیده نشده." />
              </Report>
            </div>
            <Link href="/counter/voices" className={cardClass('night', styles.more)}>
              بررسی و گوش دادن در اتاق صداها
            </Link>
          </>
        )}

        {view === 'music' && (
          <>
            <div className={styles.kpis} data-n="3">
              <Kpi label="پخش" value={fa(data.music.plays.now)}>
                <Delta {...data.music.plays} vs={vs} />
              </Kpi>
              <Kpi label="شنونده" value={fa(data.music.listeners.now)}>
                <Delta {...data.music.listeners} vs={vs} />
              </Kpi>
              <Kpi label="پخش در هر شنونده" value={data.music.listeners.now ? fa1(data.music.plays.now / data.music.listeners.now) : '—'} />
            </div>
            <Report title="پرپخش‌ترین صفحه‌ها" note="بار" wide>
              <Bars rows={data.music.top} empty="در این بازه گرامافون پخش نشده." />
            </Report>
          </>
        )}

        {view === 'surveys' && (
          <>
            <div className={styles.kpis} data-n="4">
              <Kpi label="پاسخ" value={fa(data.surveys.responses.now)}>
                <Delta {...data.surveys.responses} vs={vs} />
              </Kpi>
              <Kpi label="رضایت" value={data.surveys.rating.now == null ? '—' : `${fa1(data.surveys.rating.now)} از ۵`} hint={data.surveys.ratings ? `از ${fa(data.surveys.ratings)} امتیاز` : 'پرسش امتیازی جواب نگرفته'}>
                <Delta {...data.surveys.rating} kind="score" vs={vs} />
              </Kpi>
              <Kpi label="تمام کردن" value={pct(share(Math.min(data.surveys.responses.now, data.surveys.starts.now), data.surveys.starts.now))} hint="از کسانی که شروع کردند">
                <Delta now={share(data.surveys.responses.now, data.surveys.starts.now)} prev={share(data.surveys.responses.prev, data.surveys.starts.prev)} kind="rate" vs={vs} />
              </Kpi>
              <Kpi label="زمان پاسخ" value={data.surveys.medianSec == null ? '—' : data.surveys.medianSec < 90 ? `${fa(data.surveys.medianSec)} ثانیه` : `${fa1(data.surveys.medianSec / 60)} دقیقه`} hint="میانه" />
            </div>
            <div className={styles.cols}>
              <Report title="امتیازها" note="۱ تا ۵">
                <Bars rows={[5, 4, 3, 2, 1].map((s) => ({ label: `${fa(s)} از ۵`, count: data.surveys.ratingSpread[s - 1] ?? 0 }))} />
              </Report>
              <Report title="حال و هوای مهمان‌ها" note="بار">
                <Bars rows={data.surveys.moods.map((x) => ({ label: MOOD_LABELS[x.label as keyof typeof MOOD_LABELS] ?? x.label, count: x.count }))} empty="در این بازه کسی حالش را نگفته." />
              </Report>
              <Report title="هر نظرسنجی" note="پاسخ، رضایت" wide>
                {data.surveys.bySurvey.length ? (
                  <ol className={styles.bars}>
                    {data.surveys.bySurvey.map((s) => (
                      <li key={s.title} className={styles.bar}>
                        <i style={{ inlineSize: `${(s.responses / Math.max(1, data.surveys.bySurvey[0]!.responses)) * 100}%` }} aria-hidden="true" />
                        <span className={styles.barLabel}>{s.title}</span>
                        <span className={styles.barValue}>
                          {fa(s.responses)}
                          {s.rating != null && <small> • {fa1(s.rating)} از ۵</small>}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <NoData />
                )}
              </Report>
            </div>
            <Link href="/counter/surveys" className={cardClass('night', styles.more)}>
              پاسخ‌ها و نمودار هر پرسش در دفتر نظرها
            </Link>
          </>
        )}

        {view === 'games' && (
          <>
            <div className={styles.kpis} data-n="4">
              <Kpi label="بلیت صادرشده" value={fa(data.games.issued.now)}>
                <Delta {...data.games.issued} vs={vs} />
              </Kpi>
              <Kpi label="بلیت به کار رفته" value={fa(data.games.used.now)} hint="مهمانی که با بلیت وارد بازی شد">
                <Delta {...data.games.used} vs={vs} />
              </Kpi>
              <Kpi label="منتظر اسکن" value={fa(data.games.waiting)} hint="همین حالا، هنوز معتبر" />
              <Kpi label="باطل شده" value={fa(data.games.revoked)} />
            </div>
            <Link href="/counter/games" className={cardClass('night', styles.more)}>
              بلیت تازه در اتاق بازی‌ها
            </Link>
          </>
        )}

        {view === 'health' && (
          <>
            <div className={styles.kpis} data-n="3">
              {(['LCP', 'INP', 'CLS'] as const).map((k) => {
                const v = data.health.vitals.find((x) => x.metric === k)
                const verdict = v ? verdictOf(k, v.p75) : null
                return (
                  <Kpi key={k} label={VITAL[k].label} value={v ? VITAL[k].say(v.p75) : '—'} hint={v ? `از ${fa(v.count)} اندازه‌گیری روی گوشی مهمان‌ها` : 'هنوز اندازه‌ای نیامده'}>
                    {verdict && (
                      <span className={styles.verdict} data-v={verdict}>
                        {VERDICT[verdict]}
                      </span>
                    )}
                  </Kpi>
                )
              })}
            </div>
            <div className={styles.kpis} data-n="3">
              <Kpi label="خطای صفحه" value={fa(data.health.clientErrors.now)}>
                <Delta {...data.health.clientErrors} better="down" vs={vs} />
              </Kpi>
              <Kpi label="صفحه پیدانشده" value={fa(data.health.notFound.now)}>
                <Delta {...data.health.notFound} better="down" vs={vs} />
              </Kpi>
              <Kpi label="خطای سرور" value={fa(data.health.serverErrors.now)}>
                <Delta {...data.health.serverErrors} better="down" vs={vs} />
              </Kpi>
            </div>
            <Report title="نشانی‌هایی که پیدا نشدند" note="بار" wide>
              <Bars rows={data.health.missingPages} empty="در این بازه نشانی گمی نبود." />
            </Report>
            <p className={styles.foot}>عددهای سرعت همان سه معیاری است که گوگل روی گوشی‌ها می‌سنجد (صدک ۷۵). جزئیات خطاها در موتورخانه است.</p>
          </>
        )}

        {view === 'overview' && <p className={styles.foot}>سایت کوکی و حساب کاربری ندارد؛ «مهمان» یعنی یک بار باز شدن سایت در یک زبانه، نه یک آدم.</p>}
      </div>
    </SideDesk>
  )
}

/** The few lines a manager wants first: the busiest hour, the item of the stretch, what was searched, where guests came from. */
function Highlights({ data }: { data: Data }) {
  const g = data.guests
  const hourTotals = Array.from({ length: 24 }, (_, h) => g.heat.reduce((a, row) => a + row[h]!, 0))
  const peakHour = Math.max(...hourTotals) ? hourTotals.indexOf(Math.max(...hourTotals)) : null
  const top = data.menu.onTray[0]
  const search = data.menu.searches[0]
  const source = g.sources.find((s) => s.label !== 'مستقیم یا نامعلوم')
  const record = data.music.top[0]
  const lines: [string, React.ReactNode][] = []
  if (peakHour != null) lines.push(['شلوغ‌ترین ساعت', `${fa(peakHour)} تا ${fa((peakHour + 1) % 24)}`])
  if (top) lines.push(['بیشترین در سینی', `${top.label} • ${fa(top.count)} بار`])
  if (search) lines.push(['بیشترین جستجو', `«${search.label}» • ${fa(search.count)} بار`])
  if (source) lines.push(['ورودی اصلی', `${source.label} • ${fa(source.count)} مهمان`])
  if (record) lines.push(['صفحه پرپخش', record.label])
  if (data.voices.pending) lines.push(['صدای منتظر', `${fa(data.voices.pending)} صدا`])
  if (!lines.length) return <NoData />
  return (
    <dl className={styles.facts}>
      {lines.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
