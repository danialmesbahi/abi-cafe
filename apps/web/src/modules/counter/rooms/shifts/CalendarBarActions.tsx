import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Absence, Shift } from '@/modules/shifts/contract'
import { describeCalendarEntry, type CalendarEntry } from './calendarLayout'
import type { Draft } from './timelineLogic'
import s from './planner.module.css'

type Props = {
  id: string
  day: string
  anchor: HTMLButtonElement
  entries: CalendarEntry[]
  manage: boolean
  mayEditAbsence: (absence: Absence) => boolean
  edit: (draft: Draft, part: number) => void
  copy: (draft: Draft, part: number) => void
  repeat: (draft: Draft) => void
  manageSeries: (shift: Shift) => void
  manageAbsenceSeries: (absence: Absence) => void
  close: () => void
}

const icons = {
  edit: 'm4 16 1-4L14 3l3 3-9 9-4 1Zm8-11 3 3',
  people: 'M2.5 16v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1m3-10v6m-3-3h6M7.5 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  copy: 'M14 7V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h3m2-7h7a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9a2 2 0 0 1 2-2Z',
  repeat: 'M4 8a3 3 0 0 1 3-3h9m-2.5-2.5L16 5l-2.5 2.5M16 12a3 3 0 0 1-3 3H4m2.5 2.5L4 15l2.5-2.5',
  close: 'm5 5 10 10M15 5 5 15',
  next: 'm12 5-5 5 5 5',
  back: 'm8 5 5 5-5 5',
}

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

function barViewport(anchor: HTMLButtonElement, frame: HTMLElement) {
  const header = frame.querySelector('.' + s.headers)
  const member = anchor.parentElement?.previousElementSibling
  const bounds = frame.getBoundingClientRect()
  const viewport = window.visualViewport
  const x = viewport?.offsetLeft ?? 0
  const y = viewport?.offsetTop ?? 0
  const width = viewport?.width ?? document.documentElement.clientWidth
  const height = viewport?.height ?? document.documentElement.clientHeight
  const frameLeft = bounds.left + frame.clientLeft
  const frameTop = bounds.top + frame.clientTop
  return {
    x, y, width, height,
    left: Math.max(x, frameLeft),
    right: Math.min(x + width, frameLeft + frame.clientWidth, member?.getBoundingClientRect().left ?? bounds.right),
    top: Math.max(y, frameTop, header?.getBoundingClientRect().bottom ?? frameTop),
    bottom: Math.min(y + height, frameTop + frame.clientHeight),
  }
}

function revealAnchor(anchor: HTMLButtonElement, frame: HTMLElement) {
  let view = barViewport(anchor, frame)
  let bar = anchor.getBoundingClientRect()
  if (Math.min(view.bottom, bar.bottom) <= Math.max(view.top, bar.top)) {
    anchor.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
    view = barViewport(anchor, frame)
    bar = anchor.getBoundingClientRect()
  }
  const breathingRoom = 12
  const visibleTarget = Math.min(breathingRoom, bar.width / 2)
  let offset = frame.scrollLeft
  if (bar.right - view.left < visibleTarget) offset += bar.right - view.left - breathingRoom
  else if (view.right - bar.left < visibleTarget) offset += bar.left - view.right + breathingRoom
  frame.scrollTo({ left: offset, behavior: 'instant' })
}

export function revealCalendarBar(anchor: HTMLButtonElement, open: () => void) {
  const scroller = anchor.closest<HTMLElement>('[data-timeline-scroll]')
  if (!scroller) return
  const frame = scroller
  function reveal() {
    if (!anchor.isConnected) return
    revealAnchor(anchor, frame)
    open()
  }
  if (!window.matchMedia('(any-pointer: coarse)').matches ||
      (frame.scrollWidth <= frame.clientWidth && frame.scrollHeight <= frame.clientHeight)) {
    reveal()
    return
  }
  // Revealing an anchor can give an earlier touch fling room to move again, even
  // if it had paused at the edge. Let that motion end before opening the menu.
  let timer: number
  function waitForStillness() {
    window.clearTimeout(timer)
    timer = window.setTimeout(openWhenStill, 100)
  }
  function openWhenStill() {
    if (!anchor.isConnected) {
      cancel()
      return
    }
    const { scrollLeft, scrollTop } = frame
    revealAnchor(anchor, frame)
    if (frame.scrollLeft !== scrollLeft || frame.scrollTop !== scrollTop) {
      waitForStillness()
      return
    }
    cancel()
    open()
  }
  function cancel() {
    window.clearTimeout(timer)
    frame.removeEventListener('scroll', waitForStillness)
    document.removeEventListener('pointerdown', cancel, true)
    document.removeEventListener('focusin', cancel, true)
  }
  frame.addEventListener('scroll', waitForStillness, { passive: true })
  document.addEventListener('pointerdown', cancel, true)
  document.addEventListener('focusin', cancel, true)
  revealAnchor(anchor, frame)
  waitForStillness()
  return cancel
}

