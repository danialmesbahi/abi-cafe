'use client'

/* eslint-disable @next/next/no-img-element */
import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from 'react'
import { normalizeFa } from '@/lib/persian'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import type { Board, BoardItem } from './data'
import { setAnnouncementAction, setOptionOutAction, setOutAction, setSpecialAction } from './actions'
import styles from './today.module.css'

/** One thing that can run out today: a drink or dish, or one option of a shelf («شیر بادام»). */
type Entry =
  | { kind: 'item'; key: string; id: number; title: string; thumb: string | null; group: number; season?: string }
  | { kind: 'opt'; key: string; shelf: number; id: string; title: string; group: number }
type Group = { key: number; title: string; ink: string; entries: Entry[] }
type Out = { today: boolean; lasting: boolean }

const IDEAS = ['امشب موسیقی زنده داریم', 'کیک امروز: ', 'امروز تا ۹ شب بازیم', 'شیر گیاهی هم داریم', 'قهوه‌ی دمی تازه رسید']
const OPEN_KEY = 'abi.today.open'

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
 * one field that asks «چی تموم شد؟», and the whole menu folded by category under it.
 * The day's announcement and the specials sit beside it. Everything answers at once; the server follows.
 */
export function TodayBoard({ board, dayLine }: { board: Board; dayLine: string }) {
  const groups = useMemo<Group[]>(
    () => [
      ...board.categories.map((c) => ({
        key: c.id,
        title: c.title,
        ink: c.ink,
        entries: c.items.map((i): Entry => ({ kind: 'item', key: `i${i.id}`, id: i.id, title: i.title, thumb: i.thumb, group: c.id, ...(i.season ? { season: i.season } : {}) })),
      })),
      ...board.shelves.map((s) => ({
        key: -s.id,
        title: s.name,
        ink: 'tile',
        entries: s.options.map((o): Entry => ({ kind: 'opt', key: `o${s.id}:${o.id}`, shelf: s.id, id: o.id, title: o.label, group: -s.id })),
      })),
    ],
    [board],
  )
  const entries = useMemo(() => groups.flatMap((g) => g.entries), [groups])
  const groupOf = useMemo(() => new Map(groups.map((g) => [g.key, g])), [groups])
  const items = useMemo(() => board.categories.flatMap((c) => c.items), [board])
  const firstShelf = board.shelves[0] ? -board.shelves[0].id : 0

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
  const [pinOpen, setPinOpen] = useState(false)
  const [noteFor, setNoteFor] = useState<BoardItem | null>(null)
  const [writing, setWriting] = useState(false)
  const [, start] = useTransition()
  const toast = useToast()
  const wide = useWide()
  const field = useRef<HTMLInputElement>(null)

  // the categories you keep open on the phone stay open next time
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(OPEN_KEY) ?? '[]')
      if (Array.isArray(saved)) setOpen(saved.filter((n) => typeof n === 'number'))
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

  const needle = normalizeFa(q.trim())
  const found = needle ? entries.filter((e) => normalizeFa(e.title).includes(needle) || (e.kind === 'opt' && normalizeFa(groupOf.get(e.group)!.title).includes(needle))) : []

  const row = (e: Entry, withGroup = false) => {
    const off = isOut(e.key)
    const g = groupOf.get(e.group)!
    const special = e.kind === 'item' && specials[e.id]?.on
    return (
      <li key={e.key}>
        <button type="button" className={styles.row} aria-pressed={off} onClick={() => toggle(e)} aria-label={`${e.title}: ${off ? 'تموم شده، بزن تا دوباره باشد' : 'هست، بزن تا تموم شود'}`}>
          <Mark e={e} ink={g.ink} />
          <span className={styles.rowText}>
            <span className={styles.rowName}>
              {special && <Star />}
              {e.title}
            </span>
            {(withGroup || (e.kind === 'item' && e.season) || (off && out[e.key]!.lasting)) && (
              <small className={styles.rowSub}>{[withGroup && g.title, e.kind === 'item' && e.season, off && out[e.key]!.lasting && 'تا وقتی برگردانی'].filter(Boolean).join(' • ')}</small>
            )}
          </span>
          <span className={styles.state} aria-hidden="true">
            {off && <span className={styles.stateText}>تموم شد</span>}
            <span className={styles.lever} />
          </span>
        </button>
      </li>
    )
  }

  return (
    <div className={styles.room}>
      {/* the day in one line: what is on, what ran out, what is pinned */}
      <header className={styles.day}>
        <p className={styles.date}>{dayLine}</p>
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
      </header>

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
                    <Mark e={e} ink={groupOf.get(e.group)!.ink} small />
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
          <p className={styles.trayNone}>همه‌چیز هست. چیزی که تموم شد، پایین پیدایش کن و بزن.</p>
        )}
      </section>

      {/* the menu: one field, then every category folded */}
      <section className={styles.menu} aria-label="منوی امروز">
        <div className={styles.finder}>
          <label className={styles.search}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <span className="sr-only">جستجو در منو</span>
            <input
              ref={field}
              type="search"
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
              placeholder="چی تموم شد؟ لته، کیک، شیر بادام…"
            />
          </label>
          {q && (
            <button type="button" className={styles.clear} onClick={() => (setQ(''), field.current?.focus())} aria-label="پاک کردن جستجو">
              ×
            </button>
          )}
        </div>

        {needle ? (
          found.length ? (
            <ul className={styles.rows}>{found.map((e) => row(e, true))}</ul>
          ) : (
            <p className={styles.nothing}>«{q.trim()}» روی منوی امروز نیست.</p>
          )
        ) : (
          <div className={styles.groups}>
            {groups.map((g) => {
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
                {g.key < 0 && g.key === firstShelf && <p className={styles.shelfLabel}>گزینه‌ها: از همه‌ی نوشیدنی‌ها با هم کم می‌شوند</p>}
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
        )}
      </section>

      {/* what the guests read today: the announcement and the specials */}
      <section className={styles.extras} aria-label="برای مهمان‌ها">
        {board.canAnnounce && (
          <button type="button" className={styles.announce} data-empty={!announcement || undefined} onClick={() => setWriting(true)}>
            <span className={styles.panelTitle}>اعلان امروز</span>
            <span className={styles.announceText}>{announcement || 'امروز حرفی برای مهمان‌ها داری؟ بزن و بنویس.'}</span>
            <small className={styles.announceHint}>بالای منو و روی تخته‌ی جلوی کافه در صفحه‌ی اول</small>
          </button>
        )}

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
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
          {pinned.length < 4 && (
            <button type="button" className={styles.addSpecial} onClick={() => setPinOpen(true)}>
              <span aria-hidden="true">+</span>
              {pinned.length ? 'یک ویژه‌ی دیگر' : 'ویژه‌ی امروز را انتخاب کن'}
            </button>
          )}
        </div>
      </section>

      <PinSheet
        open={pinOpen}
        items={items.filter((i) => !specials[i.id]!.on)}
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
function Mark({ e, ink, small }: { e: Entry; ink: string; small?: boolean }) {
  const cls = `${styles.mark} ${small ? styles.markSmall : ''}`
  if (e.kind === 'item' && e.thumb) return <img src={e.thumb} alt="" loading="lazy" className={cls} />
  return (
    <span className={cls} data-ink={ink} aria-hidden="true">
      {e.title.trim().charAt(0)}
    </span>
  )
}

function Star() {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" width="14" height="14" aria-label="ویژه" role="img">
      <path fill="currentColor" d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
    </svg>
  )
}

function PinSheet({ open, items, onClose, onPick }: { open: boolean; items: BoardItem[]; onClose: () => void; onPick: (i: BoardItem, note: string) => void }) {
  const [q, setQ] = useState('')
  const [chosen, setChosen] = useState<BoardItem | null>(null)
  const [note, setNote] = useState('')
  const needle = normalizeFa(q)
  const list = items.filter((i) => !needle || normalizeFa(i.title).includes(needle))
  const close = () => (setChosen(null), setNote(''), setQ(''), onClose())
  return (
    <Sheet open={open} onClose={close} title={chosen ? `«${chosen.title}» ویژه‌ی امروز` : 'کدام ویژه‌ی امروز است؟'}>
      {chosen ? (
        <>
          <label className={kit.field}>
            <span className={kit.label}>یک جمله برای مهمان‌ها (اختیاری)</span>
            <input className={kit.input} value={note} maxLength={90} onChange={(e) => setNote(e.target.value)} placeholder="مثلاً: با دانه‌ی تازه‌ی اتیوپی" autoFocus />
            <span className={kit.counter}>{faNum(note.length)} / ۹۰</span>
          </label>
          <div className={kit.sheetActions}>
            <button type="button" className={kit.btnGhost} onClick={() => setChosen(null)}>
              یکی دیگر
            </button>
            <button type="button" className={kit.btn} onClick={() => (onPick(chosen, note), setChosen(null), setNote(''), setQ(''))}>
              ویژه‌اش کن
            </button>
          </div>
        </>
      ) : (
        <>
          <input className={kit.input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو در منو" aria-label="جستجو در منو" />
          <ul className={styles.pickList}>
            {list.map((i) => (
              <li key={i.id}>
                <button type="button" className={styles.pick} onClick={() => setChosen(i)}>
                  {i.thumb ? <img src={i.thumb} alt="" loading="lazy" /> : <span />}
                  {i.title}
                </button>
              </li>
            ))}
          </ul>
        </>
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
    <Sheet open={Boolean(item)} onClose={onClose} title={item ? `یادداشت «${item.title}»` : ''}>
      {item && (
        <>
          <label className={kit.field}>
            <span className={kit.label}>زیر نامش روی منو و صفحه‌ی اول نوشته می‌شود</span>
            <input className={kit.input} value={text} maxLength={90} onChange={(e) => setText(e.target.value)} autoFocus />
            <span className={kit.counter}>{faNum(text.length)} / ۹۰</span>
          </label>
          <div className={kit.sheetActions}>
            <button type="button" className={kit.btn} onClick={() => onSave(item, text)}>
              بنویس
            </button>
          </div>
        </>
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
    <Sheet open={open} onClose={onClose} title="اعلان امروز">
      <p className={kit.hint}>یک خط کوتاه که بالای منو و صفحه‌ی اول دیده می‌شود. فردا هم می‌ماند، تا وقتی پاکش کنی.</p>
      <label className={kit.field}>
        <span className="sr-only">متن اعلان</span>
        <textarea className={kit.textarea} value={value} maxLength={70} rows={2} onChange={(e) => setValue(e.target.value)} placeholder="مثلاً: امشب ساعت ۸ موسیقی زنده داریم" autoFocus />
        <span className={kit.counter}>{faNum(value.length)} / ۷۰</span>
      </label>
      <div className={styles.ideas} role="group" aria-label="پیشنهادها">
        {IDEAS.map((idea) => (
          <button key={idea} type="button" className={styles.idea} onClick={() => setValue(idea)}>
            {idea}
          </button>
        ))}
      </div>
      <div className={kit.sheetActions}>
        {text && (
          <button type="button" className={kit.btnDanger} onClick={() => onSave('')}>
            پاک کردن
          </button>
        )}
        <button type="button" className={kit.btn} onClick={() => onSave(value.trim())} disabled={!value.trim() || value.trim() === text}>
          بنویس
        </button>
      </div>
    </Sheet>
  )
}
