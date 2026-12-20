'use client'

import { useEffect, useState, useSyncExternalStore, useTransition, type FocusEvent, type ReactNode } from 'react'
import { faNum, toFaDigits, toLatinDigits } from '@/lib/persian'
import { MAX_TAX_PERCENT } from '@/modules/menu/tax'
import { Icon } from '@/ui/Icon'
import { useToast } from '@/ui/Toast'
import { Input, Textarea } from '@/ui/Field'
import { saveSignboardAction } from './actions'
import type { Signboard } from './data'
import { openState, tehranNow, weekLines } from './hours'
import { WeekBars } from './WeekBars'
import type { Day } from './week'
import styles from './signboard.module.css'

/** what a field shows on the café's card beside the list (it lights up while you write in it) */
type Spot = 'name' | 'desc' | 'hours' | 'address' | 'phone' | 'insta' | 'map'

const LABELS: Record<keyof Signboard, string> = {
  name: 'نام',
  latinName: 'نام لاتین',
  description: 'معرفی',
  instagram: 'اینستاگرام',
  phone: 'تلفن',
  address: 'نشانی',
  city: 'شهر',
  lat: 'جای روی نقشه',
  lng: 'جای روی نقشه',
  mapUrl: 'پیوند نقشه',
  week: 'ساعت کار',
  showPrices: 'نمایش قیمت‌ها',
  priceUnitNote: 'واحد قیمت',
  taxPercent: 'مالیات',
  offMenuNote: 'یادداشت پایین منو',
  aboutStory: 'داستان کافه',
  faq: 'پرسش‌ها',
  profiles: 'صفحه‌ها',
}
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
/** the fields that differ from what the site has now (the place on the map counts once) */
const changes = (b: Signboard, saved: Signboard) => (Object.keys(LABELS) as (keyof Signboard)[]).filter((k) => k !== 'lng' && (k === 'lat' ? !same([b.lat, b.lng], [saved.lat, saved.lng]) : !same(b[k], saved[k])))

/** the minute, ticking; 0 on the server, so the card's «باز است» only shows once the page is in the browser */
const minute = {
  sub: (on: () => void) => {
    const t = setInterval(on, 20_000)
    return () => clearInterval(t)
  },
  now: () => Math.floor(Date.now() / 60_000),
  server: () => 0,
}

/**
 * «تنظیمات کافه»: the café as the world reads it. Beside the list stands the café's card as Google
 * and the maps show it (the map, open now or not, the address, call, directions, Instagram); it
 * changes as you type, the line you are writing lights up on it, and a missing fact is a saffron
 * line that takes you to its field. The hours are bars along each day. Everything is saved at once
 * from the card's foot, with a way back.
 */
