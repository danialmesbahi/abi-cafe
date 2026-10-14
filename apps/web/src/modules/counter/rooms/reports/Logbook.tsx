/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { Logbook as Data } from './data'
import styles from './logbook.module.css'

const fa = (n: number) => n.toLocaleString('fa-IR')
const faD = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!)
const dayLabel = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', timeZone: 'Asia/Tehran' }).format(new Date(`${iso}T12:00:00Z`))
const weekday = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'short', timeZone: 'Asia/Tehran' }).format(new Date(`${iso}T12:00:00Z`))
const DEVICE: Record<string, string> = { mobile: 'گوشی', tablet: 'تبلت', desktop: 'رایانه' }

/** Google's page-experience numbers in the café's words, with Google's own good / poor lines. */
const VITAL = {
  LCP: { label: 'آمدن صفحه', good: 2500, poor: 4000, say: (v: number) => `${faD((v / 1000).toFixed(1)).replace('.', '٫')} ثانیه` },
  INP: { label: 'پاسخ به لمس', good: 200, poor: 500, say: (v: number) => `${fa(Math.round(v))} میلی‌ثانیه` },
  CLS: { label: 'ثابت ماندن صفحه', good: 0.1, poor: 0.25, say: (v: number) => faD(v.toFixed(2)).replace('.', '٫') },
} as const
const VERDICT = { good: 'خوب', fair: 'قابل قبول', poor: 'کند' } as const

/** A smooth line through points (Catmull-Rom → Bézier): the tide, not a zig-zag. */
function smooth(pts: [number, number][]) {
  if (pts.length < 2) return ''
  let d = `M${pts[0]![0]},${pts[0]![1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]!.toFixed(1)},${c1[1]!.toFixed(1)} ${c2[0]!.toFixed(1)},${c2[1]!.toFixed(1)} ${p2[0]},${p2[1]}`
  }
  return d
}

/**
 * «دفتر آمار»: the café's logbook. Guests through the day drawn as the tide coming in and
 * going out (a little dhow sails at the busiest hour), the last days as glasses filling up,
 * what was opened most, what people searched for, which table QR codes were scanned.
 */
