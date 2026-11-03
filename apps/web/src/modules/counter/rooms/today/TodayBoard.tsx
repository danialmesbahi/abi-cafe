'use client'

/* eslint-disable @next/next/no-img-element */
import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from 'react'
import { haystack, matchScore, type Haystack } from '@/lib/soundsLike'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import type { Board, BoardItem } from './data'
import { setAnnouncementAction, setOptionOutAction, setOutAction, setSpecialAction } from './actions'
import styles from './today.module.css'

/** One thing that can run out today: a drink or dish, or one option of a shelf («شیر بادام»). */
type Entry =
  | { kind: 'item'; key: string; id: number; title: string; thumb: string | null; group: number; hay: Haystack; season?: string; item: BoardItem }
  | { kind: 'opt'; key: string; shelf: number; id: string; title: string; group: number; hay: Haystack }
type Group = { key: number; title: string; ink: string; entries: Entry[] }
type Out = { today: boolean; lasting: boolean }

const IDEAS = ['امشب موسیقی زنده داریم', 'کیک امروز: ', 'امروز تا ۹ شب بازیم', 'شیر گیاهی هم داریم', 'قهوه‌ی دمی تازه رسید']
const OPEN_KEY = 'abi.today.open'
const VIEW_KEY = 'abi.today.view'
/** the two sides of the list: the dishes and drinks, or the shelves of choices («لاین قهوه», «شیر») */
type View = 'menu' | 'shelves'

const wideQuery = () => window.matchMedia('(min-width: 1024px)')
function useWide() {
  return useSyncExternalStore(
    (on) => {
      const m = wideQuery()
      m.addEventListener('change', on)
      return () => m.removeEventListener('change', on)
    },
    () => wideQuery().matches,
    () => false,
  )
}

/**
 * «امروز»: what is different today, first. A tray of what ran out (one tap brings it back),
 * one field that asks «چی تموم شد؟» (it stays under the top bar while you scroll), and the whole
 * menu folded by category under it.
 * The day's announcement and the specials sit beside it. Everything answers at once; the server follows.
 */