export function SignboardRoom({ board: initial }: { board: Signboard }) {
  const [saved, setSaved] = useState(initial)
  const [b, setB] = useState(initial)
  const [lit, setLit] = useState<Spot | null>(null)
  const [editing, setEditing] = useState<Day | null>(null)
  const [busy, start] = useTransition()
  const [locating, setLocating] = useState(false)
  const toast = useToast()
  const tick = useSyncExternalStore(minute.sub, minute.now, minute.server)
  const set = <K extends keyof Signboard>(k: K, v: Signboard[K]) => setB((x) => ({ ...x, [k]: v }))
  const changed = changes(b, saved)
  const dirty = changed.length > 0

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => dirty && e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function persist(next: Signboard, before: Signboard, undoing = false) {
    start(async () => {
      const r = await saveSignboardAction(next)
      if (!r.ok) return toast.fail(r.error)
      setSaved(next)
      setB(next)
      if (undoing) return toast.say('برگشت؛ سایت دوباره همان قبلی را می‌گوید.')
      toast.say('روی سایت نشست؛ گوگل و نقشه هم همین را می‌خوانند.', () => persist(before, next, true))
    })
  }

  /** a line of the card takes you to its field */
  function jump(id: string) {
    const el = document.getElementById(id)
    el?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    el?.focus({ preventScroll: true })
  }

  function locate() {
    if (!navigator.geolocation) return toast.fail('این دستگاه موقعیت نمی‌دهد.')
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false)
        setB((x) => ({ ...x, lat: Math.round(p.coords.latitude * 1e6) / 1e6, lng: Math.round(p.coords.longitude * 1e6) / 1e6 }))
        toast.say('جای فعلی تو ثبت شد؛ اگر توی کافه‌ای، همین درست است.')
      },
      () => (setLocating(false), toast.fail('موقعیت گرفته نشد. اجازه‌ی مکان را بده یا پیوند نقشه را بنویس.')),
      { enableHighAccuracy: true, timeout: 12000 },
    )
  }

  // which line of the card the focused field is (data-spot on the field's wrapper)
  const onFocus = (e: FocusEvent<HTMLDivElement>) => setLit(((e.target as HTMLElement).closest('[data-spot]')?.getAttribute('data-spot') as Spot) ?? null)
  const onBlur = (e: FocusEvent<HTMLDivElement>) => !e.currentTarget.contains(e.relatedTarget as Node) && setLit(null)

  const now = tick ? tehranNow(new Date(tick * 60_000)) : null
  const state = now ? openState(b.week, now.day, now.min) : null
  const lines = weekLines(b.week)
  const placed = b.lat !== null && b.lng !== null
  const ig = b.instagram.trim()

  return (
    <div className={styles.room}>
      <aside className={styles.side} aria-label="کارت کافه و ذخیره">
        {/* the café's card, as Google and the maps show it */}
        <section className={styles.card} aria-labelledby="card-name">
          <div className={styles.map} data-placed={placed || undefined} data-lit={lit === 'map' || undefined}>
            <span className={styles.drop} aria-hidden="true" />
            <span className={styles.sea} aria-hidden="true">
              خلیج فارس
            </span>
            {placed ? (
              <a className={styles.mapKey} href={`https://www.openstreetmap.org/?mlat=${b.lat}&mlon=${b.lng}#map=18/${b.lat}/${b.lng}`} target="_blank" rel="noreferrer">
                دیدن روی نقشه
              </a>
            ) : (
              <button type="button" className={styles.mapKey} data-miss="" onClick={() => jump('sb-locate')}>
                جای کافه روی نقشه نیست
              </button>
            )}
          </div>
          <div className={styles.cardBody}>
            <div className={styles.cardName} data-lit={lit === 'name' || undefined}>
              <strong id="card-name">{b.name.trim() || 'کافه آبی'}</strong>
              {b.latinName.trim() && <small dir="ltr">{b.latinName.trim()}</small>}
            </div>
            {b.description.trim() ? (
              <p className={styles.cardDesc} data-lit={lit === 'desc' || undefined}>
                {b.description.trim()}
              </p>
            ) : (
              <CardLine miss onClick={() => jump('sb-desc')} icon={I.pen}>
                یک جمله معرفی بنویس
              </CardLine>
            )}
            <div className={styles.hours} data-lit={lit === 'hours' || undefined}>
              <p className={styles.openNow} data-open={state?.open || undefined} aria-live="polite">
                {!state ? ' ' : state.open ? (
                  <>
                    <b>الان باز است</b> تا {toFaDigits(state.until)}
                  </>
                ) : (
                  <>
                    <b>الان بسته است</b>
                    {state.from ? ` • از ${toFaDigits(state.from)} باز می‌شود` : ''}
                  </>
                )}
              </p>
              <dl className={styles.cardWeek}>
                {lines.map((l) => (
                  <div key={l.label}>
                    <dt>{l.label}</dt>
                    <dd>{l.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <CardLine lit={lit === 'address'} miss={!b.address.trim()} onClick={() => jump('sb-address')} icon={I.pin}>
              {b.address.trim() ? `${b.address.trim()}${b.city.trim() && !b.address.includes(b.city.trim()) ? `، ${b.city.trim()}` : ''}` : 'نشانی را بنویس'}
            </CardLine>
            <CardLine lit={lit === 'phone'} miss={!b.phone.trim()} onClick={() => jump('sb-phone')} icon={I.phone} ltr={!!b.phone.trim()}>
              {b.phone.trim() || 'تلفن را بنویس تا «زنگ بزن» روشن شود'}
            </CardLine>
            <div className={styles.acts} aria-hidden="true">
              <span data-off={!b.phone.trim() || undefined}>
                {I.phone}
                زنگ
              </span>
              <span data-off={(!placed && !b.mapUrl.trim()) || undefined}>
                {I.route}
                مسیر
              </span>
              <span data-off={!ig || undefined} data-lit={lit === 'insta' || undefined}>
                {I.insta}
                اینستاگرام
              </span>
            </div>
          </div>
        </section>

        {/* saving: in the side on wide screens; on phones, a bar over the page while something is unsaved */}
        <section className={styles.save} data-dirty={dirty || undefined} aria-label="ذخیره تغییرها">
          <p aria-live="polite">
            {dirty ? (
              <>
                <i aria-hidden="true" />
                <b>{faNum(changed.length)} تغییر</b> هنوز روی سایت نرفته
                <small>{changed.map((k) => LABELS[k]).join('، ')}</small>
              </>
            ) : (
              'همه‌چیز همان است که روی سایت است.'
            )}
          </p>
          <div className={styles.saveKeys}>
            <button type="button" className={styles.tile} disabled={!dirty || busy} onClick={() => setB(saved)}>
              {I.undo}
              برگردان
            </button>
            <button type="button" className={styles.tileMain} disabled={!dirty || busy} onClick={() => persist(b, saved)}>
              {busy ? 'در حال نوشتن…' : 'روی سایت بنویس'}
            </button>
          </div>
        </section>
      </aside>

      <div className={styles.list} onFocus={onFocus} onBlur={onBlur}>
        <Box icon={I.pen} title="نام و تماس" note="روی کارت کافه">
          <div className={styles.two}>
            <Field label="نام" spot="name">
              <Input bare className={styles.in} value={b.name} maxLength={60} onChange={(e) => set('name', e.target.value)} />
            </Field>
            <Field label="نام لاتین" spot="name">
              <Input bare className={styles.in} dir="ltr" value={b.latinName} maxLength={60} onChange={(e) => set('latinName', e.target.value)} />
            </Field>
          </div>
          <Field label="معرفی یک‌جمله‌ای" spot="desc" count={[b.description.length, 300]} hint="همین جمله را گوگل و دستیارهای هوش مصنوعی درباره آبی می‌گویند.">
            <Textarea bare id="sb-desc" className={styles.in} rows={2} value={b.description} maxLength={300} onChange={(e) => set('description', e.target.value)} placeholder="مثلاً: کافه‌ای هنری در بوشهر، با …" />
          </Field>
          <div className={styles.two}>
            <Field label="اینستاگرام" spot="insta">
              <span className={styles.prefixed}>
                <span aria-hidden="true">@</span>
                <Input bare className={styles.in} dir="ltr" value={b.instagram} maxLength={40} onChange={(e) => set('instagram', e.target.value.replace(/^@/, ''))} />
              </span>
            </Field>
            <Field label="تلفن" spot="phone" hint="روی سایت دکمه «زنگ بزن» می‌شود.">
              <Input bare id="sb-phone" className={styles.in} dir="ltr" inputMode="tel" value={b.phone} maxLength={30} onChange={(e) => set('phone', e.target.value)} placeholder="077…" />
            </Field>
          </div>
        </Box>

        <Box icon={I.clock} title="ساعت کار" note="روی کارت کافه">
          <div data-spot="hours">
            <WeekBars week={b.week} onChange={(w) => set('week', w)} editing={editing} setEditing={setEditing} />
          </div>
          <p className={styles.hint}>
            {I.info}
            دو سر هر نوار را بکش، یا رویش بزن تا ساعت را دقیق بنویسی. زدن جای خالی یک روز، نوبت تازه‌ای همان‌جا می‌سازد.
          </p>
        </Box>

        <Box icon={I.pin} title="نشانی و نقشه" note="روی کارت کافه">
          <Field label="نشانی کامل" spot="address" count={[b.address.length, 300]}>
            <Textarea bare id="sb-address" className={styles.in} rows={2} value={b.address} maxLength={300} onChange={(e) => set('address', e.target.value)} />
          </Field>
          <div className={styles.two}>
            <Field label="شهر" spot="address">
              <Input bare className={styles.in} value={b.city} maxLength={40} onChange={(e) => set('city', e.target.value)} />
            </Field>
            <Field label="پیوند نقشه (نشان، بلد یا گوگل)" spot="map">
              <Input bare className={styles.in} dir="ltr" value={b.mapUrl} onChange={(e) => set('mapUrl', e.target.value)} placeholder="https://" />
            </Field>
          </div>
          <div className={styles.geo} data-spot="map">
            <span className={styles.geoMark} data-placed={placed || undefined} aria-hidden="true">
              {I.pin}
            </span>
            <span className={styles.geoText}>
              {placed ? (
                <>
                  جای کافه روی نقشه ثبت شده
                  <small dir="ltr">{`${b.lat!.toFixed(5)}, ${b.lng!.toFixed(5)}`}</small>
                </>
              ) : (
                <>
                  جای کافه روی نقشه هنوز ثبت نشده
                  <small>توی کافه که هستی، دکمه را بزن.</small>
                </>
              )}
            </span>
            <button id="sb-locate" type="button" className={styles.tile} disabled={locating} onClick={locate}>
              {I.locate}
              {locating ? 'در حال پیدا کردن…' : placed ? 'دوباره، از جای فعلی من' : 'جای فعلی من'}
            </button>
          </div>
        </Box>

        <Box icon={I.quote} title="درباره آبی" note="صفحه «درباره آبی»">
          <Field label="داستان کافه" count={[b.aboutStory.length, 1500]} hint="فقط واقعیت بنویس؛ همین را دستیارهای هوش مصنوعی نقل می‌کنند. بندها را با یک خط خالی جدا کن.">
            <Textarea bare className={styles.in} rows={6} value={b.aboutStory} maxLength={1500} onChange={(e) => set('aboutStory', e.target.value)} placeholder="از کی، چه کسانی، چه چیزی آبی را آبی می‌کند." />
          </Field>

          <div className={styles.group}>
            <div className={styles.groupHead}>
              <span className={styles.label}>پرسش‌های پرتکرار</span>
              <span className={styles.count}>{`${faNum(b.faq.length)} از ۱۲`}</span>
            </div>
            {b.faq.length > 0 && (
              <ol className={styles.qas}>
                {b.faq.map((q, i) => (
                  <li key={i} className={styles.qa}>
                    <span className={styles.qaNum} aria-hidden="true">
                      {faNum(i + 1)}
                    </span>
                    <div className={styles.qaFields}>
                      <Input bare className={styles.in} value={q.question} maxLength={120} aria-label={`پرسش ${faNum(i + 1)}`} placeholder="مثلاً: وای‌فای دارید؟" onChange={(e) => set('faq', b.faq.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)))} />
                      <Textarea bare className={styles.in} rows={2} value={q.answer} maxLength={500} aria-label={`جواب ${faNum(i + 1)}`} placeholder="جواب کوتاه و دقیق" onChange={(e) => set('faq', b.faq.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)))} />
                    </div>
                    <button type="button" className={styles.tileIcon} aria-label={`برداشتن پرسش ${faNum(i + 1)}`} onClick={() => set('faq', b.faq.filter((_, j) => j !== i))}>
                      {I.x}
                    </button>
                  </li>
                ))}
              </ol>
            )}
            {b.faq.length < 12 && (
              <button type="button" className={styles.tileAdd} onClick={() => set('faq', [...b.faq, { question: '', answer: '' }])}>
                {I.plus}
                پرسش تازه
              </button>
            )}
          </div>

          <div className={styles.group}>
            <div className={styles.groupHead}>
              <span className={styles.label}>صفحه کافه در جاهای دیگر</span>
              <span className={styles.count}>{`${faNum(b.profiles.length)} از ۸`}</span>
            </div>
            {b.profiles.map((u, i) => (
              <div key={i} className={styles.linkRow}>
                <span className={styles.linkMark} aria-hidden="true">
                  {I.link}
                </span>
                <Input bare className={styles.in} dir="ltr" value={u} aria-label={`پیوند ${faNum(i + 1)}`} placeholder="https://" onChange={(e) => set('profiles', b.profiles.map((x, j) => (j === i ? e.target.value : x)))} />
                <button type="button" className={styles.tileIcon} aria-label={`برداشتن پیوند ${faNum(i + 1)}`} onClick={() => set('profiles', b.profiles.filter((_, j) => j !== i))}>
                  {I.x}
                </button>
              </div>
            ))}
            {b.profiles.length < 8 && (
              <button type="button" className={styles.tileAdd} onClick={() => set('profiles', [...b.profiles, ''])}>
                {I.plus}
                پیوند تازه
              </button>
            )}
            <p className={styles.hint}>
              {I.info}
              صفحه آبی در گوگل مپ، نشان، بلد یا تلگرام؛ موتورها با این‌ها می‌فهمند همه یک کافه‌اند.
            </p>
          </div>
        </Box>

        <Box icon={I.menu} title="منوی مهمان‌ها" note="صفحه منو">
          <button type="button" role="switch" aria-checked={b.showPrices} className={styles.switch} onClick={() => set('showPrices', !b.showPrices)}>
            <span>
              نمایش قیمت‌ها
              <small>{b.showPrices ? 'قیمت‌ها روی منو دیده می‌شوند' : 'منو بدون قیمت دیده می‌شود'}</small>
            </span>
            <span className={styles.lever} aria-hidden="true" />
          </button>
          <Field label="یادداشت واحد قیمت" count={[b.priceUnitNote.length, 80]}>
            <Input bare className={styles.in} value={b.priceUnitNote} maxLength={80} onChange={(e) => set('priceUnitNote', e.target.value)} />
          </Field>
          <Field
            label="مالیات بر ارزش افزوده (درصد)"
            hint={
              b.taxPercent > 0
                ? `سینی مهمان جمع سفارش، ${faNum(b.taxPercent)}٪ مالیات و جمع کل را جدا نشان می‌دهد و بالای منو، روی برگه‌ای زیر کارت منو، نوشته می‌شود که مالیات اضافه می‌شود.`
                : 'صفر یعنی بدون مالیات: سینی فقط جمع سفارش را نشان می‌دهد.'
            }
          >
            <Input bare
              className={styles.in}
              inputMode="numeric"
              value={faNum(b.taxPercent)}
              maxLength={2}
              onChange={(e) => {
                const n = Number(toLatinDigits(e.target.value).replace(/\D/g, '') || '0')
                set('taxPercent', Math.min(MAX_TAX_PERCENT, n))
              }}
            />
          </Field>
          <Field label="یادداشت پایین منو" count={[b.offMenuNote.length, 600]} hint="ته منو، روی برگه‌ای با عنوان «خارج از منو» می‌آید.">
            <Textarea bare className={styles.in} rows={3} value={b.offMenuNote} maxLength={600} onChange={(e) => set('offMenuNote', e.target.value)} placeholder="مثلاً: نوشیدنی فصلی امروز را از پیشخوان بپرسید." />
          </Field>
        </Box>
      </div>
      {toast.view}
    </div>
  )
}