export function Logbook({ data }: { data: Data }) {
  const W = 960
  const H = 220
  const max = Math.max(1, ...data.hours)
  const xOf = (h: number) => Math.round(W - (h / 23) * W) // the day runs right to left, like the page
  const pts = data.hours.map((v, h) => [xOf(h), Math.round(H - 26 - (v / max) * (H - 70))] as [number, number])
  const line = smooth(pts)
  const peak = data.hours.indexOf(Math.max(...data.hours))
  const hasData = data.views > 0
  const maxDay = Math.max(1, ...data.daily.map((d) => d.views))
  const maxItem = Math.max(1, ...data.topItems.map((i) => i.opens))
  const maxQr = Math.max(1, ...data.qrCodes.map((q) => q.opens))
  const totalDevices = data.devices.reduce((a, d) => a + d.count, 0) || 1

  return (
    <div className={styles.book}>
      <nav className={styles.range} aria-label="بازه">
        {[7, 30, 90].map((d) => (
          <Link key={d} href={`?days=${d}`} aria-current={data.days === d ? 'page' : undefined} className={styles.rangeBtn}>
            {fa(d)} روز
          </Link>
        ))}
      </nav>

      <ul className={styles.tags}>
        {(
          [
            ['بازدید', data.views],
            ['مهمان (نشست)', data.sessions],
            ['اسکن QR', data.qr],
            ['چیده شده در سینی', data.trays],
            ['پاسخ نظرسنجی', data.surveys],
            ['صدای تازه', data.voices],
          ] as [string, number][]
        ).map(([label, n], i) => (
          <li key={label} className={styles.tag} style={{ '--i': i } as React.CSSProperties}>
            <span className={styles.hole} aria-hidden="true" />
            <b>{fa(n)}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <section className={styles.tide} aria-labelledby="tide-title">
        <div className={styles.cardHead}>
          <h2 id="tide-title">جزر و مد مهمان‌ها</h2>
          <p>{hasData ? `شلوغ‌ترین ساعت: ${faD(String(peak))} تا ${faD(String((peak + 1) % 24))}` : 'هنوز بازدیدی ثبت نشده؛ موج‌ها کم‌کم پیدا می‌شوند.'}</p>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className={styles.tideSvg} role="img" aria-label={`بازدید بر اساس ساعت روز. بیشترین: ساعت ${peak}`}>
          <defs>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--abi-400)" stopOpacity=".95" />
              <stop offset="1" stopColor="var(--abi-900)" stopOpacity=".95" />
            </linearGradient>
          </defs>
          {[0, 6, 12, 18].map((h) => (
            <line key={h} x1={xOf(h)} x2={xOf(h)} y1={10} y2={H - 26} stroke="rgb(255 255 255 / .08)" strokeDasharray="4 6" />
          ))}
          <path d={`${line} L${W},${H} L0,${H} Z`} fill="url(#sea)" className={styles.water} />
          <path d={line} fill="none" stroke="var(--cream-soft)" strokeWidth="2.5" strokeLinecap="round" className={styles.crest} />
          {hasData && (
            <g transform={`translate(${pts[peak]![0]} ${pts[peak]![1] - 4})`} className={styles.dhow}>
              <path d="M-16-2C-9 6 9 6 15-4" fill="var(--wood)" stroke="var(--abi-900)" strokeWidth="1.5" />
              <path d="M-1-4V-28" stroke="var(--abi-900)" strokeWidth="2" />
              <path d="M-13-28C-6-24 2-16 9-9L-1-6Z" fill="var(--cream-soft)" stroke="var(--abi-900)" strokeWidth="1.2" />
            </g>
          )}
          {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => (
            <text key={h} x={xOf(h)} y={H - 6} className={styles.hourLabel} textAnchor="middle">
              {faD(String(h))}
            </text>
          ))}
        </svg>
      </section>

      <div className={styles.cols}>
        <section className={styles.card} aria-labelledby="days-title">
          <div className={styles.cardHead}>
            <h2 id="days-title">روزها</h2>
            <p>هر لیوان، بازدیدهای یک روز</p>
          </div>
          {data.daily.length ? (
            <ol className={styles.glasses}>
              {data.daily.slice(-30).map((d) => (
                <li key={d.day} title={`${weekday(d.day)} ${dayLabel(d.day)}: ${fa(d.views)} بازدید، ${fa(d.qr)} QR`}>
                  <span className={styles.glass}>
                    <span className={styles.tea} style={{ height: `${Math.max(3, (d.views / maxDay) * 100)}%` }} />
                  </span>
                  <small>{dayLabel(d.day)}</small>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.none}>هنوز روزی ثبت نشده.</p>
          )}
        </section>

        <section className={styles.card} aria-labelledby="items-title">
          <div className={styles.cardHead}>
            <h2 id="items-title">بیشتر باز شد</h2>
            <p>آیتم‌هایی که مهمان‌ها رویشان زدند</p>
          </div>
          {data.topItems.length ? (
            <ol className={styles.items}>
              {data.topItems.map((it, i) => (
                <li key={it.slug}>
                  <span className={styles.rank}>{fa(i + 1)}</span>
                  {it.thumb ? <img src={it.thumb} alt="" /> : <span className={styles.dot} />}
                  <span className={styles.itemName}>{it.title}</span>
                  <span className={styles.meter} style={{ '--w': `${(it.opens / maxItem) * 100}%` } as React.CSSProperties} />
                  <b>{fa(it.opens)}</b>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.none}>هنوز آیتمی باز نشده.</p>
          )}
        </section>

        <section className={styles.card} aria-labelledby="search-title">
          <div className={styles.cardHead}>
            <h2 id="search-title">دنبال چه می‌گشتند</h2>
            <p>جستجوهای منو؛ چیزهایی که شاید باید به منو اضافه شوند</p>
          </div>
          {data.searches.length ? (
            <ul className={styles.words}>
              {data.searches.map((s) => (
                <li key={s.q} style={{ fontSize: `${Math.min(1.7, 0.9 + s.count * 0.12)}rem` }}>
                  {s.q} <small>{fa(s.count)}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.none}>هنوز کسی جستجو نکرده.</p>
          )}
        </section>

        <section className={styles.card} aria-labelledby="qr-title">
          <div className={styles.cardHead}>
            <h2 id="qr-title">کدهای QR</h2>
            <p>از کدام میز یا پوستر منو باز شد</p>
          </div>
          {data.qrCodes.length ? (
            <ul className={styles.qr}>
              {data.qrCodes.map((q) => (
                <li key={q.code}>
                  <span dir="ltr">{q.code}</span>
                  <span className={styles.meter} style={{ '--w': `${(q.opens / maxQr) * 100}%` } as React.CSSProperties} />
                  <b>{fa(q.opens)}</b>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.none}>هنوز QRای اسکن نشده.</p>
          )}
          {data.devices.length > 0 && (
            <p className={styles.devices}>
              {data.devices.map((d) => `${DEVICE[d.device] ?? d.device} ${fa(Math.round((d.count / totalDevices) * 100))}٪`).join(' • ')}
            </p>
          )}
        </section>

        <section className={styles.card} aria-labelledby="speed-title">
          <div className={styles.cardHead}>
            <h2 id="speed-title">سرعت روی گوشی مهمان‌ها</h2>
            <p>همان سه عددی که گوگل برای رتبه می‌سنجد، از گوشی خود مهمان‌ها</p>
          </div>
          {data.vitals.length ? (
            <ul className={styles.vitals}>
              {data.vitals.map((v) => {
                const k = VITAL[v.metric]
                const verdict = v.p75 <= k.good ? 'good' : v.p75 <= k.poor ? 'fair' : 'poor'
                return (
                  <li key={v.metric}>
                    <span>{k.label}</span>
                    <b>{k.say(v.p75)}</b>
                    <span className={styles.verdict} data-verdict={verdict}>
                      {VERDICT[verdict]}
                    </span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className={styles.none}>هنوز اندازه‌ای نرسیده؛ با اولین بازدیدها پر می‌شود.</p>
          )}
        </section>
      </div>
      <p className={styles.privacy}>بدون کوکی و بدون شناسه‌ی شخصی؛ فقط شمارش. داده‌های خام بعد از مدتی خودشان پاک می‌شوند.</p>
    </div>
  )
}
