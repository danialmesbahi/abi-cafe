import type { KeyboardEvent } from 'react'

/**
 * Arrows, Home and End move between a tab list's tabs (or a radio group's answers) and choose the
 * one they land on. The one keyboard walk of every radio group and tab list (Segmented, ChipRow,
 * Swatches): put it on the group's onKeyDown. `choose: false` only moves the focus (Space or Enter
 * then chooses), for a group whose answer moves the page on (a survey). `items` widens the walk to
 * other keys (a toolbar's tools). A key hidden at the moment is passed over.
 */
export function roam(event: KeyboardEvent<HTMLDivElement>, choose = true, items = '[role="tab"]:not(:disabled), [role="radio"]:not(:disabled)') {
  // a key that is hidden at the moment (a dock's tray while it is empty) is stepped over
  const keys = [...event.currentTarget.querySelectorAll<HTMLButtonElement>(items)].filter((k) => k.checkVisibility?.({ visibilityProperty: true }) ?? true)
  const at = keys.indexOf(document.activeElement as HTMLButtonElement)
  if (at < 0) return
  const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[event.key]
  const to = event.key === 'Home' ? 0 : event.key === 'End' ? keys.length - 1 : step === undefined ? -1 : (at + step + keys.length) % keys.length
  if (to < 0) return
  event.preventDefault()
  keys[to]!.focus()
  if (choose) keys[to]!.click()
}
