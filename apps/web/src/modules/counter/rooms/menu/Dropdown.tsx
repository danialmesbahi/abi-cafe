'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { toFaDigits } from '@/lib/persian'
import { faNum } from '../kit'
import R from './room.module.css'

export type Option = { k: string; label: string; count?: number }

const PHONE = '(max-width: 639px)'
function usePhone() {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(PHONE)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => matchMedia(PHONE).matches,
    () => false,
  )
}

/**
 * The counter's own pull-down, never the browser's: a key that opens a night card under it on a
 * wide screen and a sheet from the bottom on a phone. Arrows walk it, Enter picks, Esc or a tap
 * outside closes it. Two looks: `key` (a filter that reads «وضعیت: پنهان») and `field` (a form's
 * slot, like the inputs beside it).
 */
export function Dropdown({
  label,
  value,
  options,
  onChange,
  look = 'field',
  prefix,
  all,
  small,
  describedBy,
}: {
  label: string
  value: string
  options: Option[]
  onChange: (v: string) => void
  look?: 'key' | 'field'
  /** a key's caption before its value («وضعیت:») */
  prefix?: string
  /** a first choice that clears the value («همه») */
  all?: string
  small?: boolean
  describedBy?: string
}) {
  const [open, setOpen] = useState(false)
  // where the list sits: laid over everything (a card or a sheet never clips it), under its key,
  // or above it when the screen has no room below
  const [place, setPlace] = useState<{ host: Element; style: React.CSSProperties } | null>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const key = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const id = useId()
  const phone = usePhone()
  const choices = all !== undefined ? [{ k: '', label: all }, ...options] : options
  const chosen = choices.find((o) => o.k === value)
  const close = (focus = true) => {
    setOpen(false)
    if (focus) key.current?.focus()
  }
  function openList() {
    const k = key.current
    if (!k) return
    const host = k.closest('dialog') ?? document.body
    if (phone) {
      setPlace({ host, style: {} })
    } else {
      const r = k.getBoundingClientRect()
      // inside a dialog the list is placed against the dialog's own box
      const o = host === document.body ? { top: 0, left: 0, bottom: innerHeight } : host.getBoundingClientRect()
      // the room the list has: down to the screen's (or the dialog's) foot, or up to its head
      const below = o.bottom - r.bottom - 12
      const above = r.top - o.top - 12
      const up = below < 220 && above > below
      const room = Math.max(160, Math.min(420, up ? above : below))
      setPlace({
        host,
        style: {
          position: host === document.body ? 'fixed' : 'absolute',
          ...(up ? { bottom: (host === document.body ? innerHeight : (host as HTMLElement).clientHeight + o.top) - r.top + 6 } : { top: r.bottom - o.top + 6 }),
          // a key on the screen's left half opens its list rightward from its left edge, so a list wider
          // than its key never runs past the window (or the dialog) on that side
          ...(r.left + r.width / 2 < (host === document.body ? innerWidth / 2 : o.left + (host as HTMLElement).clientWidth / 2)
            ? { left: r.left - o.left }
            : { right: (host === document.body ? innerWidth : o.left + (host as HTMLElement).clientWidth) - r.right }),
          minWidth: Math.max(r.width, small ? 110 : 230),
          maxHeight: room,
        },
      })
    }
    setOpen(true)
  }
  useEffect(() => {
    if (!open) return
    const sel = list.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? list.current?.querySelector<HTMLElement>('[role="option"]')
    sel?.focus({ preventScroll: true })
    if (sel && list.current) list.current.scrollTop = sel.offsetTop - list.current.clientHeight / 2
    const away = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && !list.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      e.stopPropagation()
      close()
    }
    // the page moving under an open list closes it (the list stays where its key was); a resize's
    // target is the window, which is not a Node
    const since = performance.now()
    const moved = (e: Event) => performance.now() - since > 300 && !(e.target instanceof Node && list.current?.contains(e.target)) && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc, true)
    addEventListener('scroll', moved, true)
    addEventListener('resize', moved)
    return () => (document.removeEventListener('pointerdown', away), document.removeEventListener('keydown', esc, true), removeEventListener('scroll', moved, true), removeEventListener('resize', moved))
  }, [open])
  const choose = (k: string) => (onChange(k), close())
  const menu = (
    <>
      <span className={R.pickDim} aria-hidden="true" />
      <ul
        ref={list}
        id={id}
        role="listbox"
        aria-label={label}
        className={R.pickMenu}
        data-small={small || undefined}
        style={place?.style}
        onKeyDown={(e) => {
          const items = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])]
          const n = items.indexOf(document.activeElement as HTMLElement)
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            items[(n + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length]?.focus()
          } else if (e.key === 'Home' || e.key === 'End') {
            e.preventDefault()
            items[e.key === 'Home' ? 0 : items.length - 1]?.focus()
          } else if (e.key === 'Tab') close(false)
        }}
      >
        <li className={R.pickTitle} role="presentation">
          {label}
        </li>
        {choices.map((o) => (
          <li
            key={o.k || 'all'}
            role="option"
            aria-selected={o.k === value}
            tabIndex={o.k === value ? 0 : -1}
            onClick={() => choose(o.k)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                choose(o.k)
              }
            }}
          >
            <span className={R.pickTick} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            <span className={R.pickName}>{o.label}</span>
            {o.count !== undefined && <i>{faNum(o.count)}</i>}
          </li>
        ))}
      </ul>
    </>
  )
  return (
    <div className={R.pickWrap} ref={wrap} data-open={open || undefined} data-look={look}>
      <button
        ref={key}
        type="button"
        className={look === 'key' ? R.pick : R.dropField}
        data-on={look === 'key' && value ? '' : undefined}
        data-small={small || undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={look === 'field' ? `${label}: ${chosen?.label ?? ''}` : undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
      >
        <span>
          {prefix && `${prefix}: `}
          <em>{chosen ? chosen.label : (all ?? '')}</em>
        </span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && place && createPortal(menu, place.host)}
    </div>
  )
}

const HOURS: Option[] = Array.from({ length: 24 }, (_, n) => ({ k: String(n).padStart(2, '0'), label: toFaDigits(String(n)) }))
const QUARTERS = ['00', '15', '30', '45']

/** a time of day as two Persian pull-downs (hour, then minute): the browser's own clock speaks English */
export function TimePick({ value, label, onChange }: { value: string; label: string; onChange: (v: string) => void }) {
  const [h = '', m = '00'] = value.split(':')
  const mins = (QUARTERS.includes(m) ? QUARTERS : [...QUARTERS, m].sort()).map((x) => ({ k: x, label: toFaDigits(x) }))
  return (
    <span className={R.timePick} role="group" aria-label={label}>
      <Dropdown label={`ساعت ${label}`} value={h} options={HOURS} onChange={(x) => onChange(`${x}:${m}`)} small />
      <span aria-hidden="true">:</span>
      <Dropdown label={`دقیقه ${label}`} value={m} options={mins} onChange={(x) => onChange(`${h || '00'}:${x}`)} small />
    </span>
  )
}
