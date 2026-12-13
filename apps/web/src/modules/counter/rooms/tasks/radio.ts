import type { KeyboardEvent } from 'react'

/** Arrow keys move through a radiogroup of buttons. The rooms are RTL: left and down advance, right and up go back. */
export function moveRadio(event: KeyboardEvent<HTMLElement>) {
  const step: Record<string, number> = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }
  const direction = step[event.key]
  if (!direction) return
  const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)'))
  const index = options.indexOf(event.target as HTMLButtonElement)
  if (index < 0) return
  event.preventDefault()
  const next = options[(index + direction + options.length) % options.length]!
  next.focus()
  next.click()
}
