'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, useTransition } from 'react'
import { normalizeFa } from '@/lib/persian'
import { SeasonMini } from '@/modules/menu/components/SeasonLayer'
import t from '@/modules/menu/components/seasonThemes.module.css'
import type { HomeSection } from '@/modules/site/sections'
import keys from '../../components/counter.module.css'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { saveWindowAction } from './actions'
import type { Pick, Shelf, Window } from './data'
import { PageMap, glide, sectionLabel, type Part, type Status } from './PageMap'
import styles from './window.module.css'

/** which pane each of the window's words belongs to, and what a change to it is called */
const FIELDS: { k: keyof Window; part: Part | 'order' }[] = [
  { k: 'headline', part: 'hero' },
  { k: 'lede', part: 'hero' },
  { k: 'announcement', part: 'hero' },
  { k: 'counterTitle', part: 'today' },
  { k: 'featuredItems', part: 'today' },
  { k: 'wallTitle', part: 'wall' },
  { k: 'wallText', part: 'wall' },
  { k: 'wallArtist', part: 'wall' },
  { k: 'wallLink', part: 'wall' },
  { k: 'featuredPosts', part: 'journal' },
  { k: 'survey', part: 'visit' },
  { k: 'sections', part: 'order' },
]
/** Put a pick in a slot; one already in another slot trades places with what was here (null empties the slot). */
function put(base: (number | undefined)[], slot: number, id: number | null) {
  if (id === null) return void base.splice(slot, 1)
  const was = base.indexOf(id)
  if (was >= 0 && was !== slot) base[was] = base[slot]
  base[slot] = id
}
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * «ویترین»: the homepage's own room, laid out like «امروز». Beside it, held in place, the map of
 * the page from top to bottom (where every section stands, who fills it, what moved) and the one
 * cream «بچین»; in the list, every section of the page in that order as a night card, edited where
 * it sits. Nothing reaches the site until «بچین»; until then the map counts what is waiting.
 */
