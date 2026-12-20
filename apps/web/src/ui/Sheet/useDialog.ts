'use client'

import { useEffect, useRef, type RefObject } from 'react'

/**
 * A native <dialog> driven by state: `open` shows it as a modal (focus trapped, Esc closes, the page
 * behind inert), and Esc or a tap on the backdrop calls `onClose`. Spread the result on the dialog:
 *
 *   const dialog = useDialog(open, onClose)
 *   <dialog {...dialog}>…</dialog>
 *
 * Every dialog of the site opens this way; never call showModal() in a component.
 */
export function useDialog(
  open: boolean,
  onClose: () => void,
  /** what takes the focus as it opens: an element in it, or the dialog itself ('dialog', with
   * tabIndex={-1}: no key wears its focus ring from the first moment); the browser's choice if left out */
  initialFocus?: RefObject<HTMLElement | null> | 'dialog',
) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      const first = initialFocus === 'dialog' ? d : initialFocus?.current
      first?.focus({ preventScroll: true })
    }
    if (!open && d.open) d.close()
  }, [open, initialFocus])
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
