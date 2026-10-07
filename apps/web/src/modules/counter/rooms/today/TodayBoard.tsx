'use client'

/* eslint-disable @next/next/no-img-element */
import { useMemo, useState, useTransition } from 'react'
import { normalizeFa } from '@/lib/persian'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import type { Board, BoardItem } from './data'
import { setAnnouncementAction, setOutAction, setSpecialAction } from './actions'
import styles from './today.module.css'
import { ShelfTiles } from './ShelfTiles'

type Live = Pick<BoardItem, 'outToday' | 'outLasting' | 'special' | 'note'>

const IDEAS = ['امشب موسیقی زنده داریم', 'کیک امروز: ', 'امروز تا ۹ شب بازیم', 'شیر گیاهی هم داریم', 'قهوه‌ی دمی تازه رسید']

/**
 * «تخته‌ی امروز»: the café's chalkboard. One tap writes «تموم شد» across a drink in chalk,
 * another tap rubs it out. Specials are paper notes pinned with brass pins; the day's
 * announcement is the line written at the top. Everything answers at once; the server follows.
 */
export function TodayBoard({ board, dayLine }: { board: Board; dayLine: string }) {
  const all = useMemo(() => board.categories.flatMap((c) => c.items), [board])
  const [live, setLive] = useState<Record<number, Live>>(() => Object.fromEntries(all.map((i) => [i.id, { outToday: i.outToday, outLasting: i.outLasting, special: i.special, note: i.note }])))
  const [announcement, setAnnouncement] = useState(board.announcement)
  const [cat, setCat] = useState<number | 'all' | 'out'>('all')
  const [q, setQ] = useState('')
  const [pinOpen, setPinOpen] = useState(false)
  const [noteFor, setNoteFor] = useState<BoardItem | null>(null)
  const [writing, setWriting] = useState(false)
  const [, start] = useTransition()
  const toast = useToast()

  const isOut = (id: number) => live[id]!.outToday || live[id]!.outLasting
  const outCount = all.filter((i) => isOut(i.id)).length
  const specials = all.filter((i) => live[i.id]!.special)

  const patch = (id: number, p: Partial<Live>) => setLive((s) => ({ ...s, [id]: { ...s[id]!, ...p } }))

  function toggleOut(item: BoardItem) {
    const was = live[item.id]!
    const out = !(was.outToday || was.outLasting)
    patch(item.id, out ? { outToday: true } : { outToday: false, outLasting: false })
    if (navigator.vibrate) navigator.vibrate(out ? [12, 40, 12] : 10)
    start(async () => {
      const r = await setOutAction(item.id, out)
      if (!r.ok) {
        patch(item.id, was)
        toast.fail(r.error)
        return
      }
      toast.say(out ? `«${item.title}» امروز تموم شد.` : `«${item.title}» دوباره هست.`, () => {
        patch(item.id, was)
        start(async () => {
          const back = await setOutAction(item.id, !out)
          if (!back.ok) toast.fail(back.error)
        })
      })
    })
  }

  function setSpecial(item: BoardItem, special: boolean, note?: string) {
    const was = live[item.id]!
    patch(item.id, { special, ...(note !== undefined ? { note } : {}) })
    start(async () => {
      const r = await setSpecialAction(item.id, special, note)
      if (!r.ok) {
        patch(item.id, was)
        toast.fail(r.error)
        return
      }
      if (note !== undefined && special === was.special) toast.say('یادداشت ویژه نوشته شد.')
      else
        toast.say(special ? `«${item.title}» به ویژه‌ها سنجاق شد.` : `«${item.title}» از ویژه‌ها برداشته شد.`, () => {
          patch(item.id, was)
          start(async () => void (await setSpecialAction(item.id, was.special)))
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

  const needle = normalizeFa(q)
  const shown = board.categories
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => (cat === 'all' || cat === c.id || (cat === 'out' && isOut(i.id))) && (!needle || normalizeFa(i.title).includes(needle))),
    }))
    .filter((c) => c.items.length)

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="chalk-edge">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" />
        </filter>
      </svg>

      <div className={styles.frame}>
        <section className={styles.board} aria-label="تخته‌ی امروز">
          <header className={styles.boardTop}>
            <p className={styles.date}>{dayLine}</p>
            <div className={styles.tally} aria-live="polite">
              <span>
                <b>{faNum(all.length - outCount)}</b> هست
              </span>
              <span data-out={outCount > 0 || undefined}>
                <b>{faNum(outCount)}</b> تموم شد
              </span>
              <span>
                <b>{faNum(specials.length)}</b> ویژه
              </span>
            </div>
          </header>

          {/* the line written at the top of the board */}
          {board.canAnnounce && (
            <button type="button" className={styles.announce} data-empty={!announcement || undefined} onClick={() => setWriting(true)}>
              <span className={styles.announceLabel}>اعلان امروز</span>
              <span className={styles.announceText}>{announcement || 'امروز حرفی برای مهمان‌ها داری؟ اینجا بنویس.'}</span>
              <span className={styles.announceHint}>{announcement ? 'روی تخته‌ی جلوی کافه در صفحه‌ی اول و بالای منو؛ برای تغییر بزن' : 'روی تخته‌ی جلوی کافه در صفحه‌ی اول و بالای منو'}</span>
            </button>
          )}

          {/* pinned notes */}
          <div className={styles.pinsHead}>
            <h2 className={styles.chalkTitle}>ویژه‌ها</h2>
            <small>تا چهار یادداشت روی تخته</small>
          </div>
          <ul className={styles.pins}>
            {specials.map((i, n) => (
              <li key={i.id} className={styles.note} style={{ '--tilt': `${[-2.4, 1.8, -1.2, 2.6][n % 4]}deg` } as React.CSSProperties}>
                <span className={styles.pin} aria-hidden="true" />
                {i.thumb ? <img src={i.thumb} alt="" className={styles.noteArt} /> : <span className={styles.noteArt} />}
                <strong className={styles.noteTitle}>{i.title}</strong>
                <button type="button" className={styles.noteLine} onClick={() => setNoteFor(i)}>
                  {live[i.id]!.note || 'یک جمله برایش بنویس…'}
                </button>
                <button type="button" className={styles.unpin} onClick={() => setSpecial(i, false)} aria-label={`برداشتن «${i.title}» از ویژه‌ها`}>
                  ×
                </button>
              </li>
            ))}
            {specials.length < 4 && (
              <li>
                <button type="button" className={styles.addPin} onClick={() => setPinOpen(true)}>
                  <span aria-hidden="true">+</span>
                  سنجاق کردن یک ویژه
                </button>
              </li>
            )}
          </ul>

          {/* what's on today */}
          <div className={styles.pinsHead}>
            <h2 className={styles.chalkTitle}>چی امروز هست؟</h2>
            <small>بزن تا «تموم شد» روی‌اش نوشته شود؛ فردا خودش پاک می‌شود</small>
          </div>
          <div className={styles.tools}>
            <label className={styles.search}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <span className="sr-only">جستجو</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="پیدا کن: لته، کیک…" />
            </label>
            <div className={kit.chips} role="group" aria-label="دسته‌ها">
              <button type="button" className={kit.chip} aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
                همه
              </button>
              {outCount > 0 && (
                <button type="button" className={kit.chip} aria-pressed={cat === 'out'} onClick={() => setCat('out')}>
                  تموم‌شده‌ها ({faNum(outCount)})
                </button>
              )}
              {board.categories.map((c) => (
                <button key={c.id} type="button" className={kit.chip} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          {shown.length ? (
            shown.map((c) => (
              <section key={c.id} className={styles.group} aria-label={c.title}>
                <h3 className={styles.groupTitle} data-ink={c.ink}>
                  {c.title}
                </h3>
                <ul className={styles.tiles}>
                  {c.items.map((i) => {
                    const out = isOut(i.id)
                    return (
                      <li key={i.id}>
                        <button type="button" className={styles.tile} aria-pressed={out} onClick={() => toggleOut(i)} aria-label={`${i.title}: ${out ? 'تموم شده، بزن تا دوباره باشد' : 'هست، بزن تا تموم شود'}`}>
                          <span className={styles.plate}>{i.thumb ? <img src={i.thumb} alt="" loading="lazy" /> : <span className={styles.plateEmpty} />}</span>
                          <span className={styles.tileName}>{i.title}</span>
                          {i.season && <span className={styles.tileSeason}>{i.season}</span>}
                          <span className={styles.tileState}>{out ? (live[i.id]!.outLasting && !live[i.id]!.outToday ? 'فعلاً تمام' : 'تموم شد') : live[i.id]!.special ? 'ویژه' : 'هست'}</span>
                          <svg className={styles.strike} viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true">
                            <path d="M6 30 C 30 22, 70 30, 114 10" />
                            <path d="M10 12 C 40 20, 80 14, 112 32" />
                          </svg>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))
          ) : (
            <p className={styles.nothing}>{cat === 'out' ? 'همه‌چیز هست. تخته تمیز است.' : 'چیزی با این نام روی تخته نیست.'}</p>
          )}
          {cat === 'all' && !q && <ShelfTiles shelves={board.shelves} />}

          {/* the chalk ledge */}
          <div className={styles.ledge} aria-hidden="true">
            <span className={styles.chalkStick} />
            <span className={styles.eraser} />
          </div>
        </section>
      </div>

      <PinSheet
        open={pinOpen}
        items={all.filter((i) => !live[i.id]!.special)}
        onClose={() => setPinOpen(false)}
        onPick={(i, note) => {
          setPinOpen(false)
          setSpecial(i, true, note)
        }}
      />
      <NoteSheet item={noteFor} note={noteFor ? live[noteFor.id]!.note : ''} onClose={() => setNoteFor(null)} onSave={(i, note) => (setNoteFor(null), setSpecial(i, true, note))} />
      <AnnounceSheet open={writing} text={announcement} onClose={() => setWriting(false)} onSave={announce} />
      {toast.view}
    </>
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
    <Sheet open={open} onClose={close} title={chosen ? `«${chosen.title}» روی تخته` : 'کدام را سنجاق کنیم؟'}>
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
              سنجاقش کن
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
            <input className={kit.input} value={text} maxLength={70} onChange={(e) => setText(e.target.value)} autoFocus />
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
      <p className={kit.hint}>یک خط کوتاه که امروز بالای منو و صفحه‌ی اول دیده می‌شود. فردا هم می‌ماند، تا وقتی پاکش کنی.</p>
      <label className={kit.field}>
        <span className="sr-only">متن اعلان</span>
        <textarea className={kit.textarea} value={value} maxLength={120} rows={2} onChange={(e) => setValue(e.target.value)} placeholder="مثلاً: امشب ساعت ۸ موسیقی زنده داریم" autoFocus />
        <span className={kit.counter}>{faNum(value.length)} / ۱۲۰</span>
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
          روی تخته بنویس
        </button>
      </div>
    </Sheet>
  )
}