export function CalendarBarActions({ id, day, anchor, entries, manage, mayEditAbsence, edit, copy, repeat, manageSeries, manageAbsenceSeries, close }: Props) {
  const popover = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const reposition = useRef<(() => boolean) | null>(null)
  const returnTo = useRef<string | null>(null)
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const grouped = entries.length > 1
  const first = entries[0]
  const selected = grouped ? entries.find(entry => entry.key === selectedKey) : first
  const displayedKey = selected?.key
  const frame = anchor.closest<HTMLElement>('[data-timeline-scroll]')
  // Focus and scrollIntoView still follow DOM ancestors for top-layer controls.
  // Keep the menu outside both the timeline scroller and its clipped card.
  const host = frame?.closest('.' + s.dayBook)
  function dismiss() {
    anchor.focus({ preventScroll: true })
    close()
  }

  useLayoutEffect(() => {
    const panel = popover.current
    const body = card.current
    if (!frame || !panel || !body) {
      close()
      return
    }
    const screen = window.visualViewport
    const edge = 8
    const gap = 9
    let frameId = 0
    let closing = false
    const position = () => {
      if (!anchor.isConnected) return false
      const bar = anchor.getBoundingClientRect()
      const view = barViewport(anchor, frame)
      const { x, y, width, height } = view
      const visibleLeft = Math.max(view.left, bar.left)
      const visibleRight = Math.min(view.right, bar.right)
      const visibleTop = Math.max(view.top, bar.top)
      const visibleBottom = Math.min(view.bottom, bar.bottom)
      if (visibleLeft >= visibleRight || visibleTop >= visibleBottom) return false
      const aim = (visibleLeft + visibleRight) / 2
      panel.style.maxInlineSize = Math.max(0, width - edge * 2) + 'px'
      const left = Math.max(x + edge, Math.min(aim - panel.offsetWidth / 2, x + width - edge - panel.offsetWidth))
      const above = Math.max(0, visibleTop - y - edge - gap)
      const below = Math.max(0, y + height - visibleBottom - edge - gap)
      const placeAbove = body.scrollHeight + 2 <= above || above >= below
      body.style.maxBlockSize = (placeAbove ? above : below) + 'px'
      panel.dataset.side = placeAbove ? 'above' : 'below'
      panel.style.insetInlineEnd = left + 'px'
      panel.style.insetBlockStart = (placeAbove ? visibleTop - gap - panel.offsetHeight : visibleBottom + gap) + 'px'
      panel.style.setProperty('--tail', aim - left + 'px')
      return true
    }
    const leaveViewport = () => {
      closing = true
      if (panel.contains(document.activeElement)) frame.focus({ preventScroll: true })
      panel.style.visibility = 'hidden'
      close()
    }
    const schedulePosition = () => {
      if (frameId || closing) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        if (!position()) leaveViewport()
      })
    }
    const outside = (event: Event) => {
      const target = event.target
      if (!closing && target instanceof Node && !panel.contains(target) && !anchor.contains(target)) close()
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      anchor.focus({ preventScroll: true })
      close()
    }
    const follow = (event: Event) => {
      if (event.target instanceof Node && panel.contains(event.target)) return
      schedulePosition()
    }
    panel.showPopover()
    if (!position()) {
      leaveViewport()
      panel.hidePopover()
      return
    }
    reposition.current = position
    const firstControl = body.querySelector<HTMLElement>('[data-bar-action], [data-bar-choice]') ??
      body.querySelector<HTMLElement>('[data-bar-close]')
    firstControl?.focus({ preventScroll: true })
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('resize', schedulePosition)
    window.addEventListener('scroll', follow, true)
    screen?.addEventListener('resize', schedulePosition)
    screen?.addEventListener('scroll', schedulePosition)
    const observer = new ResizeObserver(schedulePosition)
    observer.observe(frame)
    observer.observe(anchor)
    return () => {
      reposition.current = null
      window.cancelAnimationFrame(frameId)
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('resize', schedulePosition)
      window.removeEventListener('scroll', follow, true)
      screen?.removeEventListener('resize', schedulePosition)
      screen?.removeEventListener('scroll', schedulePosition)
      observer.disconnect()
      if (panel.matches(':popover-open')) panel.hidePopover()
    }
  }, [anchor, close, frame])

  useLayoutEffect(() => {
    const body = card.current
    if (!grouped || !body || returnTo.current === null || !reposition.current?.()) return
    const target = displayedKey
      ? body.querySelector<HTMLElement>('[data-bar-action]') ?? body.querySelector<HTMLElement>('[data-bar-back]')
      : Array.from(body.querySelectorAll<HTMLElement>('[data-bar-choice]'))
        .find(choice => choice.dataset.barChoice === returnTo.current) ?? body.querySelector<HTMLElement>('[data-bar-choice]')
    if (!displayedKey) returnTo.current = null
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [grouped, displayedKey])

  function action(icon: keyof typeof icons, label: string, run: () => void) {
    return <button type="button" data-bar-action onClick={() => { dismiss(); run() }}><Icon name={icon} />{label}</button>
  }
  const detail = selected && describeCalendarEntry(selected, day)
  const absence = detail?.absence
  const shift = detail?.shift
  return host && createPortal(<div id={id} ref={popover} popover="manual" className={s.barPopover} role="region" aria-label="جزئیات بازه">
    <div ref={card} className={s.barCard}>
      <header className={s.barHeader}>
        <div><strong><bdi>{first.name}</bdi></strong>{first.title && <small><bdi>{first.title}</bdi></small>}</div>
        <button type="button" className={s.barClose} data-bar-close aria-label="بستن جزئیات بازه" onClick={dismiss}><Icon name="close" /></button>
      </header>
      {selected && detail ? <>
        {grouped && <button type="button" className={s.barBack} data-bar-back onClick={() => setSelectedKey(null)}>
          <Icon name="back" />همه بازه‌ها
        </button>}
        <div className={s.barEntry} data-away={!!absence || undefined}>
          <div className={s.barTime}><span>{detail.type}</span><strong>{detail.time}</strong></div>
          {detail.continuesFrom && <p>{detail.continuesFrom}</p>}
          {absence && selected.draft.reason && <p>{selected.draft.reason}</p>}
          {shift?.series?.override && <p>این نوبت جداگانه ویرایش شده است.</p>}
          {selected.conflict && <p className={s.barConflict}>تداخل شیفت و عدم حضور</p>}
          {absence ? mayEditAbsence(absence) && <div className={s.barCommands}>
            {action('edit', absence.series ? 'ویرایش همین نوبت' : 'ویرایش عدم حضور', () => edit(selected.draft, selected.part))}
            {absence.series && action('repeat', 'مدیریت تکرار عدم حضور', () => manageAbsenceSeries(absence))}
          </div> : manage && <div className={s.barCommands}>
            {action('edit', shift?.series ? 'ویرایش همین شیفت' : 'ویرایش شیفت', () => edit(selected.draft, selected.part))}
            {shift?.series ? action('repeat', 'مدیریت تکرار', () => manageSeries(shift))
              : action('people', 'همین شیفت برای همکار دیگر', () => repeat(selected.draft))}
            {action('copy', 'کپی شیفت به روز دیگر', () => copy(selected.draft, selected.part))}
          </div>}
        </div>
      </> : <ul className={s.barChoices} aria-label="بازه‌های هم‌پوشان" role="list">
        {entries.map(entry => {
          const description = describeCalendarEntry(entry, day)
          return <li key={entry.key}><button type="button" data-bar-choice={entry.key} onClick={() => {
            returnTo.current = entry.key
            setSelectedKey(entry.key)
          }}>
            <span data-away={!!description.absence || undefined}>{description.type}</span>
            <strong>{description.dayTime}</strong>
            <Icon name="next" />
            {(description.continuesFrom || description.continuesUntil) && <small>
              {[description.continuesFrom, description.continuesUntil].filter(Boolean).join('، ')}
            </small>}
          </button></li>
        })}
      </ul>}
    </div>
  </div>, host)
}
