'use client'

import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { toFaDigits } from '@/lib/persian'
import { faShort, shiftEnd, toClock, toMin } from './hours'
import { DAY_FA, WEEK, type Day, type Shift } from './week'
import styles from './signboard.module.css'

type Week = Record<Day, Shift[]>
const STEP = 15
const GAP = 30
const END = 1440

/**
 * The week as bars along the day: each open shift is a bar from its opening to its closing hour.
 * Drag either end (or move it with the arrow keys; it snaps to quarters), tap a bar to write the
 * hours exactly, tap the empty part of a day to add a shift there, and the pill at the end opens
 * or closes the day. Time runs the way the page reads, from right to left.
 */
export function WeekBars({ week, onChange, editing, setEditing }: { week: Week; onChange: (w: Week) => void; editing: Day | null; setEditing: (d: Day | null) => void }) {
  // a closed day remembers its hours, so reopening it brings them back
  const kept = useRef<Partial<Week>>({})
  const earliest = Math.min(...WEEK.flatMap((d) => week[d].map((s) => toMin(s.opens))), 360)
  const start = Math.floor(earliest / 180) * 180
  const span = END - start
  const at = (min: number) => `${((Math.min(min, END) - start) / span) * 100}%`
  const ticks = Array.from({ length: span / 180 + 1 }, (_, i) => start + i * 180)

  const setDay = (d: Day, shifts: Shift[]) => onChange({ ...week, [d]: shifts })

  function toggleDay(d: Day) {
    if (week[d].length) {
      kept.current[d] = week[d]
      if (editing === d) setEditing(null)
      return setDay(d, [])
    }
    const near = [1, 6, 2, 5, 3, 4].map((k) => WEEK[(WEEK.indexOf(d) + k) % 7]!).find((x) => week[x].length)
    setDay(d, kept.current[d] ?? (near ? week[near].map((s) => ({ ...s })) : [{ opens: '09:00', closes: '23:00' }]))
  }

  /** the minute under the pointer on a day's track */
  function minuteAt(track: HTMLElement, x: number) {
    const r = track.getBoundingClientRect()
    const rtl = getComputedStyle(track).direction === 'rtl'
    const frac = Math.max(0, Math.min(1, (rtl ? r.right - x : x - r.left) / r.width))
    return start + frac * span
  }

  /** where one end of a shift may go: not past its other end, nor into the day's other shift */
  function bounds(shifts: Shift[], k: number, end: 'opens' | 'closes') {
    const s = shifts[k]!
    if (end === 'opens') return { min: k > 0 ? Math.min(shiftEnd(shifts[k - 1]!), END) : start, max: Math.min(shiftEnd(s), END) - GAP }
    return { min: toMin(s.opens) + GAP, max: k < shifts.length - 1 ? toMin(shifts[k + 1]!.opens) : END }
  }

  function moveEnd(d: Day, k: number, end: 'opens' | 'closes', min: number) {
    const shifts = week[d]
    const { min: lo, max: hi } = bounds(shifts, k, end)
    const v = Math.max(lo, Math.min(hi, Math.round(min / STEP) * STEP))
    if (toClock(v) === shifts[k]![end]) return
    setDay(d, shifts.map((s, j) => (j === k ? { ...s, [end]: toClock(v) } : s)))
  }

  function drag(e: PointerEvent<HTMLSpanElement>, d: Day, k: number, end: 'opens' | 'closes') {
    const track = e.currentTarget.closest<HTMLElement>('[data-track]')!
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.focus()
    e.preventDefault()
    e.stopPropagation()
    const move = (ev: globalThis.PointerEvent) => moveEnd(d, k, end, minuteAt(track, ev.clientX))
    const el = e.currentTarget
    const stop = () => (el.removeEventListener('pointermove', move), el.removeEventListener('pointerup', stop), el.removeEventListener('pointercancel', stop))
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', stop)
    el.addEventListener('pointercancel', stop)
  }

  function keys(e: KeyboardEvent<HTMLSpanElement>, d: Day, k: number, end: 'opens' | 'closes') {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const now = end === 'closes' ? Math.min(shiftEnd(week[d][k]!), END) : toMin(week[d][k]!.opens)
    const { min: lo, max: hi } = bounds(week[d], k, end)
    const by: Record<string, number> = { ArrowUp: STEP, ArrowDown: -STEP, ArrowLeft: rtl ? STEP : -STEP, ArrowRight: rtl ? -STEP : STEP, PageUp: 60, PageDown: -60 }
    const v = e.key === 'Home' ? lo : e.key === 'End' ? hi : by[e.key] !== undefined ? now + by[e.key]! : null
    if (v === null) return
    e.preventDefault()
    moveEnd(d, k, end, v)
  }

  /** a tap on the empty part of a day: a four-hour shift from that hour, if it fits */
  function addAt(d: Day, track: HTMLElement, x: number) {
    const shifts = week[d]
    if (shifts.length >= 2) return
    const from = Math.min(Math.floor(minuteAt(track, x) / 60) * 60, END - 60)
    const to = Math.min(from + 240, ...shifts.map((s) => toMin(s.opens)).filter((o) => o > from), END)
    if (to - from < 60 || shifts.some((s) => from < shiftEnd(s) && to > toMin(s.opens))) return
    setDay(d, [...shifts, { opens: toClock(from), closes: toClock(to) }].sort((a, b) => toMin(a.opens) - toMin(b.opens)))
  }

  return (
    <div className={styles.week}>
      <div className={styles.scale} aria-hidden="true">
        <span />
        <div className={styles.ticks}>
          {ticks.map((t) => (
            <span key={t} style={{ insetInlineStart: at(t) }}>
              {toFaDigits(String(t / 60))}
            </span>
          ))}
        </div>
        <span />
      </div>
      <ul className={styles.days}>
        {WEEK.map((d) => {
          const shifts = week[d]
          const open = shifts.length > 0
          return (
            <li key={d} className={styles.day} data-closed={!open || undefined} data-editing={editing === d || undefined}>
              <div className={styles.dayRow}>
                <span className={styles.dayName}>{DAY_FA[d]}</span>
                {/* the empty part of the track adds a shift; its keyboard way is «+ نوبت دوم» in the day's editor */}
                <div className={styles.track} data-track="" onClick={(e) => e.target === e.currentTarget && addAt(d, e.currentTarget, e.clientX)}>
                  {shifts.map((s, k) => (
                    <div key={k} className={styles.seg} style={{ insetInlineStart: at(toMin(s.opens)), inlineSize: `calc(${at(shiftEnd(s))} - ${at(toMin(s.opens))})` }}>
                      {(['opens', 'text', 'closes'] as const).map((end) => {
                        if (end === 'text')
                          return (
                            <button key={end} type="button" className={styles.segText} aria-expanded={editing === d} onClick={() => setEditing(editing === d ? null : d)} aria-label={`${DAY_FA[d]} ${toFaDigits(s.opens)} تا ${toFaDigits(s.closes)}: نوشتن دقیق ساعت`}>
                              {faShort(s.opens)} تا {faShort(s.closes)}
                            </button>
                          )
                        const { min: lo, max: hi } = bounds(shifts, k, end)
                        const now = end === 'closes' ? Math.min(shiftEnd(s), END) : toMin(s.opens)
                        return (
                          <span
                            key={end}
                            role="slider"
                            tabIndex={0}
                            className={styles.handle}
                            data-end={end}
                            aria-label={`${DAY_FA[d]}، ${end === 'opens' ? 'باز می‌شود' : 'بسته می‌شود'}${shifts.length > 1 ? ` (نوبت ${k ? 'دوم' : 'اول'})` : ''}`}
                            aria-valuemin={lo}
                            aria-valuemax={hi}
                            aria-valuenow={now}
                            aria-valuetext={toFaDigits(toClock(now))}
                            onPointerDown={(e) => drag(e, d, k, end)}
                            onKeyDown={(e) => keys(e, d, k, end)}
                          />
                        )
                      })}
                    </div>
                  ))}
                  {!open && <span className={styles.closedTag}>تعطیل</span>}
                </div>
                <button type="button" className={styles.pill} aria-pressed={open} onClick={() => toggleDay(d)} aria-label={`${DAY_FA[d]}: ${open ? 'باز (بزن تا تعطیل شود)' : 'تعطیل (بزن تا باز شود)'}`}>
                  {open ? 'باز' : 'تعطیل'}
                </button>
              </div>
              {editing === d && open && <DayEditor day={d} shifts={shifts} onChange={(x) => setDay(d, x)} onAll={() => onChange(Object.fromEntries(WEEK.map((x) => [x, x === d || week[x].length ? shifts.map((s) => ({ ...s })) : week[x]])) as Week)} onClose={() => setEditing(null)} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** a day's hours written exactly, its second shift, and «the same for every open day» */
function DayEditor({ day, shifts, onChange, onAll, onClose }: { day: Day; shifts: Shift[]; onChange: (s: Shift[]) => void; onAll: () => void; onClose: () => void }) {
  const last = shifts[shifts.length - 1]!
  const room = shifts.length < 2 && shiftEnd(last) <= END - 120
  return (
    <div className={styles.dayEdit} role="group" aria-label={`ساعت ${DAY_FA[day]}`}>
      {shifts.map((s, k) => (
        <div key={k} className={styles.exact}>
          {shifts.length > 1 && <span className={styles.exactName}>{k ? 'نوبت دوم' : 'نوبت اول'}</span>}
          <label>
            <span>از</span>
            <input type="time" step={900} value={s.opens} onChange={(e) => e.target.value && onChange(shifts.map((x, j) => (j === k ? { ...x, opens: e.target.value } : x)))} />
          </label>
          <label>
            <span>تا</span>
            <input type="time" step={900} value={s.closes} onChange={(e) => e.target.value && onChange(shifts.map((x, j) => (j === k ? { ...x, closes: e.target.value } : x)))} />
          </label>
          {shifts.length > 1 && (
            <button type="button" className={styles.tileSm} onClick={() => onChange(shifts.filter((_, j) => j !== k))} aria-label={`برداشتن ${k ? 'نوبت دوم' : 'نوبت اول'}`}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>
      ))}
      <div className={styles.exactKeys}>
        {room && (
          <button type="button" className={styles.tileSm} data-dashed="" onClick={() => onChange([...shifts, { opens: toClock(shiftEnd(last) + 60), closes: toClock(Math.min(shiftEnd(last) + 300, END)) }])}>
            + نوبت دوم
          </button>
        )}
        <button type="button" className={styles.tileSm} onClick={onAll}>
          همین ساعت برای همه روزهای باز
        </button>
        <button type="button" className={styles.tileSm} data-quiet="" onClick={onClose}>
          بستن
        </button>
      </div>
    </div>
  )
}
