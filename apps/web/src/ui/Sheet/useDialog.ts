'use client'

import { useEffect, useRef, type RefObject } from 'react'

export type DialogOptions = {
  /** what takes the focus as it opens: an element in it, or the dialog itself ('dialog', with
   * tabIndex={-1}: no key wears its focus ring from the first moment); the browser's choice if left out */
  focus?: RefObject<HTMLElement | null> | 'dialog'
  /** a closing motion of this many ms: the dialog wears `data-closing` and stays open while its CSS
   * plays it (at once with reduced motion) */
  exitMs?: number
  /** hand the focus back to what had it before it opened (also when the dialog leaves the page) */
  restoreFocus?: boolean
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A native <dialog> driven by state: `open` shows it as a modal (focus trapped, Esc closes, the page
 * behind inert), and Esc or a tap on the backdrop calls `onClose`. Spread the result on the dialog:
 *
 *   const dialog = useDialog(open, onClose)
 *   <dialog {...dialog}>…</dialog>
 *
 * A dialog with a motion of its own keeps it: its CSS plays the opening on `[open]` and the closing
 * on `[data-closing]` (`exitMs`). Every dialog of the site opens this way; never call showModal()
 * in a component.
 */
export function useDialog(open: boolean, onClose: () => void, options: DialogOptions = {}) {
  const ref = useRef<HTMLDialogElement>(null)
  const opts = useRef(options)
  opts.current = options
  const exit = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => {
    const d = ref.current
    if (!d || !open) return
    const { focus, restoreFocus } = opts.current
    const back = restoreFocus ? (document.activeElement as HTMLElement | null) : null
    clearTimeout(exit.current)
    if (d.dataset.closing !== undefined) {
      // reopened while it was still sinking: it simply stays
      delete d.dataset.closing
    } else if (!d.open) {
      d.showModal()
      const first = focus === 'dialog' ? d : focus?.current
      first?.focus({ preventScroll: true })
    }
    return () => {
      const shut = () => {
        delete d.dataset.closing
        if (d.open) d.close()
        back?.focus({ preventScroll: true })
      }
      const ms = opts.current.exitMs
      if (!ms || !d.isConnected || calm()) return shut()
      d.dataset.closing = ''
      exit.current = setTimeout(shut, ms)
    }
  }, [open])
  return {
    ref,
    onCancel: (e: React.SyntheticEvent) => {
      e.preventDefault()
      onClose()
    },
    onClick: (e: React.MouseEvent) => {
      if (e.target === ref.current) onClose()
    },
  }
}
