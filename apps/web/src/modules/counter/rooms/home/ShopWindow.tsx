'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useEffect, useState, useTransition } from 'react'
import { normalizeFa } from '@/lib/persian'
import { SeasonMini } from '@/modules/menu/components/SeasonLayer'
import t from '@/modules/menu/components/seasonThemes.module.css'
import { HomeFlow } from '@/modules/site/components/HomeFlow'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { saveWindowAction } from './actions'
import type { Pick, Shelf, Window } from './data'
import o from './order.module.css'
import { SectionOrder } from './SectionOrder'
import styles from './window.module.css'

/**
 * «ویترین»: the homepage laid out as it is, top to bottom, in miniature; every pane is
 * edited where it sits: the headline on the harbour, the four plates on the counter, the
 * wall's words, the stories on the shelf, the survey invitation by the door.
 */
export function ShopWindow({ shelf }: { shelf: Shelf }) {
  const [w, setW] = useState<Window>(shelf.window)
  const [dirty, setDirty] = useState(false)
  const [picking, setPicking] = useState<null | { kind: 'item'; slot: number } | { kind: 'post'; slot: number } | { kind: 'wallLink' }>(null)
  const [busy, start] = useTransition()
  const toast = useToast()
  const set = <K extends keyof Window>(k: K, v: Window[K]) => (setW((x) => ({ ...x, [k]: v })), setDirty(true))
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => dirty && e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const item = (id: number) => shelf.items.find((i) => i.id === id)
  const post = (id: number) => shelf.posts.find((p) => p.id === id)
  const autoItems = shelf.items.filter((i) => i.auto).slice(0, 4)
  const plates = w.featuredItems.length ? w.featuredItems.map(item).filter(Boolean) : autoItems
  const stories = w.featuredPosts.length ? w.featuredPosts.map(post).filter(Boolean) : shelf.posts.slice(0, 3)

  return (
    <div className={styles.room}>
      <p className={styles.lead}>صفحه‌ی اول، همان‌طور که مهمان از بالا به پایین می‌بیند. روی هر چیز بزن و همان‌جا عوضش کن.</p>

      <SectionOrder order={w.sections} onChange={(next) => set('sections', next)} say={toast.say} />

      {/* 1 · the harbour, as guests see it: the words in the sky, the café below, and the
            day's line on the sidewalk chalkboard in front of it */}
      <section className={`${styles.pane} ${styles.hero}`} aria-label="بالای صفحه‌ی اول">
        <div className={styles.heroText}>
          {/* fixed, not edited here: the chip over the headline that tells search engines who and where */}
          <p className={styles.place}>کافه هنری در بوشهر</p>
          <label className={styles.inline}>
            <span className="sr-only">تیتر بزرگ</span>
            <input className={styles.headline} value={w.headline} maxLength={28} onChange={(e) => set('headline', e.target.value)} />
            <span className={styles.count}>{faNum(w.headline.length)}/۲۸</span>
          </label>
          <label className={styles.inline}>
            <span className="sr-only">جمله‌ی زیر تیتر</span>
            <textarea className={styles.lede} value={w.lede} maxLength={220} rows={2} placeholder="یک جمله کوتاه زیر تیتر؛ اسم کافه و شهر بالای تیتر آمده…" onChange={(e) => set('lede', e.target.value)} />
          </label>
          <div className={styles.keys} aria-hidden="true">
            <span className={styles.keySolid}>منوی امروز</span>
            <span className={styles.keyLine}>صدا بگذار، صدا بشنو</span>
          </div>
        </div>
        <div className={styles.heroScene}>
          <img src="/brand/hero/front-wide-1600.webp" alt="" className={styles.heroArt} />
          <label className={styles.chalk}>
            <span className={styles.chalkLabel}>امروز در آبی (اختیاری)</span>
            <textarea className={styles.chalkText} value={w.announcement} maxLength={70} rows={2} placeholder="امروز حرفی برای مهمان‌ها داری؟" onChange={(e) => set('announcement', e.target.value)} />
            <span className={styles.chalkCount}>{faNum(w.announcement.length)}/۷۰</span>
          </label>
        </div>
      </section>

      {/* below the harbour, the panes in the order chosen above */}
      <HomeFlow order={w.sections} className={o.panes}>

      {/* 3 · today's picks: the seasonal cards, then four cards as on the menu */}
      <section data-slot="today" className={styles.pane} aria-label="پیشنهاد امروز">
        <p className={styles.paneKicker}>پیشنهاد امروز</p>
        <input className={styles.paneTitle} value={w.counterTitle} maxLength={60} onChange={(e) => set('counterTitle', e.target.value)} aria-label="تیتر بخش پیشنهاد امروز" />
        {shelf.seasons.length > 0 ? (
          <ul className={styles.seasons} aria-label="آیتم‌های فصلی">
            {shelf.seasons.map((s) => (
              <li key={s.id} className={`${styles.season} ${t.theme}`} data-theme={s.theme} data-phase={s.phase}>
                <SeasonMini theme={s.theme} />
                <span className={styles.seasonBand}>{s.label}</span>
                <span className={styles.seasonBody}>
                  {s.thumb ? <img src={s.thumb} alt="" /> : <span className={styles.empty} />}
                  <span>
                    <strong>{s.title}</strong>
                    <small>{s.phase === 'live' ? `روی صفحه‌ی اول با شمارش معکوس؛ ${faNum(s.days)} روز مانده (تا ${s.day})` : `از ${s.day} خودش می‌آید (${faNum(s.days)} روز دیگر)`}</small>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        <p className={styles.paneHint}>
          آیتم‌های فصلی (مثل «فقط تیرماه») هر کدام روی یک کارت زیر تیتر همین بخش می‌آیند، با شمارش معکوس؛ هر کارت طرح ماه یا فصل خودش را دارد (خودکار از روی تاریخ‌ها). از <Link href="/counter/menu">اتاق منو</Link>، زبانه‌ی «فصلی» گذاشته می‌شوند.
        </p>
        <p className={styles.paneHint}>{w.featuredItems.length ? 'چهار کارتی که خودت چیدی.' : 'خودکار: ویژه‌ها و پیشنهادهای باریستا. بزن تا خودت بچینی.'}</p>
        <ul className={styles.plates}>
          {Array.from({ length: 4 }, (_, n) => {
            const it = plates[n]
            return (
              <li key={n}>
                <button type="button" className={styles.plate} onClick={() => setPicking({ kind: 'item', slot: n })} aria-label={it ? `کارت ${n + 1}: ${it.title}. بزن تا عوض شود` : `کارت ${n + 1}: خالی`}>
                  <span className={styles.plateArt}>{it?.thumb ? <img src={it.thumb} alt="" /> : <span className={styles.empty}>+</span>}</span>
                  <span className={styles.plateName}>{it?.title ?? 'خالی'}</span>
                </button>
              </li>
            )
          })}
        </ul>
        {w.featuredItems.length > 0 && (
          <button type="button" className={styles.reset} onClick={() => set('featuredItems', [])}>
            برگرداندن به خودکار
          </button>
        )}
      </section>

      {/* 4 · the wall */}
      <section data-slot="wall" className={`${styles.pane} ${styles.wall}`} aria-label="روی دیوار">
        <img src="/brand/scenes/wall-720.webp" alt="" className={styles.wallArt} />
        <div className={styles.wallText}>
          <input className={styles.paneTitle} value={w.wallTitle} maxLength={60} onChange={(e) => set('wallTitle', e.target.value)} aria-label="عنوان دیوار" />
          <textarea className={kit.textarea} value={w.wallText} maxLength={600} rows={3} placeholder="چند جمله درباره‌ی آنچه این روزها روی دیوار است" onChange={(e) => set('wallText', e.target.value)} aria-label="متن دیوار" />
          <input className={kit.input} value={w.wallArtist} maxLength={80} placeholder="نام هنرمند (اختیاری)" onChange={(e) => set('wallArtist', e.target.value)} aria-label="نام هنرمند" />
          <button type="button" className={styles.linkPick} onClick={() => setPicking({ kind: 'wallLink' })}>
            {w.wallLink ? `پیوند به: ${post(w.wallLink)?.title ?? 'نوشته'}` : 'پیوند به یک نوشته‌ی مجله (اختیاری)'}
          </button>
        </div>
      </section>

      {/* 5 · stories on the shelf */}
      <section data-slot="journal" className={styles.pane} aria-label="از مجله">
        <h3 className={styles.paneTitleStatic}>از مجله</h3>
        <p className={styles.paneHint}>{w.featuredPosts.length ? 'نوشته‌هایی که خودت انتخاب کردی.' : 'خودکار: تازه‌ترین نوشته‌ها.'}</p>
        <ul className={styles.stories}>
          {Array.from({ length: 3 }, (_, n) => {
            const p = stories[n]
            return (
              <li key={n}>
                <button type="button" className={styles.story} onClick={() => setPicking({ kind: 'post', slot: n })}>
                  {p?.thumb ? <img src={p.thumb} alt="" /> : <span className={styles.storyEmpty}>+</span>}
                  <span>{p?.title ?? 'خالی'}</span>
                </button>
              </li>
            )
          })}
        </ul>
        {w.featuredPosts.length > 0 && (
          <button type="button" className={styles.reset} onClick={() => set('featuredPosts', [])}>
            برگرداندن به خودکار
          </button>
        )}
      </section>

      {/* 6 · «نظرت را بگو»: the chosen survey's first question on a napkin */}
      <section data-slot="visit" className={styles.pane} aria-label="نظرت را بگو">
        <h3 className={styles.paneTitleStatic}>به آبی بگو</h3>
        <p className={styles.paneHint}>
          سه کاشی برای گفتن به خود کافه: این نظرسنجی با کارت‌پستال (پرسش اولش همان‌جا با یک ضربه جواب داده می‌شود، اگر حال، تک‌گزینه یا امتیاز باشد)، پیام صوتی با تلفن قرمزی که با لمس برداشته می‌شود، و دایرکت اینستاگرام. زیرشان نوار سرمه‌ای «در گوگل مپ برای آبی بنویس» برای گفتن به بقیه (اگر پیوند گوگل مپ کافه در اتاق <Link href="/counter/settings">سر در</Link> باشد به همان صفحه، وگرنه به جست‌وجوی اسم کافه). هر راهی که نباشد، کاشی‌اش هم نیست.
        </p>
        <div className={styles.choices}>
          <button type="button" className={styles.choice} aria-pressed={w.survey === null} onClick={() => set('survey', null)}>
            خودکار (آخرین نظرسنجی باز)
          </button>
          {shelf.surveys.map((s) => (
            <button key={s.id} type="button" className={styles.choice} aria-pressed={w.survey === s.id} onClick={() => set('survey', s.id)}>
              {s.title}
            </button>
          ))}
          {!shelf.surveys.length && <span className={styles.paneHint}>نظرسنجی بازی نیست؛ دعوت به گذاشتن صدا نشان داده می‌شود.</span>}
        </div>
      </section>

      {/* the gramophone and the red phone are filled in their own rooms; here they only take their place */}
      <section data-slot="music" className={o.elsewhere} data-k="music" aria-label="گرامافون">
        <h3 className={o.elsewhereTitle}>گرامافون آبی</h3>
        <p>
          صفحه‌های گرامافون در اتاق <Link href="/counter/music">گرامافون</Link> گذاشته می‌شوند.
        </p>
      </section>
      <section data-slot="phone" className={o.elsewhere} data-k="phone" aria-label="گوشه تلفن">
        <h3 className={o.elsewhereTitle}>گوشه تلفن</h3>
        <p>
          تلفن قرمز گوشه کافه با صدای مهمان‌ها زنگ می‌زند (صداهایی که در اتاق <Link href="/counter/voices">صداها</Link> برای همه گذاشته شده‌اند)؛ کارت کنارش مهمان را به گذاشتن صدای خودش و شنیدن بقیه صداها دعوت می‌کند.
        </p>
      </section>
      </HomeFlow>

      <div className={styles.saveBar} data-dirty={dirty || undefined}>
        <span>{dirty ? 'ویترین عوض شده؛ هنوز روی سایت نرفته.' : 'ویترین همان است که روی سایت است.'}</span>
        <a className={styles.view} href="/" target="_blank" rel="noreferrer">
          دیدن صفحه‌ی اول
        </a>
        <button
          type="button"
          className={kit.btnCream}
          disabled={!dirty || busy}
          onClick={() =>
            start(async () => {
              const r = await saveWindowAction(w)
              if (!r.ok) return toast.fail(r.error)
              setDirty(false)
              toast.say('ویترین چیده شد؛ صفحه‌ی اول همین حالا عوض شد.')
            })
          }
        >
          {busy ? 'در حال چیدن…' : 'بچین'}
        </button>
      </div>

      <Picker
        open={Boolean(picking)}
        title={picking?.kind === 'item' ? 'کدام نوشیدنی روی این بشقاب؟' : picking?.kind === 'wallLink' ? 'پیوند به کدام نوشته؟' : 'کدام نوشته؟'}
        options={picking?.kind === 'item' ? shelf.items : shelf.posts}
        allowNone={picking?.kind !== 'item' || w.featuredItems.length > 0}
        onClose={() => setPicking(null)}
        onPick={(id) => {
          if (!picking) return
          if (picking.kind === 'wallLink') set('wallLink', id)
          else if (picking.kind === 'item') {
            const base = w.featuredItems.length ? [...w.featuredItems] : autoItems.map((i) => i.id)
            if (id === null) base.splice(picking.slot, 1)
            else base[picking.slot] = id
            set('featuredItems', [...new Set(base.filter((x) => x !== undefined))].slice(0, 4))
          } else {
            const base = w.featuredPosts.length ? [...w.featuredPosts] : shelf.posts.slice(0, 3).map((p) => p.id)
            if (id === null) base.splice(picking.slot, 1)
            else base[picking.slot] = id
            set('featuredPosts', [...new Set(base.filter((x) => x !== undefined))].slice(0, 3))
          }
          setPicking(null)
        }}
      />
      {toast.view}
    </div>
  )
}

function Picker({ open, title, options, allowNone, onClose, onPick }: { open: boolean; title: string; options: Pick[]; allowNone: boolean; onClose: () => void; onPick: (id: number | null) => void }) {
  const [q, setQ] = useState('')
  const needle = normalizeFa(q)
  const list = options.filter((o) => !needle || normalizeFa(o.title).includes(needle))
  return (
    <Sheet open={open} onClose={() => (setQ(''), onClose())} title={title} tone="night">
      <input className={kit.input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو" aria-label="جستجو" />
      <ul className={styles.pickList}>
        {allowNone && (
          <li>
            <button type="button" className={styles.pick} onClick={() => (setQ(''), onPick(null))}>
              <span className={styles.pickNone}>×</span>
              خالی بماند
            </button>
          </li>
        )}
        {list.map((o) => (
          <li key={o.id}>
            <button type="button" className={styles.pick} onClick={() => (setQ(''), onPick(o.id))}>
              {o.thumb ? <img src={o.thumb} alt="" loading="lazy" /> : <span className={styles.pickNone} />}
              {o.title}
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}