export function TodayBoard({ board }: { board: Board }) {
  const groups = useMemo<Group[]>(
    () => [
      ...board.categories.map((c) => ({
        key: c.id,
        title: c.title,
        ink: c.ink,
        entries: c.items.map((i): Entry => ({ kind: 'item', key: `i${i.id}`, id: i.id, title: i.title, thumb: i.thumb, group: c.id, hay: haystack(i.title, i.latin), item: i, ...(i.season ? { season: i.season } : {}) })),
      })),
      ...board.shelves.map((s) => ({
        key: -s.id,
        title: s.name,
        ink: 'tile',
        entries: s.options.map((o): Entry => ({ kind: 'opt', key: `o${s.id}:${o.id}`, shelf: s.id, id: o.id, title: o.label, group: -s.id, hay: haystack(o.label, s.name) })),
      })),
    ],
    [board],
  )
  const entries = useMemo(() => groups.flatMap((g) => g.entries), [groups])
  const groupOf = useMemo(() => new Map(groups.map((g) => [g.key, g])), [groups])
  const items = useMemo(() => board.categories.flatMap((c) => c.items), [board])
  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items])
  // how many drinks lean on each shelf, so «شیر بادام» says how much of the menu it touches
  const uses = useMemo(() => {
    const m = new Map<number, number>()
    for (const i of items) for (const s of i.shelves) m.set(s, (m.get(s) ?? 0) + 1)
    return m
  }, [items])

  const [out, setOut] = useState<Record<string, Out>>(() => {
    const o: Record<string, Out> = {}
    for (const c of board.categories) for (const i of c.items) o[`i${i.id}`] = { today: i.outToday, lasting: i.outLasting }
    for (const s of board.shelves) for (const p of s.options) o[`o${s.id}:${p.id}`] = { today: p.outToday, lasting: false }
    return o
  })
  const [specials, setSpecials] = useState<Record<number, { on: boolean; note: string }>>(() => Object.fromEntries(items.map((i) => [i.id, { on: i.special, note: i.note }])))
  const [announcement, setAnnouncement] = useState(board.announcement)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<number[]>([])
  const [view, setView] = useState<View>('menu')
  const [pinOpen, setPinOpen] = useState(false)
  const [noteFor, setNoteFor] = useState<BoardItem | null>(null)
  const [writing, setWriting] = useState(false)
  const [, start] = useTransition()
  const toast = useToast()
  const wide = useWide()
  const field = useRef<HTMLInputElement>(null)
  const menu = useRef<HTMLElement>(null)

  // the categories you keep open on the phone stay open next time, and so does the side you work on
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(OPEN_KEY) ?? '[]')
      if (Array.isArray(saved)) setOpen(saved.filter((n) => typeof n === 'number'))
      if (localStorage.getItem(VIEW_KEY) === 'shelves') setView('shelves')
    } catch {}
  }, [])
  const fold = (key: number) =>
    setOpen((s) => {
      const next = s.includes(key) ? s.filter((k) => k !== key) : [...s, key]
      try {
        localStorage.setItem(OPEN_KEY, JSON.stringify(next))
      } catch {}
      return next
    })

  // «/» finds, from anywhere on the page (keyboards at the counter)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key !== '/' || t.closest('input, textarea, [contenteditable], dialog')) return
      e.preventDefault()
      field.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isOut = (key: string) => Boolean(out[key]?.today || out[key]?.lasting)
  const outList = entries.filter((e) => isOut(e.key))
  const pinned = items.filter((i) => specials[i.id]!.on)

  function toggle(e: Entry) {
    const was = out[e.key]!
    const goingOut = !(was.today || was.lasting)
    const set = (v: Out) => setOut((s) => ({ ...s, [e.key]: v }))
    const send = (o: boolean) => (e.kind === 'item' ? setOutAction(e.id, o) : setOptionOutAction(e.shelf, e.id, o))
    set(goingOut ? { today: true, lasting: false } : { today: false, lasting: false })
    if (navigator.vibrate) navigator.vibrate(goingOut ? [12, 40, 12] : 10)
    start(async () => {
      const r = await send(goingOut)
      if (!r.ok) {
        set(was)
        toast.fail(r.error)
        return
      }
      toast.say(goingOut ? `«${e.title}» امروز تموم شد.` : `«${e.title}» دوباره هست.`, () => {
        set(was)
        start(async () => {
          const back = await send(!goingOut)
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  function setSpecial(item: BoardItem, on: boolean, note?: string) {
    const was = specials[item.id]!
    const set = (v: { on: boolean; note: string }) => setSpecials((s) => ({ ...s, [item.id]: v }))
    set({ on, note: note ?? was.note })
    start(async () => {
      const r = await setSpecialAction(item.id, on, note)
      if (!r.ok) {
        set(was)
        toast.fail(r.error)
        return
      }
      if (note !== undefined && on === was.on) toast.say('یادداشت ویژه نوشته شد.')
      else
        toast.say(on ? `«${item.title}» ویژه‌ی امروز شد.` : `«${item.title}» از ویژه‌ها برداشته شد.`, () => {
          set(was)
          start(async () => void (await setSpecialAction(item.id, was.on)))
        })
    })
  }

  function announce(text: string) {
    const was = announcement
    setAnnouncement(text)
    setWriting(false)
    start(async () => {
      const r = await setAnnouncementAction(text)
      if (!r.ok) {
        setAnnouncement(was)
        toast.fail(r.error)
        return
      }
      toast.say(text ? 'اعلان روی منو و صفحه‌ی اول نشست.' : 'اعلان پاک شد.', () => {
        setAnnouncement(was)
        start(async () => void (await setAnnouncementAction(was)))
      })
    })
  }

  // Persian, English or Finglish: the words themselves first, then what only sounds the same
  const needle = q.trim()
  const found = needle
    ? entries
        .map((e) => ({ e, score: matchScore(e.hay, needle) }))
        .filter((m) => m.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((m) => m.e)
    : []

  // the first letter typed brings the answers into view, even from deep down the menu
  const searching = Boolean(needle)
  // where the list may start: phones, under the field, counting the top bar that comes back as the page moves up
  const under = () => {
    const finder = field.current?.closest<HTMLElement>(`.${styles.finder}`)
    return wide ? 0 : (finder?.getBoundingClientRect().bottom ?? 0) + (document.querySelector('header[data-away]') ? 60 : 0)
  }
  useEffect(() => {
    const m = menu.current
    if (!searching || !m) return
    const top = under()
    if (m.getBoundingClientRect().top < top) window.scrollBy({ top: m.getBoundingClientRect().top - top - 8 })
  }, [searching, wide]) // eslint-disable-line react-hooks/exhaustive-deps

  // «آیتم‌های منو» or «گزینه‌ها»: only the list under the switch changes; the page stays where it is
  function pickView(v: View) {
    setView(v)
    try {
      localStorage.setItem(VIEW_KEY, v)
    } catch {}
  }
  const side = (v: View) => entries.filter((e) => (v === 'menu' ? e.kind === 'item' : e.kind === 'opt'))
  const sides: { v: View; label: string; all: number; offs: number }[] = (['menu', 'shelves'] as const).map((v) => {
    const list = side(v)
    return { v, label: v === 'menu' ? 'آیتم‌های منو' : 'گزینه‌ها', all: list.length, offs: list.filter((e) => isOut(e.key)).length }
  })
  const shown = board.shelves.length ? groups.filter((g) => (view === 'menu' ? g.key > 0 : g.key < 0)) : groups

  // the options of its shelves that ran out today: «امروز بدون شیر بادام» on the latte's row
  const missing = (i: BoardItem) =>
    board.shelves.flatMap((s) => (i.shelves.includes(s.id) ? s.options.filter((o) => out[`o${s.id}:${o.id}`]?.today).map((o) => o.label) : []))

  /* a row: the drawing in its frame, what staff are asked about (price, versions, the menu's tags),
     and one wide key that says the state in a word. Running out stamps «تموم» on the drawing. */
  const row = (e: Entry, withGroup = false) => {
    const off = isOut(e.key)
    const lasting = off && out[e.key]!.lasting
    const g = groupOf.get(e.group)!
    const i = e.kind === 'item' ? e.item : null
    const special = i && specials[i.id]?.on
    const lacks = i && !off ? missing(i) : []
    const used = e.kind === 'opt' ? (uses.get(e.shelf) ?? 0) : 0
    return (
      <li key={e.key}>
        <button type="button" className={styles.row} data-kind={e.kind} aria-pressed={off} onClick={() => toggle(e)} aria-label={`${e.title}: ${off ? 'تموم شده، بزن تا دوباره باشد' : 'هست، بزن تا تموم شود'}`}>
          {/* a shelf option has no drawing: its shelf is the head above it */}
          {e.kind === 'item' && (
            <span className={styles.frame}>
              <Mark e={e} ink={g.ink} alt={g.title} />
              {off && (
                <span className={styles.stamp} aria-hidden="true">
                  <span>تموم</span>
                </span>
              )}
            </span>
          )}
          <span className={styles.rowText}>
            <span className={styles.rowName}>
              {special && <Star />}
              <span className={styles.rowTitle}>{e.title}</span>
            </span>
            <span className={styles.facts}>
              {withGroup && <span>{g.title}</span>}
              {i?.price && <span className={styles.price}>{toman(i.price)}</span>}
              {i && i.variants.length > 0 && <span>{i.variants.join(' • ')}</span>}
              {e.kind === 'opt' && used > 0 && <span>در {faNum(used)} نوشیدنی</span>}
              {off ? (
                <span className={styles.back}>{lasting ? 'تا وقتی برگردانی' : 'فردا صبح خودش برمی‌گردد'}</span>
              ) : (
                <>
                  {i?.pick && <span className={styles.tag} data-tone="gold">پیشنهاد باریستا</span>}
                  {i?.fresh && <span className={styles.tag}>تازه</span>}
                  {i?.season && <span className={styles.tag}>{i.season}</span>}
                </>
              )}
            </span>
            {lacks.length > 0 && <span className={styles.lacks}>امروز بدون {lacks.join('، ')}</span>}
          </span>
          <span className={styles.key} aria-hidden="true">
            {off ? (
              'تموم شد'
            ) : (
              <>
                <i />
                هست
              </>
            )}
          </span>
        </button>
      </li>
    )
  }

  return (
    <div className={styles.room}>
      {/* the counter's side of the page. Phones: its parts sit in the page's own order (see the CSS);
          wide screens: one column that stays put while only the menu beside it scrolls */}
      <div className={styles.side}>
      {/* the day at a glance: what is on, what ran out, what is pinned (the date sits in the head) */}
      <p className={styles.tally} aria-live="polite">
        <span>
          <b>{faNum(entries.length - outList.length)}</b> هست
        </span>
        <span data-out={outList.length > 0 || undefined}>
          <b>{faNum(outList.length)}</b> تموم شد
        </span>
        <span>
          <b>{faNum(pinned.length)}</b> ویژه
        </span>
      </p>

      {/* the tray: everything that ran out today, one tap brings it back */}
      <section className={styles.tray} data-empty={!outList.length || undefined} aria-labelledby="tray-title">
        <div className={styles.panelHead}>
          <h2 id="tray-title" className={styles.panelTitle}>
            امروز نداریم
          </h2>
          {outList.length > 0 && <span className={styles.trayCount}>{faNum(outList.length)}</span>}
        </div>
        {outList.length ? (
          <>
            <ul className={styles.trayList}>
              {outList.map((e) => (
                <li key={e.key}>
                  <button type="button" className={styles.chip} onClick={() => toggle(e)} aria-label={`برگرداندن «${e.title}»`}>
                    <Mark e={e} ink={groupOf.get(e.group)!.ink} alt={groupOf.get(e.group)!.title} small />
                    <span className={styles.chipText}>
                      {e.kind === 'opt' && <small>{groupOf.get(e.group)!.title}</small>}
                      {e.title}
                    </span>
                    <svg className={styles.chipBack} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 14 4 9l5-5" />
                      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
            <p className={styles.trayHint}>بزن تا دوباره روی منو باشد. فردا صبح همه خودشان برمی‌گردند.</p>
          </>
        ) : (
          <p className={styles.trayNone}>همه‌چیز هست. چیزی تموم شد؟ پیدایش کن و بزن.</p>
        )}
      </section>

      {/* the day's line for the guests: a paper note on the night wall, so nobody misses that it exists */}
      {board.canAnnounce && (
        <button type="button" className={styles.announce} data-empty={!announcement || undefined} onClick={() => setWriting(true)}>
          <span className={styles.announceHead}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Z" />
              <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
            </svg>
            <span className={styles.announceTitle}>اعلان امروز</span>
            <span className={styles.announceKey}>{announcement ? 'عوض کن' : 'بنویس'}</span>
          </span>
          <span className={styles.announceText}>{announcement || 'امروز حرفی برای مهمان‌ها داری؟ یک خط بنویس.'}</span>
          <small className={styles.announceHint}>بالای منو و روی تخته‌ی جلوی کافه در صفحه‌ی اول</small>
        </button>
      )}

        <div className={styles.finder}>
          <div className={styles.search}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              ref={field}
              type="search"
              aria-label="جستجو در منو"
              enterKeyHint="done"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQ('')
                if (e.key === 'Enter' && found.length === 1) {
                  e.preventDefault()
                  toggle(found[0]!)
                  e.currentTarget.select()
                }
              }}
              placeholder="چی تموم شد؟ لته، latte، chai…"
            />
            {q && (
              <button type="button" className={styles.clear} onClick={() => (setQ(''), field.current?.focus())} aria-label="پاک کردن جستجو">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className={styles.specials}>
          <div className={styles.panelHead}>
            <h2 className={styles.panelTitle}>ویژه‌ها</h2>
            <small className={styles.panelNote}>{faNum(pinned.length)} از ۴</small>
          </div>
          {pinned.length > 0 && (
            <ul className={styles.specialList}>
              {pinned.map((i) => (
                <li key={i.id} className={styles.special}>
                  {i.thumb ? <img src={i.thumb} alt="" className={styles.specialArt} /> : <span className={styles.specialArt} />}
                  <button type="button" className={styles.specialText} onClick={() => setNoteFor(i)} aria-label={`یادداشت «${i.title}»`}>
                    <strong>{i.title}</strong>
                    <span data-empty={!specials[i.id]!.note || undefined}>{specials[i.id]!.note || 'یک جمله برایش بنویس'}</span>
                  </button>
                  <button type="button" className={styles.unpin} onClick={() => setSpecial(i, false)} aria-label={`برداشتن «${i.title}» از ویژه‌ها`}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {pinned.length < 4 && (
            <button type="button" className={styles.addSpecial} onClick={() => setPinOpen(true)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {pinned.length ? 'یک ویژه‌ی دیگر' : 'ویژه‌ی امروز را انتخاب کن'}
            </button>
          )}
        </div>
      </div>

      {/* the menu: what the field found, or every category folded */}
      <section ref={menu} className={styles.menu} aria-label="منوی امروز">
        {needle ? (
          found.length ? (
            <ul className={styles.rows}>{found.map((e) => row(e, true))}</ul>
          ) : (
            <p className={styles.nothing}>«{q.trim()}» روی منوی امروز نیست.</p>
          )
        ) : (
          <>
          {/* two sides of one list: the menu's dishes and drinks, or the shelves of choices */}
          {board.shelves.length > 0 && (
            <div className={styles.sides} data-view={view} role="tablist" aria-label="کدام فهرست">
              {sides.map((s) => (
                <button key={s.v} type="button" role="tab" id={`side-${s.v}`} aria-controls="today-list" aria-selected={view === s.v} className={styles.sideKey} onClick={() => pickView(s.v)}>
                  {s.label}
                  <span className={styles.sideCount} data-out={s.offs > 0 || undefined}>
                    {s.offs > 0 ? `${faNum(s.offs)} تموم` : faNum(s.all)}
                  </span>
                </button>
              ))}
            </div>
          )}
          {view === 'shelves' && board.shelves.length > 0 && <p className={styles.shelfLabel}>هر گزینه با هم از همه‌ی نوشیدنی‌هایی که آن را دارند کم می‌شود.</p>}
          <div className={styles.groups} id="today-list" role={board.shelves.length ? 'tabpanel' : undefined} aria-labelledby={board.shelves.length ? `side-${view}` : undefined}>
            {shown.map((g) => {
              const isOpen = wide || open.includes(g.key)
              const offs = g.entries.filter((e) => isOut(e.key)).length
              const head = (
                <>
                  <span className={styles.groupInk} aria-hidden="true" />
                  <span className={styles.groupName}>{g.title}</span>
                  {offs > 0 ? <b className={styles.groupOut}>{faNum(offs)} تموم</b> : <span className={styles.groupCount}>{faNum(g.entries.length)}</span>}
                  {!wide && (
                    <svg className={styles.chev} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                </>
              )
              return (
                <Fragment key={g.key}>
                <section className={styles.group} data-ink={g.ink} data-open={isOpen || undefined} aria-label={g.title}>
                  {wide ? (
                    <h3 className={styles.groupHead}>{head}</h3>
                  ) : (
                    <h3 className={styles.groupH}>
                      <button type="button" className={styles.groupHead} aria-expanded={isOpen} onClick={() => fold(g.key)}>
                        {head}
                      </button>
                    </h3>
                  )}
                  {isOpen && <ul className={styles.rows}>{g.entries.map((e) => row(e))}</ul>}
                </section>
                </Fragment>
              )
            })}
          </div>
          </>
        )}
      </section>

      <PinSheet
        open={pinOpen}
        pinned={pinned}
        choices={entries.flatMap((e) => (e.kind === 'item' && !specials[e.id]!.on ? [{ item: byId.get(e.id)!, hay: e.hay, group: groupOf.get(e.group)!.title, out: isOut(e.key) }] : []))}
        onClose={() => setPinOpen(false)}
        onPick={(i, note) => {
          setPinOpen(false)
          setSpecial(i, true, note)
        }}
      />
      <NoteSheet item={noteFor} note={noteFor ? specials[noteFor.id]!.note : ''} onClose={() => setNoteFor(null)} onSave={(i, note) => (setNoteFor(null), setSpecial(i, true, note))} />
      <AnnounceSheet open={writing} text={announcement} onClose={() => setWriting(false)} onSave={announce} />
      {toast.view}
    </div>
  )
}

/** The small square at the start of a row: the drawing, or the first letter on the category's ink. */
function Mark({ e, ink, alt, small }: { e: Entry; ink: string; alt: string; small?: boolean }) {
  const cls = `${styles.mark} ${small ? styles.markSmall : ''}`
  if (e.kind === 'item' && e.thumb) return <img src={e.thumb} alt="" loading="lazy" className={cls} />
  return (
    <span className={cls} data-ink={ink} aria-hidden="true">
      {e.kind === 'opt' ? initial(alt) : initial(e.title) || initial(alt)}
    </span>
  )
}

/** The first letter of a name, past any digits («۱۰۰ عربیکا» is «ع»; «۵۰/۵۰» has none). */
const initial = (s: string) => s.match(/\p{L}/u)?.[0] ?? ''

/** The price the way it is said at the counter: «۱۲۰ هزار», or the whole number when it is not round. */
const toman = (n: number) => (n % 1000 === 0 ? `${faNum(n / 1000)} هزار` : `${faMoney(n)} تومان`)

function Star() {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" width="14" height="14" aria-label="ویژه" role="img">
      <path fill="currentColor" d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
    </svg>
  )
}

/**
 * «ویژه‌ی امروز»: the four places on the guests' menu, then the menu itself as rows. Tap a row
 * and it opens right there for its one line; one more tap and it is a special. No second page.
 */
function PinSheet({
  open,
  choices,
  pinned,
  onClose,
  onPick,
}: {
  open: boolean
  choices: { item: BoardItem; hay: Haystack; group: string; out: boolean }[]
  pinned: BoardItem[]
  onClose: () => void
  onPick: (i: BoardItem, note: string) => void
}) {
  const [q, setQ] = useState('')
  const [chosen, setChosen] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const reset = () => (setChosen(null), setNote(''), setQ(''))
  const close = () => (reset(), onClose())
  const pick = (i: BoardItem) => (onPick(i, note.trim()), reset())
  const needle = q.trim()
  const list = needle
    ? choices
        .map((c) => ({ c, score: matchScore(c.hay, needle) }))
        .filter((m) => m.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((m) => m.c)
    : choices
  // the menu as the side panel shows it: one night panel per category; a search is one panel of answers
  const panels: { group: string; rows: typeof list }[] = []
  if (needle) panels.push({ group: '', rows: list })
  else
    for (const c of list) {
      const last = panels[panels.length - 1]
      if (last && last.group === c.group) last.rows.push(c)
      else panels.push({ group: c.group, rows: [c] })
    }
  return (
    <Sheet
      open={open}
      onClose={close}
      title="ویژه‌ی امروز"
      tone="night"
      bar={
        <label className={styles.search}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">جستجو در منو</span>
          <input type="search" value={q} onChange={(e) => (setQ(e.target.value), setChosen(null))} placeholder="کدام؟ لته، cake، chai…" />
          {q && (
            <button type="button" className={styles.clear} onClick={() => (setQ(''), setChosen(null))} aria-label="پاک کردن جستجو">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </label>
      }
    >
      <div className={styles.slots} aria-label={`${faNum(pinned.length)} از ۴ جای ویژه پر است`}>
        <span className={styles.slotRow}>
          {[0, 1, 2, 3].map((n) => {
            const p = pinned[n]
            return p ? (
              p.thumb ? <img key={n} src={p.thumb} alt="" className={styles.slot} /> : <span key={n} className={styles.slot} data-full />
            ) : (
              <span key={n} className={styles.slot} />
            )
          })}
        </span>
        <span className={styles.slotsText}>
          {pinned.length ? `${faNum(4 - pinned.length)} جای خالی؛ بالای منو و در صفحه‌ی اول دیده می‌شوند` : 'تا چهار ویژه بالای منو و در صفحه‌ی اول دیده می‌شوند'}
        </span>
      </div>

      {panels.length ? (
        <div className={styles.pickPanels}>
          {panels.map(({ group, rows }) => (
            <section key={group || 'found'} className={styles.pickPanel} aria-label={group || 'نتیجه‌ها'}>
              {group && <h3 className={styles.pickGroup}>{group}</h3>}
              <ul className={styles.pickList}>
                {rows.map(({ item, group: g, out }) => {
                  const isOpen = chosen === item.id
                  return (
                    <li key={item.id} className={styles.pickItem} data-open={isOpen || undefined}>
                      <button type="button" className={styles.pick} aria-expanded={isOpen} onClick={() => (setChosen(isOpen ? null : item.id), setNote(''))}>
                        {item.thumb ? <img src={item.thumb} alt="" loading="lazy" className={styles.mark} /> : <span className={styles.mark}>{item.title.trim().charAt(0)}</span>}
                        <span className={styles.rowText}>
                          <span className={styles.rowName}>{item.title}</span>
                          {(needle || out) && <small className={styles.rowSub}>{[needle && g, out && 'امروز تموم شده'].filter(Boolean).join(' • ')}</small>}
                        </span>
                        <span className={styles.pickPlus} aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </span>
                      </button>
                      {isOpen && (
                        <form
                          className={styles.pickNote}
                          onSubmit={(e) => {
                            e.preventDefault()
                            pick(item)
                          }}
                        >
                          <label className={styles.noteField}>
                            <span>یک جمله زیر نامش برای مهمان‌ها (اختیاری)</span>
                            <input value={note} maxLength={90} onChange={(e) => setNote(e.target.value)} placeholder="مثلاً: با دانه‌ی تازه‌ی اتیوپی" autoFocus enterKeyHint="done" />
                            <small>{faNum(note.length)} / ۹۰</small>
                          </label>
                          <button type="submit" className={kit.btnCream}>
                            ویژه‌اش کن
                          </button>
                        </form>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className={styles.nothing}>«{needle}» روی منو نیست.</p>
      )}
    </Sheet>
  )
}

function NoteSheet({ item, note, onClose, onSave }: { item: BoardItem | null; note: string; onClose: () => void; onSave: (i: BoardItem, note: string) => void }) {
  const [text, setText] = useState(note)
  const [last, setLast] = useState<number | null>(null)
  if (item && item.id !== last) {
    setLast(item.id)
    setText(note)
  }
  return (
    <Sheet open={Boolean(item)} onClose={onClose} title={item ? `«${item.title}»` : ''} tone="night">
      {item && (
        <form
          className={styles.pickNote}
          onSubmit={(e) => {
            e.preventDefault()
            onSave(item, text.trim())
          }}
        >
          <label className={styles.noteField}>
            <span>یک جمله زیر نامش، روی منو و صفحه‌ی اول</span>
            <input value={text} maxLength={90} onChange={(e) => setText(e.target.value)} autoFocus enterKeyHint="done" />
            <small>{faNum(text.length)} / ۹۰</small>
          </label>
          <button type="submit" className={kit.btnCream}>
            بنویس
          </button>
        </form>
      )}
    </Sheet>
  )
}

function AnnounceSheet({ open, text, onClose, onSave }: { open: boolean; text: string; onClose: () => void; onSave: (t: string) => void }) {
  const [value, setValue] = useState(text)
  const [was, setWas] = useState(open)
  if (open !== was) {
    setWas(open)
    if (open) setValue(text)
  }
  return (
    <Sheet open={open} onClose={onClose} title="اعلان امروز" tone="night">
      <label className={styles.noteField}>
        <span>یک خط کوتاه بالای منو و روی تخته‌ی جلوی کافه در صفحه‌ی اول؛ تا وقتی پاکش کنی می‌ماند</span>
        <textarea value={value} maxLength={70} rows={2} onChange={(e) => setValue(e.target.value)} placeholder="مثلاً: امشب ساعت ۸ موسیقی زنده داریم" autoFocus />
        <small>{faNum(value.length)} / ۷۰</small>
      </label>
      <div className={styles.ideas} role="group" aria-label="پیشنهادها">
        {IDEAS.map((idea) => (
          <button key={idea} type="button" className={styles.idea} onClick={() => setValue(idea)}>
            {idea}
          </button>
        ))}
      </div>
      <div className={styles.sheetKeys}>
        {text && (
          <button type="button" className={styles.wipe} onClick={() => onSave('')}>
            پاک کردن
          </button>
        )}
        <button type="button" className={kit.btnCream} onClick={() => onSave(value.trim())} disabled={!value.trim() || value.trim() === text}>
          بنویس
        </button>
      </div>
    </Sheet>
  )
}