export function ShopWindow({ shelf }: { shelf: Shelf }) {
  const [saved, setSaved] = useState<Window>(shelf.window)
  const [w, setW] = useState<Window>(shelf.window)
  const [picking, setPicking] = useState<null | { kind: 'item'; slot: number } | { kind: 'post'; slot: number } | { kind: 'wallLink' }>(null)
  const [current, setCurrent] = useState<Part>('hero')
  const [mapOpen, setMapOpen] = useState(false)
  const [busy, start] = useTransition()
  const toast = useToast()
  const set = <K extends keyof Window>(k: K, v: Window[K]) => setW((x) => ({ ...x, [k]: v }))

  // what is waiting: each changed word, and the panes (and the order) it touches
  const changes = FIELDS.filter((f) => !same(w[f.k], saved[f.k]))
  const changed = new Set(changes.map((c) => c.part))
  const dirty = changes.length > 0

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => dirty && e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const save = useCallback(() => {
    if (!dirty || busy) return
    start(async () => {
      const r = await saveWindowAction(w)
      if (!r.ok) return toast.fail(r.error)
      setSaved(w)
      toast.say('ویترین چیده شد؛ صفحه‌ی اول همین حالا عوض شد.')
    })
  }, [dirty, busy, w, toast])

  // ⌘S / Ctrl+S keeps the window, as in any editor
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        save()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [save])

  // the map lights the pane that is in view: the last one whose head has passed the upper third
  const panes = useRef(new Map<Part, HTMLElement>())
  // after a jump the map keeps the chosen row lit while the page glides there (the last panes may never reach the top)
  const held = useRef(0)
  useEffect(() => {
    const look = () => {
      if (Date.now() < held.current) return
      let here: Part = 'hero'
      for (const el of document.querySelectorAll<HTMLElement>('[data-part]')) if (el.getBoundingClientRect().top < innerHeight * 0.36) here = el.dataset.part as Part
      setCurrent(here)
    }
    const frame = document.querySelector<HTMLElement>('[data-held-page]')
    look()
    addEventListener('scroll', look, { passive: true })
    frame?.addEventListener('scroll', look, { passive: true })
    return () => (removeEventListener('scroll', look), frame?.removeEventListener('scroll', look))
  }, [w.sections])
  const pane = (p: Part) => (el: HTMLElement | null) => void (el ? panes.current.set(p, el) : panes.current.delete(p))
  const jump = (p: Part) => {
    const el = panes.current.get(p)
    if (!el) return
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    el.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
    held.current = Date.now() + 1200
    setCurrent(p)
  }

  const item = (id: number) => shelf.items.find((i) => i.id === id)
  const post = (id: number) => shelf.posts.find((p) => p.id === id)
  const autoItems = shelf.items.filter((i) => i.auto).slice(0, 4)
  const plates = w.featuredItems.length ? w.featuredItems.map(item).filter((x): x is NonNullable<typeof x> => Boolean(x)) : autoItems
  const stories = w.featuredPosts.length ? w.featuredPosts.map(post).filter((x): x is Pick => Boolean(x)) : shelf.posts.slice(0, 3)
  const survey = w.survey ? shelf.surveys.find((s) => s.id === w.survey) : null

  const status: Record<Part, Status> = {
    hero: { line: w.announcement.trim() ? `تخته: ${w.announcement.trim()}` : `«${w.headline.trim() || 'بی‌تیتر'}»` },
    today: {
      tag: w.featuredItems.length ? { text: 'دستی', tone: 'hand' } : { text: 'خودکار', tone: 'auto' },
      line: [`${faNum(plates.length)} بشقاب`, shelf.seasons.length && `${faNum(shelf.seasons.length)} فصلی`].filter(Boolean).join('، '),
    },
    music: { tag: { text: 'اتاق گرامافون', tone: 'away' }, line: 'صفحه‌ها' },
    wall: { line: w.wallText.trim() ? w.wallTitle.trim() || 'روی دیوار' : 'هنوز متنی ندارد' },
    phone: { tag: { text: 'اتاق صداها', tone: 'away' }, line: 'تلفن قرمز' },
    instagram: { tag: { text: 'خودکار', tone: 'auto' }, line: 'پست‌های تازه' },
    journal: { tag: w.featuredPosts.length ? { text: 'دستی', tone: 'hand' } : { text: 'خودکار', tone: 'auto' }, line: `${faNum(stories.length)} نوشته` },
    visit: { tag: survey ? { text: 'دستی', tone: 'hand' } : { text: 'خودکار', tone: 'auto' }, line: survey?.title ?? 'آخرین نظرسنجی باز' },
  }

  const revert = () => {
    const before = w
    glide(() => setW(saved))
    toast.say('تغییرها کنار رفت؛ ویترین همان است که روی سایت است.', () => glide(() => setW(before)))
  }

  /* one pane's head: its place on the page, its name, a line on what it holds, its own keys */
  const head = (p: Part, title: string, line: string, end?: React.ReactNode) => (
    <div className={styles.paneHead}>
      <span className={styles.no} aria-hidden="true">
        {faNum(p === 'hero' ? 1 : w.sections.indexOf(p) + 2)}
      </span>
      <div className={styles.paneWho}>
        <h2 className={styles.paneTitle} tabIndex={-1}>
          {title}
          {changed.has(p) && <span className={styles.waiting}>تغییر نرفته</span>}
        </h2>
        <p className={styles.paneLine}>{line}</p>
      </div>
      {end && <div className={styles.paneEnd}>{end}</div>}
    </div>
  )

  const field = (label: string, max: number, value: string, control: React.ReactNode, hint?: string) => (
    <label className={styles.field}>
      <span className={styles.label}>
        {label}
        <span className={styles.count} data-near={value.length >= max * 0.9 || undefined}>
          {faNum(value.length)} از {faNum(max)}
        </span>
      </span>
      {control}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  )

  const away = (p: HomeSection, href: string, room: string, line: string) => (
    <section key={p} ref={pane(p)} data-part={p} className={`${styles.pane} ${styles.away}`} aria-label={sectionLabel(p)} style={{ viewTransitionName: `abi-pane-${p}` } as React.CSSProperties}>
      {head(p, sectionLabel(p), line, <Link className={keys.cBtn} href={href}>{room}</Link>)}
    </section>
  )

  const parts: Record<HomeSection, React.ReactNode> = {
    today: (
      <section key="today" ref={pane('today')} data-part="today" className={styles.pane} aria-label="پیشنهاد امروز" style={{ viewTransitionName: 'abi-pane-today' } as React.CSSProperties}>
        {head(
          'today',
          sectionLabel('today'),
          w.featuredItems.length ? 'چهار بشقابی که خودت چیدی؛ کارت‌های فصلی خودشان می‌آیند.' : 'خودکار: ویژه‌ها و پیشنهادهای باریستا. یک بشقاب را بزن تا خودت بچینی.',
          w.featuredItems.length > 0 && (
            <button type="button" className={keys.cBtn} onClick={() => set('featuredItems', [])}>
              برگرداندن به خودکار
            </button>
          ),
        )}
        {field('تیتر بخش', 60, w.counterTitle, <input className={kit.input} value={w.counterTitle} maxLength={60} onChange={(e) => set('counterTitle', e.target.value)} />)}
        {shelf.seasons.length > 0 && (
          <ul className={styles.seasons} aria-label="آیتم‌های فصلی">
            {shelf.seasons.map((s) => (
              <li key={s.id} className={`${styles.season} ${t.theme}`} data-theme={s.theme} data-phase={s.phase}>
                <SeasonMini theme={s.theme} />
                <span className={styles.seasonBand}>{s.label}</span>
                <span className={styles.seasonBody}>
                  {s.thumb ? <img src={s.thumb} alt="" loading="lazy" width={56} height={56} suppressHydrationWarning /> : <span className={styles.seasonEmpty} />}
                  <span>
                    <strong>{s.title}</strong>
                    <small>{s.phase === 'live' ? `روی صفحه‌ی اول با شمارش معکوس؛ ${faNum(s.days)} روز مانده (تا ${s.day})` : `از ${s.day} خودش می‌آید (${faNum(s.days)} روز دیگر)`}</small>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
        <ul className={styles.plates} aria-label="چهار بشقاب">
          {Array.from({ length: 4 }, (_, n) => {
            const it = plates[n]
            return (
              <li key={n}>
                <button type="button" className={styles.plate} data-empty={!it || undefined} onClick={() => setPicking({ kind: 'item', slot: n })} aria-label={it ? `بشقاب ${faNum(n + 1)}: ${it.title}. بزن تا عوض شود` : `بشقاب ${faNum(n + 1)}: خالی. بزن تا بچینی`}>
                  <span className={styles.plateArt}>
                    {it?.thumb ? <img src={it.thumb} alt="" loading="lazy" suppressHydrationWarning /> : it ? <b>{it.title.trim().charAt(0)}</b> : <b>+</b>}
                  </span>
                  <span className={styles.plateName}>{it?.title ?? 'خالی'}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className={styles.hint}>
          آیتم‌های فصلی (مثل «فقط تیرماه») هر کدام روی یک کارت بالای این بشقاب‌ها می‌آیند، با شمارش معکوس و طرح ماه یا فصل خودشان؛ از <Link href="/counter/menu">اتاق منو</Link>، زبانه‌ی «فصلی» گذاشته می‌شوند.
        </p>
      </section>
    ),
    wall: (
      <section key="wall" ref={pane('wall')} data-part="wall" className={styles.pane} aria-label="روی دیوار" style={{ viewTransitionName: 'abi-pane-wall' } as React.CSSProperties}>
        {head('wall', sectionLabel('wall'), 'نقاشی‌هایی که این روزها روی دیوار کافه است، و حرف هنرمندش.')}
        <div className={styles.wall}>
          <span className={styles.wallArt}>
            <img src="/brand/scenes/wall-720.webp" alt="" loading="lazy" width={720} height={900} />
          </span>
          <div className={styles.fields}>
            {field('عنوان', 60, w.wallTitle, <input className={kit.input} value={w.wallTitle} maxLength={60} onChange={(e) => set('wallTitle', e.target.value)} />)}
            {field('متن', 600, w.wallText, <textarea className={kit.textarea} value={w.wallText} maxLength={600} rows={4} placeholder="چند جمله درباره‌ی آنچه این روزها روی دیوار است" onChange={(e) => set('wallText', e.target.value)} />)}
            <div className={styles.two}>
              {field('نام هنرمند (اختیاری)', 80, w.wallArtist, <input className={kit.input} value={w.wallArtist} maxLength={80} placeholder="اسم هنرمند" onChange={(e) => set('wallArtist', e.target.value)} />)}
              <div className={styles.field}>
                <span className={styles.label}>پیوند به مجله (اختیاری)</span>
                <button type="button" className={styles.linkPick} data-empty={!w.wallLink || undefined} onClick={() => setPicking({ kind: 'wallLink' })} aria-label={w.wallLink ? `پیوند دیوار: ${post(w.wallLink)?.title ?? 'نوشته'}. بزن تا عوض شود` : 'پیوند دیوار به یک نوشته‌ی مجله'}>
                  <span>{w.wallLink ? (post(w.wallLink)?.title ?? 'نوشته') : 'یک نوشته را انتخاب کن'}</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
    journal: (
      <section key="journal" ref={pane('journal')} data-part="journal" className={styles.pane} aria-label="از مجله" style={{ viewTransitionName: 'abi-pane-journal' } as React.CSSProperties}>
        {head(
          'journal',
          sectionLabel('journal'),
          w.featuredPosts.length ? 'نوشته‌هایی که خودت انتخاب کردی.' : 'خودکار: تازه‌ترین نوشته‌ها. یکی را بزن تا خودت بچینی.',
          w.featuredPosts.length > 0 && (
            <button type="button" className={keys.cBtn} onClick={() => set('featuredPosts', [])}>
              برگرداندن به خودکار
            </button>
          ),
        )}
        <ul className={styles.stories} aria-label="سه نوشته">
          {Array.from({ length: 3 }, (_, n) => {
            const p = stories[n]
            return (
              <li key={n}>
                <button type="button" className={styles.story} data-empty={!p || undefined} onClick={() => setPicking({ kind: 'post', slot: n })} aria-label={p ? `نوشته ${faNum(n + 1)}: ${p.title}. بزن تا عوض شود` : `نوشته ${faNum(n + 1)}: خالی`}>
                  <span className={styles.storyArt}>
                    {p?.thumb ? <img src={p.thumb} alt="" loading="lazy" suppressHydrationWarning /> : <b>{p ? p.title.trim().charAt(0) : '+'}</b>}
                  </span>
                  <span className={styles.storyName}>{p?.title ?? 'خالی'}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    ),
    visit: (
      <section key="visit" ref={pane('visit')} data-part="visit" className={styles.pane} aria-label="به آبی بگو" style={{ viewTransitionName: 'abi-pane-visit' } as React.CSSProperties}>
        {head('visit', sectionLabel('visit'), 'کدام نظرسنجی روی کارت‌پستال این بخش باشد.')}
        <div className={styles.pills} role="group" aria-label="نظرسنجی این بخش">
          <button type="button" className={styles.pill} aria-pressed={w.survey === null} onClick={() => set('survey', null)}>
            خودکار (آخرین نظرسنجی باز)
          </button>
          {shelf.surveys.map((s) => (
            <button key={s.id} type="button" className={styles.pill} aria-pressed={w.survey === s.id} onClick={() => set('survey', s.id)}>
              {s.title}
            </button>
          ))}
        </div>
        {!shelf.surveys.length && <p className={styles.hint}>نظرسنجی بازی نیست؛ دعوت به گذاشتن صدا نشان داده می‌شود.</p>}
        <p className={styles.hint}>
          سه کاشی برای گفتن به خود کافه: این نظرسنجی با کارت‌پستال (پرسش اولش همان‌جا با یک ضربه جواب داده می‌شود، اگر حال، تک‌گزینه یا امتیاز باشد)، پیام صوتی با تلفن قرمز، و دایرکت اینستاگرام. زیرشان نوار «در گوگل مپ برای آبی بنویس» (پیوندش در اتاق <Link href="/counter/settings">تنظیمات کافه</Link>). هر راهی که نباشد، کاشی‌اش هم نیست.
        </p>
      </section>
    ),
    music: away('music', '/counter/music', 'اتاق گرامافون', 'صفحه‌های گرامافون در اتاق خودش گذاشته می‌شوند؛ اینجا فقط جایش در صفحه است.'),
    phone: away('phone', '/counter/voices', 'اتاق صداها', 'تلفن قرمز با صداهایی زنگ می‌زند که در اتاق صداها برای همه گذاشته شده‌اند.'),
    instagram: away('instagram', '/counter/settings', 'تنظیمات کافه', 'تازه‌ترین پست‌های اینستاگرام کافه، خودکار؛ نام صفحه در تنظیمات کافه است.'),
  }

  const saveKeys = (
    <>
      <button type="button" className={keys.cBtn} data-tone="cream" data-solid="" disabled={!dirty || busy} onClick={save}>
        {busy ? 'در حال چیدن…' : 'بچین'}
      </button>
      <a className={keys.cBtn} href="/" target="_blank" rel="noreferrer" aria-label="دیدن صفحه اول در زبانه‌ی تازه">
        دیدن صفحه اول
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />
        </svg>
      </a>
    </>
  )
  const waitLine = dirty ? `${faNum(changes.length)} تغییر هنوز روی سایت نرفته` : 'ویترین همان است که روی سایت است'

  return (
    <div className={styles.room}>
      <aside className={styles.side}>
        <PageMap order={w.sections} onChange={(next) => set('sections', next)} say={toast.say} current={current} onJump={jump} changed={changed} status={status} open={mapOpen} onOpen={setMapOpen} />
        <section className={styles.keep} aria-label="چیدن ویترین">
          <p className={styles.keepLine} data-dirty={dirty || undefined} aria-live="polite">
            <i aria-hidden="true" />
            {waitLine}
          </p>
          <div className={styles.keepKeys}>{saveKeys}</div>
          {dirty && (
            <button type="button" className={styles.revert} onClick={revert}>
              کنار گذاشتن تغییرها
            </button>
          )}
          <p className={styles.keepHint}>میان‌بر: ⌘S یا Ctrl+S</p>
        </section>
      </aside>

      <div className={`${styles.main} ${kit.night}`}>
        {/* 1 · the harbour: the words in the sky, the café below, the day's line on the sidewalk chalkboard */}
        <section ref={pane('hero')} data-part="hero" className={styles.pane} aria-label="بندر آبی">
          {head('hero', 'بندر آبی', 'بالای صفحه، همیشه اول: همان که مهمان اول می‌بیند.')}
          <figure className={styles.harbour} aria-label="پیش‌نمایش بالای صفحه اول">
            <div className={styles.sky}>
              <span className={styles.place}>کافه آبی، کافه هنری در بوشهر</span>
              <strong className={styles.harbourHead}>{w.headline.trim() || 'آبی منتظرته'}</strong>
              {w.lede.trim() && <span className={styles.harbourLede}>{w.lede}</span>}
            </div>
            <div className={styles.scene}>
              <img src="/brand/hero/front-wide-1280.webp" alt="" width={1280} height={587} />
              {w.announcement.trim() && (
                <span className={styles.board}>
                  <small>امروز در آبی</small>
                  {w.announcement}
                </span>
              )}
            </div>
          </figure>
          {field('تیتر بزرگ', 28, w.headline, <input className={`${kit.input} ${styles.headline}`} value={w.headline} maxLength={28} onChange={(e) => set('headline', e.target.value)} />, 'اسم کافه و شهر بالای تیتر خودشان می‌آیند.')}
          <div className={styles.two}>
            {field('جمله زیر تیتر', 220, w.lede, <textarea className={kit.textarea} value={w.lede} maxLength={220} rows={3} placeholder="یک جمله کوتاه زیر تیتر" onChange={(e) => set('lede', e.target.value)} />)}
            {field(
              'تخته امروز (اختیاری)',
              70,
              w.announcement,
              <textarea className={kit.textarea} value={w.announcement} maxLength={70} rows={3} placeholder="امروز حرفی برای مهمان‌ها داری؟" onChange={(e) => set('announcement', e.target.value.replace(/\n/g, ' '))} />,
              'یک خط؛ روی تخته جلوی کافه و بالای منو (همان اعلان اتاق «امروز»). خالی باشد، تخته نیست.',
            )}
          </div>
        </section>

        {w.sections.map((k) => parts[k])}
      </div>

      {/* phones: the one key at the thumb, above the «بخش‌ها» key */}
      <div className={styles.bar} data-dirty={dirty || undefined}>
        <p className={styles.keepLine} data-dirty={dirty || undefined}>
          <i aria-hidden="true" />
          {dirty ? `${faNum(changes.length)} تغییر نرفته` : 'همان روی سایت'}
        </p>
        {saveKeys}
      </div>

      <Picker
        open={Boolean(picking)}
        title={picking?.kind === 'item' ? `کدام نوشیدنی روی بشقاب ${faNum(picking.slot + 1)}؟` : picking?.kind === 'wallLink' ? 'پیوند دیوار به کدام نوشته؟' : `کدام نوشته در جای ${faNum((picking?.slot ?? 0) + 1)}؟`}
        options={picking?.kind === 'item' ? shelf.items : shelf.posts}
        chosen={picking?.kind === 'item' ? plates[picking.slot]?.id : picking?.kind === 'post' ? stories[picking.slot]?.id : picking?.kind === 'wallLink' ? (w.wallLink ?? undefined) : undefined}
        taken={picking?.kind === 'item' ? plates.map((p) => p.id) : picking?.kind === 'post' ? stories.map((p) => p.id) : []}
        allowNone={picking?.kind !== 'item' || w.featuredItems.length > 0}
        onClose={() => setPicking(null)}
        onPick={(id) => {
          if (!picking) return
          if (picking.kind === 'wallLink') set('wallLink', id)
          else if (picking.kind === 'item') {
            const base: (number | undefined)[] = w.featuredItems.length ? [...w.featuredItems] : autoItems.map((i) => i.id)
            put(base, picking.slot, id)
            set('featuredItems', [...new Set(base.filter((x) => x !== undefined))].slice(0, 4))
          } else {
            const base: (number | undefined)[] = w.featuredPosts.length ? [...w.featuredPosts] : shelf.posts.slice(0, 3).map((p) => p.id)
            put(base, picking.slot, id)
            set('featuredPosts', [...new Set(base.filter((x) => x !== undefined))].slice(0, 3))
          }
          setPicking(null)
        }}
      />
      {toast.view}
    </div>
  )
}

function Picker({
  open,
  title,
  options,
  chosen,
  taken,
  allowNone,
  onClose,
  onPick,
}: {
  open: boolean
  title: string
  options: Pick[]
  chosen?: number
  taken: number[]
  allowNone: boolean
  onClose: () => void
  onPick: (id: number | null) => void
}) {
  const [q, setQ] = useState('')
  const needle = normalizeFa(q)
  const list = options.filter((o) => !needle || normalizeFa(o.title).includes(needle))
  const close = () => (setQ(''), onClose())
  return (
    <Sheet
      open={open}
      onClose={close}
      title={title}
      tone="night"
      bar={
        <div className={kit.night}>
          <input className={`${kit.input} ${styles.pickFind}`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو" aria-label="جستجو" />
        </div>
      }
    >
      <ul className={`${styles.pickList} ${kit.night}`}>
        {allowNone && !needle && (
          <li>
            <button type="button" className={styles.pick} onClick={() => (setQ(''), onPick(null))}>
              <span className={styles.pickNone}>×</span>
              خالی بماند
            </button>
          </li>
        )}
        {list.map((o) => {
          const here = o.id === chosen
          const elsewhere = !here && taken.includes(o.id)
          return (
            <li key={o.id}>
              <button type="button" className={styles.pick} aria-current={here || undefined} onClick={() => (setQ(''), onPick(o.id))}>
                {o.thumb ? <img src={o.thumb} alt="" loading="lazy" /> : <span className={styles.pickNone}>{o.title.trim().charAt(0)}</span>}
                <span className={styles.pickName}>
                  {o.title}
                  {(here || elsewhere) && <small>{here ? 'همین‌جاست' : 'جای دیگری است؛ جایشان عوض می‌شود'}</small>}
                </span>
              </button>
            </li>
          )
        })}
        {!list.length && <li className={styles.pickNothing}>«{q.trim()}» پیدا نشد.</li>}
      </ul>
    </Sheet>
  )
}
