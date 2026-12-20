'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { Radio } from '@/ui/Field'
import { Button } from '@/ui/Button'
import { lockAction, setModeAction } from '../actions'
import { counterModesFor, guestModesFor, MODE_LABEL, SECTIONS, type CounterMode, type GuestMode, type Modes, type Section, type SectionId } from '../sections'
import type { LogLine } from '../server'
import styles from './engine.module.css'

type Side = 'guest' | 'counter'
const SIDE_LABEL: Record<Side, string> = { guest: 'مهمان‌ها', counter: 'پیشخوان' }
const COUNTER_HINT: Record<CounterMode, string> = {
  on: 'اتاق و کلیدش سر جایشان',
  readonly: 'برنامه دیده می‌شود و ثبت تغییر بسته است',
  maintenance: 'در هست، اتاق تابلوی «در دست تعمیر» دارد',
  off: 'نه در، نه کلید: برای هیچ‌کس نیست',
}
const EVENT: Record<string, string> = { enter: 'ورود', fail: 'کد اشتباه', locked: 'قفل شد', switch: 'کلید', leave: 'خروج' }
const time = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
const clock = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' })

const modeOf = (m: Modes, id: SectionId, side: Side) => (side === 'guest' ? m.guest[id] : m.counter[id]) ?? 'on'
const labelOf = (mode: string) => (MODE_LABEL as Record<string, { label: string }>)[mode]?.label ?? mode

/** The worst state on a plate lights its lamp: off, then under repair, then read-only, then on. */
function lampOf(m: Modes, s: Section): GuestMode {
  const states = [s.guest ? modeOf(m, s.id as SectionId, 'guest') : 'on', s.counter ? modeOf(m, s.id as SectionId, 'counter') : 'on']
  return (['off', 'maintenance', 'readonly', 'on'] as const).find((x) => states.includes(x)) ?? 'on'
}

/**
 * «موتورخانه‌ی لنج»: a brass switchboard, one plate per part of the site, each with a lever for the
 * guests' side and one for the counter's. A pull takes effect at once, with an undo; every pull is
 * written in the engine room's log below.
 */