function Box({ icon, title, note, children }: { icon: ReactNode; title: string; note: string; children: ReactNode }) {
  const id = `box-${title.replace(/\s/g, '-')}`
  return (
    <section className={styles.box} aria-labelledby={id}>
      <div className={styles.boxHead}>
        <span className={styles.boxKey} aria-hidden="true">
          {icon}
        </span>
        <h2 id={id}>{title}</h2>
        <small>{note}</small>
      </div>
      {children}
    </section>
  )
}

/** a labelled field; `spot` is the line of the card it lights up, `count` its length and limit */
function Field({ label, spot, count, hint, children }: { label: string; spot?: Spot; count?: [number, number]; hint?: string; children: ReactNode }) {
  return (
    <label className={styles.field} data-spot={spot}>
      <span className={styles.labelRow}>
        <span className={styles.label}>{label}</span>
        {count && count[0] > count[1] * 0.6 && <span className={styles.count}>{`${faNum(count[0])} از ${faNum(count[1])}`}</span>}
      </span>
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  )
}

/** a line of the card: a fact, or (saffron) a missing one that takes you to its field */
function CardLine({ icon, lit, miss, ltr, onClick, children }: { icon: ReactNode; lit?: boolean; miss?: boolean; ltr?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={styles.line} data-lit={lit || undefined} data-miss={miss || undefined} onClick={onClick}>
      {icon}
      <span dir={ltr ? 'ltr' : undefined}>{children}</span>
    </button>
  )
}

const I = {
  pen: <Icon name="pen" size={18} />,
  clock: <Icon name="clock" size={18} />,
  pin: <Icon name="pin" size={18} />,
  phone: <Icon name="phone" size={18} />,
  insta: <Icon name="instagram" size={18} />,
  route: <Icon name="route" size={18} />,
  quote: <Icon name="quote" size={18} />,
  menu: <Icon name="list" size={18} />,
  info: <Icon name="info" size={18} />,
  locate: <Icon name="locate" size={18} />,
  link: <Icon name="link" size={18} />,
  undo: <Icon name="undo" size={18} />,
  plus: <Icon name="plus" size={18} />,
  x: <Icon name="close" size={18} />,
}
