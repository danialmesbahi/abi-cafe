'use client'

import { useEffect, useState, useTransition } from 'react'
import { useToast } from '../kit'
import kit from '../rooms.module.css'
import { saveSignboardAction } from './actions'
import type { Signboard } from './data'
import { DAY_FA, WEEK, type Day, type Shift } from './week'
import styles from './signboard.module.css'

const fa = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!)

/** «شنبه تا چهارشنبه: ۹ تا ۲۳» — the week as guests will read it on the site. */
function weekLines(week: Record<Day, Shift[]>) {
  const lines: { days: Day[]; text: string }[] = []
  for (const d of WEEK) {
    const text = week[d].length ? week[d].map((s) => `${fa(s.opens)} تا ${fa(s.closes)}`).join(' و ') : 'تعطیل'
    const last = lines[lines.length - 1]
    if (last && last.text === text) last.days.push(d)
    else lines.push({ days: [d], text })
  }
  return lines.map((l) => ({ label: l.days.length > 2 ? `${DAY_FA[l.days[0]!]} تا ${DAY_FA[l.days[l.days.length - 1]!]}` : l.days.map((d) => DAY_FA[d]).join(' و '), text: l.text }))
}

/**
 * «تابلوی سر در»: the café's facts as the things on its front: the hanging name board (it
 * sways, and changes as you type), the brass plaque of opening hours by the door, the
 * address card. What is written here is what the site, maps and search engines say.
 */
