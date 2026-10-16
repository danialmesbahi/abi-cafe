'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition } from 'react'
import { Emblem } from '@/ui/Emblem'
import { INKS, type Emblem as EmblemKey } from '@/modules/menu/constants'
import { seasonAutoLabel, seasonPhase } from '@/modules/menu/season'
import { JALALI_MONTHS, jalaliDayMonth, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { faNum } from '../kit'
import type { Desk, DeskCategory, DeskItem } from './data'
import { saveMenuSignAction } from './actions'
import { setAnnouncementAction } from '../today/actions'
import R from './room.module.css'

/**
 * The sections of the menu room beside the items: the meals and their categories, the flavour
 * map, the seasonal calendar, the marks and the signboard. Each shows the guest menu's own
 * thing, laid out for running it; an item opens in the room's item page.
 */

const INK_HEX: Record<string, string> = Object.fromEntries(INKS.map((i) => [i.value, i.hex]))
const ink = (c?: DeskCategory) => ({ '--ink': INK_HEX[c?.ink ?? 'clay'] ?? INK_HEX.clay }) as React.CSSProperties

const MEALS_COLS = [
  { k: 'always', label: 'کافه', line: 'همه روز روی منوست' },
  { k: 'breakfast', label: 'صبحانه', line: '' },
  { k: 'lunch', label: 'ناهار', line: '' },
  { k: 'dinner', label: 'شام', line: '' },
] as const

function Thumb({ i, c }: { i: DeskItem; c?: DeskCategory }) {
  return (
    <span className={R.thumb} data-pic={i.image ? '' : undefined} style={ink(c)}>
      {i.image ? <img src={i.image.thumb} alt="" loading="lazy" /> : <Emblem name={(c?.emblem ?? 'cup') as EmblemKey} size={22} />}
    </span>
  )
}

/* ------------------------------------------------------------------ the meals and their categories */

export function MealsView({
  cats,
  items,
  onMove,
  onShown,
  onEdit,
  onNew,
  onHours,
}: {
  cats: DeskCategory[]
  items: DeskItem[]
  onMove: (id: number, dir: -1 | 1) => void
  onShown: (c: DeskCategory, visible: boolean) => void
  onEdit: (c: DeskCategory) => void
  onNew: (meal: string) => void
  onHours: (meal: string, from: string, to: string) => void
}) {
  const [arranging, setArranging] = useState<string | null>(null)
  return (
    <>
      <header className={R.head}>
        <h2 className={R.headTitle}>دسته‌ها و وعده‌ها</h2>
        <span className={R.headMeta}>هر وعده با ساعتش و دسته‌هایش، به همان ترتیبی که مهمان می‌بیند</span>
      </header>
      <div className={R.mealGrid}>
        {MEALS_COLS.map((m) => {
          const list = cats.filter((c) => (c.meal || 'always') === m.k)
          const ordering = arranging === m.k
          return (
            <section key={m.k} className={R.mealCol} aria-labelledby={`meal-${m.k}`}>
              <header className={R.mealHead}>
                <h3 id={`meal-${m.k}`}>{m.label}</h3>
                {m.k === 'always' ? <small>{m.line}</small> : list.length ? <Hours key={`${list[0]!.servedFrom}-${list[0]!.servedTo}`} from={list[0]!.servedFrom} to={list[0]!.servedTo} label={m.label} onSave={(a, b) => onHours(m.k, a, b)} /> : <small>سرو نمی‌شود</small>}
                {list.length > 1 && (
                  <button type="button" className={R.lineKey} aria-pressed={ordering} onClick={() => setArranging(ordering ? null : m.k)}>
                    {ordering ? 'تمام' : 'چیدن'}
                  </button>
                )}
              </header>
              {list.map((c, n) => (
                <div key={c.id} className={R.catLine} data-off={!c.visible || undefined} style={ink(c)}>
                  {/* the row opens the category; the switch and the arrows do one thing each */}
                  <button type="button" className={R.catLineMain} onClick={() => onEdit(c)} aria-label={`ویرایش دسته «${c.title}»`}>
                    <span className={R.catMark} aria-hidden="true">
                      <Emblem name={c.emblem as EmblemKey} size={18} />
                    </span>
                    <span className={R.catLineName}>
                      <b>{c.title}</b>
                      <small>{[`${faNum(items.filter((i) => i.category === c.id).length)} آیتم`, !c.visible && 'پنهان از مهمان‌ها', c.notes.length > 0 && `${faNum(c.notes.length)} یادداشت`].filter(Boolean).join(' • ')}</small>
                    </span>
                  </button>
                  {ordering ? (
                    <span className={R.move}>
                      <button type="button" onClick={() => onMove(c.id, -1)} disabled={n === 0} aria-label={`«${c.title}» یکی بالاتر`}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m6 14 6-6 6 6" />
                        </svg>
                      </button>
                      <button type="button" onClick={() => onMove(c.id, 1)} disabled={n === list.length - 1} aria-label={`«${c.title}» یکی پایین‌تر`}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m6 10 6 6 6-6" />
                        </svg>
                      </button>
                    </span>
                  ) : (
                    <button type="button" role="switch" aria-checked={c.visible} className={R.lever} onClick={() => onShown(c, !c.visible)} aria-label={`دسته «${c.title}» روی منوی مهمان‌ها`}>
                      <span aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
              <button type="button" className={R.addLine} onClick={() => onNew(m.k)}>
                + دسته تازه در {m.label}
              </button>
            </section>
          )
        })}
      </div>
    </>
  )
}


/** a time of day as two Persian pickers (hour, then minute): the browser's own clock speaks English */
function TimePick({ value, label, onChange }: { value: string; label: string; onChange: (v: string) => void }) {
  const [h = '', m = '00'] = value.split(':')
  const mins = ['00', '15', '30', '45'].includes(m) ? ['00', '15', '30', '45'] : ['00', m, '15', '30', '45'].sort()
  return (
    <span className={R.timePick} role="group" aria-label={label}>
      <select value={h} onChange={(e) => onChange(`${e.target.value}:${m}`)} aria-label={`ساعت ${label}`}>
        {!h && <option value="">--</option>}
        {Array.from({ length: 24 }, (_, n) => String(n).padStart(2, '0')).map((x) => (
          <option key={x} value={x}>
            {toFaDigits(String(Number(x)))}
          </option>
        ))}
      </select>
      <span aria-hidden="true">:</span>
      <select value={m} onChange={(e) => onChange(`${h || '00'}:${e.target.value}`)} aria-label={`دقیقه ${label}`}>
        {mins.map((x) => (
          <option key={x} value={x}>
            {toFaDigits(x)}
          </option>
        ))}
      </select>
    </span>
  )
}

/** a meal's hours, written in place: one set for every category of the meal */
function Hours({ from, to, label, onSave }: { from: string; to: string; label: string; onSave: (from: string, to: string) => void }) {
  const [a, setA] = useState(from)
  const [b, setB] = useState(to)
  const changed = a !== from || b !== to
  return (
    <form
      className={R.hours}
      onSubmit={(e) => {
        e.preventDefault()
        if (a && b && changed) onSave(a, b)
      }}
    >
      <TimePick value={a} label={`شروع ${label}`} onChange={setA} />
      <span aria-hidden="true">تا</span>
      <TimePick value={b} label={`پایان ${label}`} onChange={setB} />
      {changed && (
        <button type="submit" className={R.hoursSave}>
          ذخیره
        </button>
      )}
    </form>
  )
}

/* ------------------------------------------------------------------ the flavour map */

const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(n)))
/** the guest map's own geometry (FlavorMap): sweetness runs from the start edge, strength upwards */
const toPos = (sweet: number, strength: number) => ({ x: 8 + sweet * 8.4, y: 92 - strength * 8.4 })

export function FlavorView({
  items,
  meal,
  cats,
  onPlace,
  onOpen,
}: {
  items: DeskItem[]
  meal: string
  cats: Map<number, DeskCategory>
  onPlace: (i: DeskItem, taste: { strength: number; sweetness: number } | null) => void
  onOpen: (i: DeskItem) => void
}) {
  const plot = useRef<HTMLDivElement>(null)
  // the item in hand: picked from the map or from the list beside it
  const [pickedId, setPickedId] = useState<number | null>(null)
  const [drag, setDrag] = useState<{ id: number; sweet: number; strength: number; moved: boolean } | null>(null)
  const on = items.filter((i) => i.strength !== null && i.sweetness !== null)
  const off = items.filter((i) => i.strength === null || i.sweetness === null)
  const picked = items.find((i) => i.id === pickedId) ?? null
  const placed = Boolean(picked && picked.strength !== null && picked.sweetness !== null)

  /** a point on the map, from a pointer: sweetness along the start edge (RTL), strength upwards */
  function at(e: { clientX: number; clientY: number }) {
    const r = plot.current!.getBoundingClientRect()
    const fromStart = (r.right - e.clientX) / r.width
    const fy = (e.clientY - r.top) / r.height
    return { sweet: clamp(((fromStart * 100 - 8) / 84) * 10), strength: clamp(((92 - fy * 100) / 84) * 10) }
  }
  // items with the same taste would hide one another: they sit in a small ring around their point
  const ring = new Map<number, { dx: number; dy: number }>()
  const same = new Map<string, DeskItem[]>()
  for (const i of on) same.set(`${i.strength}:${i.sweetness}`, [...(same.get(`${i.strength}:${i.sweetness}`) ?? []), i])
  for (const group of same.values())
    if (group.length > 1) group.forEach((i, k) => ring.set(i.id, { dx: Math.cos((k / group.length) * 2 * Math.PI) * 3, dy: Math.sin((k / group.length) * 2 * Math.PI) * 3 }))
  const nudge = (i: DeskItem, ds: number, dw: number) => onPlace(i, { strength: clamp((i.strength ?? 5) + ds), sweetness: clamp((i.sweetness ?? 5) + dw) })

  return (
    <>
      <header className={R.head}>
        <h2 className={R.headTitle}>نقشه طعم</h2>
        <span className={R.headMeta}>
          {faNum(on.length)} آیتم {meal} روی نقشه{off.length ? `، ${faNum(off.length)} هنوز جایی ندارند` : ''}
        </span>
      </header>
      <div className={R.flavor}>
        {/* the axes stand outside the map, so no name ever sits on a point */}
        <div className={R.plotFrame}>
        <span className={R.axTop} aria-hidden="true">پرقدرت</span>
        <span className={R.axStart} aria-hidden="true">تلخ</span>
        <span className={R.axEnd} aria-hidden="true">شیرین</span>
        <span className={R.axBottom} aria-hidden="true">ملایم</span>
        <div
          ref={plot}
          className={R.plot}
          data-armed={picked ? '' : undefined}
          role="group"
          aria-label="نقشه طعم: بالا پرقدرت، پایین ملایم، راست تلخ، چپ شیرین"
          onPointerDown={(e) => {
            // a tap on the map moves the item in hand there
            if (!picked || e.target !== e.currentTarget) return
            const p = at(e)
            onPlace(picked, { strength: p.strength, sweetness: p.sweet })
          }}
          onPointerMove={(e) => {
            if (!drag) return
            const p = at(e)
            setDrag({ id: drag.id, sweet: p.sweet, strength: p.strength, moved: drag.moved || p.sweet !== drag.sweet || p.strength !== drag.strength })
          }}
          onPointerUp={() => {
            if (!drag) return
            const i = items.find((x) => x.id === drag.id)
            if (i && drag.moved) onPlace(i, { strength: drag.strength, sweetness: drag.sweet })
            setDrag(null)
          }}
        >
          {on.map((i) => {
            const d = drag?.id === i.id ? drag : null
            const pos = toPos(d ? d.sweet : i.sweetness!, d ? d.strength : i.strength!)
            const r = d ? null : ring.get(i.id)
            if (r) (pos.x += r.dx, pos.y += r.dy)
            return (
              <button
                key={i.id}
                type="button"
                className={R.pin}
                aria-pressed={pickedId === i.id}
                data-drag={d ? '' : undefined}
                data-off={i.status === 'hidden' || undefined}
                style={{ insetInlineStart: `${pos.x}%`, top: `${pos.y}%`, ...ink(cats.get(i.category)) }}
                onPointerDown={(e) => {
                  e.currentTarget.parentElement!.setPointerCapture(e.pointerId)
                  setPickedId(i.id)
                  setDrag({ id: i.id, sweet: i.sweetness!, strength: i.strength!, moved: false })
                }}
                onClick={(e) => e.detail === 0 && setPickedId(i.id)}
                onKeyDown={(e) => {
                  const k = e.key
                  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) return
                  e.preventDefault()
                  // RTL: the start edge is the bitter one, so ← adds sweetness
                  nudge(i, k === 'ArrowUp' ? 1 : k === 'ArrowDown' ? -1 : 0, k === 'ArrowLeft' ? 1 : k === 'ArrowRight' ? -1 : 0)
                }}
                aria-label={`${i.title}؛ قدرت ${faNum(i.strength!)}، شیرینی ${faNum(i.sweetness!)} از ۱۰`}
              >
                <span className={R.pinDot} aria-hidden="true" />
                <span className={R.pinName}>
                  {i.title}
                  {d && ` • ${faNum(d.strength)} و ${faNum(d.sweet)}`}
                </span>
              </button>
            )
          })}
        </div>
        </div>

        <section className={R.handSlot} aria-label="آیتم در دست">
          {picked ? (
            <div className={R.inHand}>
              <div className={R.inHandHead}>
                <Thumb i={picked} c={cats.get(picked.category)} />
                <span>
                  <b>{picked.title}</b>
                  <small>{cats.get(picked.category)?.title}</small>
                </span>
                <button type="button" className={R.inHandX} onClick={() => setPickedId(null)} aria-label="کنار گذاشتن">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M7 7l10 10M17 7 7 17" />
                  </svg>
                </button>
              </div>
              {placed ? (
                <>
                  <Stepper label="قدرت" low="ملایم" high="پرقدرت" value={picked.strength!} onStep={(n) => nudge(picked, n, 0)} />
                  <Stepper label="شیرینی" low="تلخ" high="شیرین" value={picked.sweetness!} onStep={(n) => nudge(picked, 0, n)} />
                  <p className={R.inHandHint}>یا نقطه‌اش را بکش، یا جای تازه‌اش را روی نقشه بزن.</p>
                  <div className={R.inHandKeys}>
                    <button type="button" onClick={() => onOpen(picked)}>
                      باز کردن آیتم
                    </button>
                    <button type="button" data-quiet="" onClick={() => onPlace(picked, null)}>
                      برداشتن از نقشه
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className={R.inHandCall}>حالا جایش را روی نقشه بزن.</p>
                  <button type="button" className={R.inHandMid} onClick={() => onPlace(picked, { strength: 5, sweetness: 5 })}>
                    یا وسط نقشه بگذارش
                  </button>
                </>
              )}
            </div>
          ) : (
            <p className={R.inHandNone}>یک نقطه را روی نقشه بزن، یا یکی از آیتم‌های بی‌جا را از فهرست «بیرون از نقشه»، تا اینجا بیاید و جابه‌جایش کنی.</p>
          )}
        </section>

          <div className={R.offMap}>
            <h3>
              بیرون از نقشه <i>{faNum(off.length)}</i>
            </h3>
            {off.length ? (
              <div className={R.offList}>
                {off.map((i) => (
                  <button key={i.id} type="button" aria-pressed={pickedId === i.id} onClick={() => setPickedId(pickedId === i.id ? null : i.id)}>
                    <Thumb i={i} c={cats.get(i.category)} />
                    <span>{i.title}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p>همه آیتم‌های {meal} جایی روی نقشه دارند.</p>
            )}
          </div>
      </div>
    </>
  )
}

/** a number from 0 to 10 with a key on each side */
function Stepper({ label, low, high, value, onStep }: { label: string; low: string; high: string; value: number; onStep: (n: 1 | -1) => void }) {
  return (
    <div className={R.stepper} role="group" aria-label={label}>
      <span className={R.stepLabel}>{label}</span>
      <button type="button" onClick={() => onStep(-1)} disabled={value <= 0} aria-label={`${label} کمتر (${low})`}>
        −
      </button>
      <b aria-live="polite">
        {faNum(value)}
        <small> از ۱۰</small>
      </b>
      <button type="button" onClick={() => onStep(1)} disabled={value >= 10} aria-label={`${label} بیشتر (${high})`}>
        +
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ the seasonal calendar */

export function SeasonsView({ items, cats, today, onOpen }: { items: DeskItem[]; cats: Map<number, DeskCategory>; today: string; onOpen: (i: DeskItem) => void }) {
  const list = items.filter((i) => i.seasonal && i.seasonStart && i.seasonEnd).sort((a, b) => a.seasonStart.localeCompare(b.seasonStart))
  const nowJ = toJalali(today)
  const PHASE = { none: '', soon: 'به‌زودی', live: 'الان روی منو', over: 'تمام شد' } as const
  return (
    <>
      <header className={R.head}>
        <h2 className={R.headTitle}>فصلی‌ها</h2>
        <span className={R.headMeta}>سال {toFaDigits(String(nowJ.jy))}؛ هر آیتم فصلی فقط در ماه‌های خودش روی منو و در صفحه اول می‌آید</span>
      </header>
      {list.length ? (
        <div className={R.year}>
          <div className={R.yearHead} aria-hidden="true">
            <span />
            {JALALI_MONTHS.map((m, n) => (
              <span key={m} data-now={n + 1 === nowJ.jm || undefined}>
                {m}
              </span>
            ))}
          </div>
          <ul className={R.lanes}>
            {list.map((i) => {
              const s = toJalali(i.seasonStart)
              const e = toJalali(i.seasonEnd)
              // this year's months; a season running across Nowruz shows its part in this year
              const from = s.jy < nowJ.jy ? 1 : s.jy > nowJ.jy ? 13 : s.jm
              const to = e.jy > nowJ.jy ? 12 : e.jy < nowJ.jy ? 0 : e.jm
              const phase = seasonPhase(i, today)
              return (
                <li key={i.id} className={R.lane} style={ink(cats.get(i.category))}>
                  <button type="button" className={R.laneName} onClick={() => onOpen(i)}>
                    <b>{i.title}</b>
                    <small>
                      <em data-phase={phase}>{PHASE[phase]}</em> • {toFaDigits(jalaliDayMonth(i.seasonStart))} تا {toFaDigits(jalaliDayMonth(i.seasonEnd))}
                    </small>
                  </button>
                  {from <= to ? (
                    <span className={R.laneBar} style={{ gridColumn: `${from + 1} / ${to + 2}` }} aria-hidden="true">
                      {i.seasonLabel || seasonAutoLabel(i.seasonStart, i.seasonEnd)}
                    </span>
                  ) : (
                    <span className={R.laneNone}>در سال دیگری: {toFaDigits(jalaliDayMonth(i.seasonStart, true))} تا {toFaDigits(jalaliDayMonth(i.seasonEnd, true))}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        <p className={R.lead}>هنوز آیتم فصلی ندارید. هر آیتمی را باز کنید و در بخش «فصلی» ماهش را انتخاب کنید، مثل «فقط تیرماه».</p>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ the marks */

export function BadgesView({
  items,
  cats,
  onFlag,
  onOpen,
}: {
  items: DeskItem[]
  cats: Map<number, DeskCategory>
  onFlag: (i: DeskItem, patch: { isRecommended?: boolean; isNew?: boolean }, said: string) => void
  onOpen: (i: DeskItem) => void
}) {
  const rank = (i: DeskItem) => (i.isSpecial ? 0 : i.isRecommended ? 1 : i.isNew ? 2 : 3)
  const list = [...items].sort((a, b) => rank(a) - rank(b))
  const picks = items.filter((i) => i.isSpecial || i.isRecommended).length
  return (
    <>
      <header className={R.head}>
        <h2 className={R.headTitle}>نشان‌ها و پیشنهادها</h2>
        <span className={R.headMeta}>{faNum(picks)} آیتم در «پیشنهاد این ساعت» منوی مهمان</span>
      </header>
      <p className={R.lead}>
        «پیشنهاد باریستا» و «ویژه امروز» آیتم را به «پیشنهاد این ساعت» بالای منو می‌برند و «تازه» یک برچسب کنار اسمش می‌گذارد. ویژه امروز و یادداشتش در <Link href="/counter/today">امروز</Link> زده می‌شود.
      </p>
      <div className={R.marks}>
        <div className={R.marksHead} aria-hidden="true">
          <span>آیتم</span>
          <span>ویژه امروز</span>
          <span>پیشنهاد باریستا</span>
          <span>تازه</span>
        </div>
        <ul className={R.marksList}>
          {list.map((i) => (
            <li key={i.id} className={R.markRow} data-off={i.status === 'hidden' || undefined}>
              <button type="button" className={R.markName} onClick={() => onOpen(i)}>
                <Thumb i={i} c={cats.get(i.category)} />
                <span>
                  <b>{i.title}</b>
                  <small>{cats.get(i.category)?.title}</small>
                </span>
              </button>
              <span className={R.markCell}>{i.isSpecial ? <em className={R.special}>ویژه</em> : <span aria-hidden="true">—</span>}</span>
              <span className={R.markCell}>
                <button type="button" role="switch" aria-checked={i.isRecommended} className={R.lever} onClick={() => onFlag(i, { isRecommended: !i.isRecommended }, i.isRecommended ? `«${i.title}» دیگر پیشنهاد باریستا نیست.` : `«${i.title}» پیشنهاد باریستا شد.`)} aria-label={`«${i.title}»: پیشنهاد باریستا`}>
                  <span aria-hidden="true" />
                </button>
              </span>
              <span className={R.markCell}>
                <button type="button" role="switch" aria-checked={i.isNew} className={R.lever} onClick={() => onFlag(i, { isNew: !i.isNew }, i.isNew ? `برچسب «تازه» از «${i.title}» برداشته شد.` : `«${i.title}» برچسب «تازه» گرفت.`)} aria-label={`«${i.title}»: تازه`}>
                  <span aria-hidden="true" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ the signboard */

export function SignView({ sign, showPrices, onSay, onError }: { sign: Desk['sign']; showPrices: boolean; onSay: (t: string, undo?: () => void) => void; onError: (t: string) => void }) {
  const [shown, setShown] = useState(showPrices)
  const [unit, setUnit] = useState(sign.priceUnitNote)
  const [off, setOff] = useState(sign.offMenuNote)
  const [line, setLine] = useState(sign.announcement)
  // what is on the server now, so «ذخیره» only lights for a real change
  const [kept, setKept] = useState({ unit: sign.priceUnitNote, off: sign.offMenuNote, line: sign.announcement })
  const [busy, start] = useTransition()
  // the room's copy of the board follows, so another section or a return here shows the new words
  const router = useRouter()
  const saveSign = (next: { showPrices: boolean; priceUnitNote: string; offMenuNote: string }, said: string, undo?: () => void) =>
    start(async () => {
      const r = await saveMenuSignAction(next)
      if (!r.ok) return onError(r.error)
      setKept((k) => ({ ...k, unit: next.priceUnitNote, off: next.offMenuNote }))
      onSay(said, undo)
      router.refresh()
    })
  function flipPrices() {
    const was = shown
    setShown(!was)
    saveSign({ showPrices: !was, priceUnitNote: kept.unit, offMenuNote: kept.off }, was ? 'قیمت‌ها از منوی مهمان‌ها برداشته شد.' : 'قیمت‌ها روی منوی مهمان‌ها آمد.', () => {
      setShown(was)
      saveSign({ showPrices: was, priceUnitNote: kept.unit, offMenuNote: kept.off }, 'برگشت.')
    })
  }
  const locked = (key: 'settings' | 'today') => <p className={R.signLock}>{key === 'settings' ? 'با کلید «تنظیمات کافه» عوض می‌شود.' : 'با کلید «امروز» عوض می‌شود.'}</p>

  return (
    <>
      <header className={R.head}>
        <h2 className={R.headTitle}>تابلوی منو</h2>
        <span className={R.headMeta}>چیزهایی که بالای همه منو و پای آن دیده می‌شوند؛ همین‌جا عوض می‌شوند</span>
      </header>
      <div className={R.signGrid}>
        <section className={R.signCard} aria-labelledby="sign-prices">
          <h3 id="sign-prices">قیمت‌ها روی منو</h3>
          {sign.canSettings ? (
            <button type="button" role="switch" aria-checked={shown} className={R.signSwitch} onClick={flipPrices} disabled={busy}>
              <span>
                <b>{shown ? 'دیده می‌شوند' : 'پنهان‌اند'}</b>
                <small>{shown ? 'کنار هر آیتم قیمتش آمده' : 'منو بی‌قیمت دیده می‌شود'}</small>
              </span>
              <span className={R.lever} data-on={shown || undefined} aria-hidden="true">
                <span />
              </span>
            </button>
          ) : (
            <>
              <p>{shown ? 'دیده می‌شوند' : 'پنهان‌اند'}</p>
              {locked('settings')}
            </>
          )}
        </section>

        <form
          className={R.signCard}
          aria-labelledby="sign-unit"
          onSubmit={(e) => {
            e.preventDefault()
            saveSign({ showPrices: shown, priceUnitNote: unit, offMenuNote: kept.off }, 'یادداشت قیمت‌ها نوشته شد.')
          }}
        >
          <h3 id="sign-unit">یادداشت واحد قیمت</h3>
          {sign.canSettings ? (
            <>
              <label className={R.signField}>
                <span className="sr-only">یادداشت واحد قیمت</span>
                <input value={unit} maxLength={80} onChange={(e) => setUnit(e.target.value)} placeholder="مثلاً قیمت‌ها به تومان است." />
                <small>{faNum(unit.length)} / ۸۰ • پای فهرست قیمت‌ها</small>
              </label>
              <button type="submit" className={R.signSave} disabled={busy || unit.trim() === kept.unit.trim()}>
                ذخیره
              </button>
            </>
          ) : (
            <>
              <p>{unit || 'نوشته نشده'}</p>
              {locked('settings')}
            </>
          )}
        </form>

        <form
          className={R.signCard}
          aria-labelledby="sign-off"
          onSubmit={(e) => {
            e.preventDefault()
            saveSign({ showPrices: shown, priceUnitNote: kept.unit, offMenuNote: off }, 'جمله «خارج از منو» نوشته شد.')
          }}
        >
          <h3 id="sign-off">جمله «خارج از منو»</h3>
          {sign.canSettings ? (
            <>
              <label className={R.signField}>
                <span className="sr-only">جمله خارج از منو</span>
                <textarea value={off} maxLength={600} rows={3} onChange={(e) => setOff(e.target.value)} placeholder="مثلاً نوشیدنی فصلی امروز را از پیشخوان بپرسید." />
                <small>{faNum(off.length)} / ۶۰۰ • پایین همه منو</small>
              </label>
              <button type="submit" className={R.signSave} disabled={busy || off.trim() === kept.off.trim()}>
                ذخیره
              </button>
            </>
          ) : (
            <>
              <p>{off || 'نوشته نشده'}</p>
              {locked('settings')}
            </>
          )}
        </form>

        <form
          className={R.signCard}
          aria-labelledby="sign-line"
          onSubmit={(e) => {
            e.preventDefault()
            const text = line.trim()
            start(async () => {
              const r = await setAnnouncementAction(text)
              if (!r.ok) return onError(r.error)
              setKept((k) => ({ ...k, line: text }))
              router.refresh()
              onSay(text ? 'اعلان روی منو و صفحه اول نشست.' : 'اعلان پاک شد.')
            })
          }}
        >
          <h3 id="sign-line">اعلان امروز</h3>
          {sign.canToday ? (
            <>
              <label className={R.signField}>
                <span className="sr-only">اعلان امروز</span>
                <input value={line} maxLength={70} onChange={(e) => setLine(e.target.value)} placeholder="مثلاً امشب ساعت ۸ موسیقی زنده داریم" />
                <small>{faNum(line.length)} / ۷۰ • بالای منو و روی تخته جلوی کافه</small>
              </label>
              <button type="submit" className={R.signSave} disabled={busy || line.trim() === kept.line.trim()}>
                {line.trim() || !kept.line ? 'ذخیره' : 'پاک کردن اعلان'}
              </button>
            </>
          ) : (
            <>
              <p>{line || 'امروز اعلانی نیست'}</p>
              {locked('today')}
            </>
          )}
        </form>
      </div>
    </>
  )
}