export function EngineRoom({
  initial,
  log,
  until,
  forced,
  children,
}: {
  initial: Modes
  log: LogLine[]
  until: number
  forced: string[]
  /** the lookout's deck (server-drawn), between the board and the log */
  children?: React.ReactNode
}) {
  const router = useRouter()
  const [modes, setModes] = useState(initial)
  // the switches as they stand now, for an undo pressed after later pulls
  const now = useRef(initial)
  useEffect(() => {
    now.current = modes
  }, [modes])
  const [toast, setToast] = useState<{ text: string; tone?: 'error'; undo?: () => void } | null>(null)
  const [, start] = useTransition()

  const pull = (s: Section, side: Side, mode: string, quiet = false) => {
    const id = s.id as SectionId
    const before = modeOf(now.current, id, side)
    if (before === mode) return
    const optimistic: Modes = { guest: { ...now.current.guest }, counter: { ...now.current.counter } }
    ;(optimistic[side] as Record<string, string>)[id] = mode
    now.current = optimistic
    setModes(optimistic)
    start(async () => {
      const res = await setModeAction(id, side, mode)
      if (!res.ok) {
        setModes((m) => ({ guest: { ...m.guest }, counter: { ...m.counter }, [side]: { ...m[side], [id]: before } }))
        setToast({ text: res.error, tone: 'error' })
        if (res.expired) router.refresh()
        return
      }
      setModes(res.modes)
      if (!quiet) setToast({ text: `«${s.label}» برای ${SIDE_LABEL[side]}: ${labelOf(mode)}`, undo: () => pull(s, side, before, true) })
      else setToast({ text: `«${s.label}» برگشت: ${labelOf(mode)}` })
    })
  }

  return (
    <div className={styles.room}>
      <header className={styles.head}>
        <span className={styles.gauge} aria-hidden="true" />
        <div className={styles.headText}>
          <h1 className={styles.title}>موتورخانه</h1>
          <p className={styles.line}>فقط تو این‌جا را می‌بینی. این نشست تا ساعت {clock.format(until)} باز است.</p>
        </div>
        <form action={lockAction}>
          <button type="submit" className={styles.lock}>
            قفل کن و برو
          </button>
        </form>
      </header>

      {forced.length > 0 && (
        <p className={styles.forced} role="note">
          روی سرور خاموش شده‌اند (ENGINE_FORCE_OFF) و از این‌جا روشن نمی‌شوند: {forced.join('، ')}
        </p>
      )}

      <div className={styles.board}>
        {(SECTIONS as readonly Section[]).map((s) => {
          const id = s.id as SectionId
          const lamp = lampOf(modes, s)
          return (
            <article key={id} className={styles.plate} aria-labelledby={`plate-${id}`}>
              <div className={styles.plateHead}>
                <span className={styles.lamp} data-mode={lamp} aria-hidden="true" />
                <h2 id={`plate-${id}`} className={styles.plateName}>
                  {s.label}
                </h2>
                <p className={styles.plateHint}>{s.hint}</p>
              </div>
              {s.guest && (
                <Lever
                  name={`${id}-guest`}
                  legend={SIDE_LABEL.guest}
                  value={modeOf(modes, id, 'guest')}
                  options={guestModesFor(s).map((m) => ({ value: m, label: MODE_LABEL[m].label, hint: MODE_LABEL[m].hint }))}
                  onPick={(m) => pull(s, 'guest', m)}
                />
              )}
              {s.counter && (
                <Lever
                  name={`${id}-counter`}
                  legend={SIDE_LABEL.counter}
                  value={modeOf(modes, id, 'counter')}
                  options={counterModesFor(s).map((m) => ({ value: m, label: MODE_LABEL[m].label, hint: COUNTER_HINT[m] }))}
                  onPick={(m) => pull(s, 'counter', m)}
                />
              )}
            </article>
          )
        })}
      </div>

      {children}

      <section className={styles.logbook} aria-labelledby="engine-log-title">
        <h2 id="engine-log-title" className={styles.logTitle}>
          دفتر موتورخانه
        </h2>
        <p className={styles.logHint}>هر ورود، هر کد اشتباه و هر کلید این‌جا می‌ماند و پاک نمی‌شود. ورودی که مال تو نیست یعنی رمزت را عوض کن.</p>
        {log.length ? (
          <ol className={styles.log}>
            {log.map((l) => (
              <li key={l.id} className={styles.logLine} data-event={l.event}>
                <span className={styles.logWhen}>{time.format(new Date(l.at))}</span>
                <span className={styles.logWhat}>
                  {EVENT[l.event] ?? l.event}
                  {l.event === 'switch' && l.section && (
                    <>
                      {' '}
                      «{(SECTIONS as readonly Section[]).find((s) => s.id === l.section)?.label ?? l.section}» برای {SIDE_LABEL[l.side as Side] ?? l.side}: {labelOf(l.before ?? 'on')} ← {labelOf(l.after ?? 'on')}
                    </>
                  )}
                </span>
                {l.device && (
                  <span className={styles.logDevice} dir="ltr">
                    {l.device}
                  </span>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className={styles.logHint}>دفتر هنوز خالی است.</p>
        )}
        <Link href="/counter" className={styles.logHome}>
          برگرد به پیشخوان
        </Link>
      </section>

      {toast && (
        <div className={styles.toast} role="status" data-tone={toast.tone}>
          <span>{toast.text}</span>
          {toast.undo && (
            <Button surface="staff" variant="text" onClick={() => (toast.undo!(), setToast(null))}>
              برگردون
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

/** One brass lever: a row of stops (radio buttons), the one in force lit. */
function Lever({
  name,
  legend,
  value,
  options,
  onPick,
}: {
  name: string
  legend: string
  value: string
  options: { value: string; label: string; hint: string }[]
  onPick: (v: string) => void
}) {
  const current = options.find((o) => o.value === value)
  return (
    <fieldset className={styles.lever}>
      <legend className={styles.leverName}>{legend}</legend>
      <div className={styles.stops} style={{ '--stops': options.length } as React.CSSProperties}>
        {options.map((o) => (
          <label key={o.value} className={styles.stop} data-mode={o.value}>
            <Radio name={name} value={o.value} checked={value === o.value} onChange={() => onPick(o.value)} className={styles.stopInput} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {current && <p className={styles.leverHint}>{current.hint}</p>}
    </fieldset>
  )
}