export function SignboardRoom({ board: initial }: { board: Signboard }) {
  const [b, setB] = useState(initial)
  const [dirty, setDirty] = useState(false)
  const [busy, start] = useTransition()
  const [locating, setLocating] = useState(false)
  const toast = useToast()
  const set = <K extends keyof Signboard>(k: K, v: Signboard[K]) => (setB((x) => ({ ...x, [k]: v })), setDirty(true))
  const setDay = (d: Day, shifts: Shift[]) => set('week', { ...b.week, [d]: shifts })

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => dirty && e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function save() {
    start(async () => {
      const r = await saveSignboardAction(b)
      if (!r.ok) return toast.fail(r.error)
      setDirty(false)
      toast.say('تابلو به‌روز شد؛ سایت، نقشه و موتورهای جستجو همین را می‌خوانند.')
    })
  }

  return (
    <div className={styles.room}>
      {/* the hanging name board */}
      <div className={styles.signWrap} aria-hidden="true">
        <span className={styles.bracket} />
        <div className={styles.sign}>
          <span className={styles.chainL} />
          <span className={styles.chainR} />
          <strong>{b.name || 'کافه آبی'}</strong>
          {b.latinName && <small>{b.latinName}</small>}
        </div>
      </div>

      <div className={styles.grid}>
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>نام و معرفی</h2>
          <div className={styles.two}>
            <label className={kit.field}>
              <span className={kit.label}>نام</span>
              <input className={kit.input} value={b.name} maxLength={60} onChange={(e) => set('name', e.target.value)} />
            </label>
            <label className={kit.field}>
              <span className={kit.label}>نام لاتین</span>
              <input className={kit.input} dir="ltr" value={b.latinName} maxLength={60} onChange={(e) => set('latinName', e.target.value)} />
            </label>
          </div>
          <label className={kit.field}>
            <span className={kit.label}>معرفی یک‌جمله‌ای</span>
            <textarea className={kit.textarea} rows={2} value={b.description} maxLength={300} onChange={(e) => set('description', e.target.value)} placeholder="مثلاً: کافه‌ای هنری کنار دریای بوشهر، با قهوه، چای کرک و دیوارهای پر از نقاشی." />
            <span className={kit.hint}>همین جمله را گوگل و دستیارهای هوش مصنوعی درباره‌ی آبی می‌گویند.</span>
          </label>
          <div className={styles.two}>
            <label className={kit.field}>
              <span className={kit.label}>اینستاگرام</span>
              <span className={styles.prefixed}>
                <span>@</span>
                <input className={kit.input} dir="ltr" value={b.instagram} maxLength={40} onChange={(e) => set('instagram', e.target.value.replace(/^@/, ''))} />
              </span>
            </label>
            <label className={kit.field}>
              <span className={kit.label}>تلفن</span>
              <input className={kit.input} dir="ltr" inputMode="tel" value={b.phone} maxLength={30} onChange={(e) => set('phone', e.target.value)} placeholder="077…" />
            </label>
          </div>
        </section>

        {/* the brass plaque by the door */}
        <section className={styles.plaque} aria-labelledby="hours-title">
          <span className={styles.screw} data-pos="a" aria-hidden="true" />
          <span className={styles.screw} data-pos="b" aria-hidden="true" />
          <span className={styles.screw} data-pos="c" aria-hidden="true" />
          <span className={styles.screw} data-pos="d" aria-hidden="true" />
          <h2 id="hours-title" className={styles.plaqueTitle}>
            ساعت کار
          </h2>
          <ul className={styles.days}>
            {WEEK.map((d) => {
              const shifts = b.week[d]
              const open = shifts.length > 0
              return (
                <li key={d} className={styles.day} data-closed={!open || undefined}>
                  <span className={styles.dayName}>{DAY_FA[d]}</span>
                  <button type="button" role="switch" aria-checked={open} className={styles.dayToggle} onClick={() => setDay(d, open ? [] : [{ opens: '09:00', closes: '23:00' }])} aria-label={`${DAY_FA[d]}: ${open ? 'باز' : 'تعطیل'}`}>
                    {open ? 'باز' : 'تعطیل'}
                  </button>
                  <span className={styles.shifts}>
                    {shifts.map((s, k) => (
                      <span key={k} className={styles.shift}>
                        <input type="time" step={900} value={s.opens} aria-label={`${DAY_FA[d]} از`} onChange={(e) => setDay(d, shifts.map((x, j) => (j === k ? { ...x, opens: e.target.value } : x)))} />
                        <span aria-hidden="true">تا</span>
                        <input type="time" step={900} value={s.closes} aria-label={`${DAY_FA[d]} تا`} onChange={(e) => setDay(d, shifts.map((x, j) => (j === k ? { ...x, closes: e.target.value } : x)))} />
                        {k > 0 && (
                          <button type="button" className={styles.mini} onClick={() => setDay(d, shifts.filter((_, j) => j !== k))} aria-label="حذف نوبت دوم">
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                    {open && shifts.length < 2 && (
                      <button type="button" className={styles.mini} onClick={() => setDay(d, [...shifts, { opens: '17:00', closes: '23:00' }])} title="نوبت دوم (مثلاً بعد از استراحت ظهر)">
                        + نوبت
                      </button>
                    )}
                    {open && (
                      <button
                        type="button"
                        className={styles.copy}
                        onClick={() => set('week', Object.fromEntries(WEEK.map((x) => [x, b.week[x].length || x === d ? shifts.map((s) => ({ ...s })) : b.week[x]])) as Record<Day, Shift[]>)}
                        title="همین ساعت برای همه‌ی روزهای باز"
                      >
                        برای همه
                      </button>
                    )}
                  </span>
                </li>
              )
            })}
          </ul>
          <div className={styles.reads}>
            <p className={styles.readsLabel}>روی سایت این‌طور نوشته می‌شود:</p>
            <dl>
              {weekLines(b.week).map((l) => (
                <div key={l.label}>
                  <dt>{l.label}</dt>
                  <dd>{l.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>نشانی</h2>
          <label className={kit.field}>
            <span className={kit.label}>نشانی کامل</span>
            <textarea className={kit.textarea} rows={2} value={b.address} maxLength={300} onChange={(e) => set('address', e.target.value)} />
          </label>
          <div className={styles.two}>
            <label className={kit.field}>
              <span className={kit.label}>شهر</span>
              <input className={kit.input} value={b.city} maxLength={40} onChange={(e) => set('city', e.target.value)} />
            </label>
            <label className={kit.field}>
              <span className={kit.label}>پیوند نقشه (نشان، بلد یا گوگل)</span>
              <input className={kit.input} dir="ltr" value={b.mapUrl} onChange={(e) => set('mapUrl', e.target.value)} placeholder="https://" />
            </label>
          </div>
          <div className={styles.geo}>
            <span className={styles.pin} aria-hidden="true" />
            <span className={styles.geoText}>{b.lat !== null && b.lng !== null ? <span dir="ltr">{`${b.lat.toFixed(5)}, ${b.lng.toFixed(5)}`}</span> : 'جای کافه روی نقشه هنوز ثبت نشده.'}</span>
            <button
              type="button"
              className={kit.btnGhost}
              disabled={locating}
              onClick={() => {
                if (!navigator.geolocation) return toast.fail('این دستگاه موقعیت نمی‌دهد.')
                setLocating(true)
                navigator.geolocation.getCurrentPosition(
                  (p) => {
                    setLocating(false)
                    setB((x) => ({ ...x, lat: Math.round(p.coords.latitude * 1e6) / 1e6, lng: Math.round(p.coords.longitude * 1e6) / 1e6 }))
                    setDirty(true)
                    toast.say('جای فعلی تو ثبت شد؛ اگر توی کافه‌ای، همین درست است.')
                  },
                  () => (setLocating(false), toast.fail('موقعیت گرفته نشد. اجازه‌ی مکان را بده یا دستی بنویس.')),
                  { enableHighAccuracy: true, timeout: 12000 },
                )
              }}
            >
              {locating ? 'در حال پیدا کردن…' : 'جای فعلی من (در کافه بزن)'}
            </button>
            {b.lat !== null && b.lng !== null && (
              <a className={styles.mapLink} href={`https://www.openstreetmap.org/?mlat=${b.lat}&mlon=${b.lng}#map=18/${b.lat}/${b.lng}`} target="_blank" rel="noreferrer">
                دیدن روی نقشه
              </a>
            )}
          </div>
        </section>

        {/* «درباره آبی»: what guests, Google and AI assistants read about the café (/about) */}
        <section className={styles.card} aria-labelledby="about-title">
          <h2 id="about-title" className={styles.cardTitle}>
            درباره آبی
          </h2>
          <label className={kit.field}>
            <span className={kit.label}>داستان کافه</span>
            <textarea className={kit.textarea} rows={6} value={b.aboutStory} maxLength={1500} onChange={(e) => set('aboutStory', e.target.value)} placeholder="از کی، چه کسانی، چه چیزی آبی را آبی می‌کند. بندها را با یک خط خالی جدا کن." />
            <span className={kit.hint}>روی صفحه «درباره آبی» می‌آید؛ فقط واقعیت بنویس، همین را دستیارهای هوش مصنوعی نقل می‌کنند.</span>
          </label>

          <div className={styles.list}>
            <span className={kit.label}>پرسش‌های پرتکرار</span>
            {b.faq.map((q, i) => (
              <div key={i} className={styles.qa}>
                <input className={kit.input} value={q.question} maxLength={120} aria-label={`پرسش ${fa(String(i + 1))}`} placeholder="مثلاً: وای‌فای دارید؟" onChange={(e) => set('faq', b.faq.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)))} />
                <textarea className={kit.textarea} rows={2} value={q.answer} maxLength={500} aria-label={`جواب ${fa(String(i + 1))}`} placeholder="جواب کوتاه و دقیق" onChange={(e) => set('faq', b.faq.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)))} />
                <button type="button" className={styles.remove} aria-label={`برداشتن پرسش ${fa(String(i + 1))}`} onClick={() => set('faq', b.faq.filter((_, j) => j !== i))}>
                  ×
                </button>
              </div>
            ))}
            {b.faq.length < 12 && (
              <button type="button" className={styles.mini} onClick={() => set('faq', [...b.faq, { question: '', answer: '' }])}>
                + پرسش
              </button>
            )}
          </div>

          <div className={styles.list}>
            <span className={kit.label}>صفحه کافه در جاهای دیگر</span>
            {b.profiles.map((u, i) => (
              <div key={i} className={styles.link}>
                <input className={kit.input} dir="ltr" value={u} aria-label={`پیوند ${fa(String(i + 1))}`} placeholder="https://" onChange={(e) => set('profiles', b.profiles.map((x, j) => (j === i ? e.target.value : x)))} />
                <button type="button" className={styles.remove} aria-label={`برداشتن پیوند ${fa(String(i + 1))}`} onClick={() => set('profiles', b.profiles.filter((_, j) => j !== i))}>
                  ×
                </button>
              </div>
            ))}
            {b.profiles.length < 8 && (
              <button type="button" className={styles.mini} onClick={() => set('profiles', [...b.profiles, ''])}>
                + پیوند
              </button>
            )}
            <span className={kit.hint}>صفحه آبی در گوگل مپ، نشان، بلد یا تلگرام؛ موتورها با این‌ها می‌فهمند همه یک کافه‌اند.</span>
          </div>
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>منوی مهمان‌ها</h2>
          <button type="button" role="switch" aria-checked={b.showPrices} className={kit.switch} onClick={() => set('showPrices', !b.showPrices)}>
            <span>
              نمایش قیمت‌ها
              <small>خاموش: منو بدون قیمت دیده می‌شود</small>
            </span>
            <span className={kit.lever} aria-hidden="true" />
          </button>
          <label className={kit.field}>
            <span className={kit.label}>یادداشت واحد قیمت</span>
            <input className={kit.input} value={b.priceUnitNote} maxLength={80} onChange={(e) => set('priceUnitNote', e.target.value)} />
          </label>
          <label className={kit.field}>
            <span className={kit.label}>یادداشت پایین منو</span>
            <textarea className={kit.textarea} rows={3} value={b.offMenuNote} maxLength={600} onChange={(e) => set('offMenuNote', e.target.value)} placeholder="مثلاً: نوشیدنی فصلی امروز را از پیشخوان بپرسید." />
            <span className={kit.hint}>ته منو، روی برگه‌ای با عنوان «خارج از منو» می‌آید.</span>
          </label>
        </section>
      </div>

      <div className={styles.saveBar} data-dirty={dirty || undefined}>
        <span>{dirty ? 'تغییرها هنوز روی تابلو نرفته‌اند.' : 'همه‌چیز روی تابلوست.'}</span>
        <button type="button" className={kit.btnCream} disabled={!dirty || busy} onClick={save}>
          {busy ? 'در حال نوشتن…' : 'روی تابلو بنویس'}
        </button>
      </div>
      {toast.view}
    </div>
  )
}
