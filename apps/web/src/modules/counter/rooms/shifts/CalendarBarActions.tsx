import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Absence, Shift } from '@/modules/shifts/contract'
import type { CalendarEntry } from './calendarLayout'
import { spanLabel, type Draft } from './timelineLogic'
import s from './planner.module.css'

type Props = {
  id: string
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
}

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

export function CalendarBarActions({ id, anchor, entries, manage, mayEditAbsence, edit, copy, repeat, manageSeries, manageAbsenceSeries, close }: Props) {
  const popover = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const frame = anchor.closest<HTMLElement>('[data-timeline-scroll]')
  // A top-layer popover can paint outside the timeline, but focus and scroll
  // into view still follow its DOM ancestors. Keep its actions out of that scroller.
  const host = frame?.parentElement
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
    const header = frame.querySelector('.' + s.headers)
    const member = anchor.parentElement?.previousElementSibling
    const screen = window.visualViewport
    const edge = 8
    const gap = 9
    let frameId = 0
    let closing = false
    const position = () => {
      if (!anchor.isConnected) return false
      const bar = anchor.getBoundingClientRect()
      const bounds = frame.getBoundingClientRect()
      const leftEdge = bounds.left + frame.clientLeft
      const topEdge = bounds.top + frame.clientTop
      const x = screen?.offsetLeft ?? 0
      const y = screen?.offsetTop ?? 0
      const width = screen?.width ?? document.documentElement.clientWidth
      const height = screen?.height ?? document.documentElement.clientHeight
      const visibleLeft = Math.max(x, leftEdge, bar.left)
      const visibleRight = Math.min(x + width, leftEdge + frame.clientWidth, member?.getBoundingClientRect().left ?? bounds.right, bar.right)
      const visibleTop = Math.max(y, topEdge, header?.getBoundingClientRect().bottom ?? topEdge, bar.top)
      const visibleBottom = Math.min(y + height, topEdge + frame.clientHeight, bar.bottom)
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
    const firstControl = body.querySelector<HTMLElement>('[data-bar-action]') ?? body.querySelector<HTMLElement>('[data-bar-close]')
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

  function action(icon: keyof typeof icons, label: string, run: () => void) {
    return <button type="button" data-bar-action onClick={() => { dismiss(); run() }}><Icon name={icon} />{label}</button>
  }
  const first = entries[0]
  return host && createPortal(<div id={id} ref={popover} popover="manual" className={s.barPopover} role="region" aria-label="جزئیات بازه">
    <div ref={card} className={s.barCard}>
      <header className={s.barHeader}>
        <div><strong><bdi>{first.name}</bdi></strong>{first.title && <small><bdi>{first.title}</bdi></small>}</div>
        <button type="button" className={s.barClose} data-bar-close aria-label="بستن جزئیات بازه" onClick={dismiss}><Icon name="close" /></button>
      </header>
      {entries.map(({ key, draft, part, conflict }) => {
        const away = draft.kind === 'absence'
        const source = draft.source
        const recurring = source && 'segments' in source && source.series ? source : null
        const absence = source && !('segments' in source) ? source : null
        return <div key={key} className={s.barEntry} data-away={away || undefined}>
          <div className={s.barTime}><span>{away ? absence?.series ? 'عدم حضور تکرارشونده' : 'عدم حضور' : recurring ? 'شیفت تکرارشونده' : 'شیفت'}</span><strong>{spanLabel(draft.segments[part])}</strong></div>
          {away && draft.reason && <p>{draft.reason}</p>}
          {recurring?.series?.override && <p>این نوبت جداگانه ویرایش شده است.</p>}
          {conflict && <p className={s.barConflict}>تداخل شیفت و عدم حضور</p>}
          {away ? absence && mayEditAbsence(absence) && <div className={s.barCommands}>
            {action('edit', absence.series ? 'ویرایش همین نوبت' : 'ویرایش عدم حضور', () => edit(draft, part))}
            {absence.series && action('repeat', 'مدیریت تکرار عدم حضور', () => manageAbsenceSeries(absence))}
          </div> : manage && <div className={s.barCommands}>
            {action('edit', recurring ? 'ویرایش همین شیفت' : 'ویرایش شیفت', () => edit(draft, part))}
            {recurring ? action('repeat', 'مدیریت تکرار', () => manageSeries(recurring))
              : action('people', 'همین شیفت برای همکار دیگر', () => repeat(draft))}
            {action('copy', 'کپی شیفت به روز دیگر', () => copy(draft, part))}
          </div>}
        </div>
      })}
    </div>
  </div>, host)
}
