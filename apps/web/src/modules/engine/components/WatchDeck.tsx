import { Button } from '@/ui/Button'
import type { Watch } from '../watch'
import styles from './watch.module.css'

/**
 * «دیدبانی»: the lookout's deck of the engine room. Instruments, not charts: who is aboard now,
 * the guest's path from the QR to the tray, how fast pages are on real phones, what broke,
 * which addresses are knocked on in vain, and whether the machinery runs.
 */
const fa = (n: number, digits = 0) => n.toLocaleString('fa-IR', { maximumFractionDigits: digits })
const when = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })

type Grade = 'good' | 'fair' | 'poor'
const grade = (v: number | null, good: number, poor: number): Grade | undefined => (v == null ? undefined : v <= good ? 'good' : v <= poor ? 'fair' : 'poor')

export function WatchDeck({ data }: { data: Watch }) {
  const top = Math.max(1, ...data.funnel.map((s) => s.n))
  const first = data.funnel.find((s) => s.n > 0)?.n ?? 0
  return (
    <section id="watch" className={styles.deck} aria-labelledby="watch-title">
      <header className={styles.head}>
        <h2 id="watch-title" className={styles.title}>
          دیدبانی
        </h2>
        <p className={styles.hint}>از دفتر خود سایت، بی‌نام و بی‌کوکی. هر بار که صفحه را باز کنی تازه است.</p>
        <Button surface="staff" variant="text" href="/counter/engine#watch" external>
          تازه کن
        </Button>
      </header>

      <div className={styles.grid}>
        <article className={styles.card} aria-labelledby="w-now">
          <h3 id="w-now" className={styles.cardTitle}>
            الان روی سایت
          </h3>
          <p className={styles.big}>
            {fa(data.now.visitors)}
            <span className={styles.unit}> نفر در ۵ دقیقه‌ی گذشته</span>
          </p>
          {data.now.pages.length > 0 && (
            <ul className={styles.rows}>
              {data.now.pages.map((p) => (
                <li key={p.path}>
                  <span dir="ltr" className={styles.path}>
                    {p.path}
                  </span>
                  <span>{fa(p.n)}</span>
                </li>
              ))}
            </ul>
          )}
          {data.now.sources.length > 0 && (
            <p className={styles.small}>از کجا آمده‌اند (نیم ساعت): {data.now.sources.map((s) => `${s.source} ${fa(s.n)}`).join('، ')}</p>
          )}
          <p className={styles.small}>
            امروز: {fa(data.today.views)} بازدید از {fa(data.today.visitors)} نفر
          </p>
        </article>

        <article className={styles.card} aria-labelledby="w-path">
          <h3 id="w-path" className={styles.cardTitle}>
            مسیر مهمان، هفت روز
          </h3>
          <ol className={styles.funnel}>
            {data.funnel.map((s) => (
              <li key={s.step}>
                <span className={styles.step}>{s.step}</span>
                <span className={styles.bar} style={{ '--w': `${(s.n / top) * 100}%` } as React.CSSProperties} aria-hidden="true" />
                <span className={styles.count}>
                  {fa(s.n)}
                  {first > 0 && s.n !== first && <span className={styles.pct}> ({fa(Math.round((s.n / first) * 100))}٪)</span>}
                </span>
              </li>
            ))}
          </ol>
        </article>

        <article className={`${styles.card} ${styles.wide}`} aria-labelledby="w-speed">
          <h3 id="w-speed" className={styles.cardTitle}>
            سرعت روی گوشی‌های واقعی، هفت روز (صدک ۷۵)
          </h3>
          {data.speed.length ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">صفحه</th>
                    <th scope="col">LCP</th>
                    <th scope="col">INP</th>
                    <th scope="col">CLS</th>
                  </tr>
                </thead>
                <tbody>
                  {data.speed.map((r) => (
                    <tr key={r.path}>
                      <th scope="row" dir="ltr" className={styles.path}>
                        {r.path}
                      </th>
                      <td data-grade={grade(r.lcp, 2500, 4000)}>{r.lcp == null ? '–' : `${fa(r.lcp / 1000, 1)} ث`}</td>
                      <td data-grade={grade(r.inp, 200, 500)}>{r.inp == null ? '–' : `${fa(r.inp / 1000, 2)} ث`}</td>
                      <td data-grade={grade(r.cls, 0.1, 0.25)}>{r.cls == null ? '–' : fa(r.cls, 2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={styles.small}>هنوز عددی از گوشی‌ها نرسیده.</p>
          )}
          <p className={styles.small}>سبز یعنی خوب از نظر گوگل، کهربایی یعنی جای بهتر شدن دارد، قرمز یعنی کند.</p>
        </article>

        <article className={`${styles.card} ${styles.wide}`} aria-labelledby="w-errors">
          <h3 id="w-errors" className={styles.cardTitle}>
            خطاها، هفت روز
          </h3>
          {data.errors.length ? (
            <ul className={styles.errors}>
              {data.errors.map((e, i) => (
                <li key={i}>
                  <span className={styles.badge} data-kind={e.kind}>
                    {e.kind === 'server' ? 'سرور' : 'مرورگر'}
                  </span>
                  <span className={styles.msg} dir="auto">
                    {e.msg || 'بی‌پیام'}
                  </span>
                  <span className={styles.meta}>
                    <span dir="ltr" className={styles.path}>
                      {e.path}
                    </span>
                    {' • '}
                    {fa(e.n)} بار • آخرین: {when.format(new Date(e.last))}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.calm}>خطایی ثبت نشده.</p>
          )}
        </article>

        <article className={styles.card} aria-labelledby="w-missing">
          <h3 id="w-missing" className={styles.cardTitle}>
            درهای بسته (۴۰۴)، هفت روز
          </h3>
          {data.missing.length ? (
            <ul className={styles.rows}>
              {data.missing.map((m) => (
                <li key={m.path}>
                  <span dir="ltr" className={styles.path}>
                    {m.path}
                  </span>
                  <span>{fa(m.n)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.calm}>کسی پشت در بسته نماند.</p>
          )}
        </article>

        <article className={styles.card} aria-labelledby="w-health">
          <h3 id="w-health" className={styles.cardTitle}>
            سلامت موتور
          </h3>
          <ul className={styles.rows}>
            <li>
              <span>دیتابیس</span>
              <span data-grade={data.health.dbMs == null ? 'poor' : grade(data.health.dbMs, 50, 300)}>{data.health.dbMs == null ? 'جواب نداد' : `${fa(data.health.dbMs)} میلی‌ثانیه`}</span>
            </li>
            <li>
              <span>سرور بازی‌ها</span>
              <span data-grade={data.health.games ? 'good' : 'poor'}>{data.health.games ? 'روشن' : 'جواب نداد'}</span>
            </li>
            <li>
              <span>بلیت بازی فعال</span>
              <span>{fa(data.health.passes)}</span>
            </li>
            <li>
              <span>حساب قفل‌شده (رمز اشتباه)</span>
              <span data-grade={data.health.locked ? 'fair' : 'good'}>{fa(data.health.locked)}</span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}
