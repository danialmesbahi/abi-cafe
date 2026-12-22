'use client'

import type { ComponentProps } from 'react'

/**
 * The one native dialog. Every popup on the site is this element, opened and closed by
 * `useDialog` (spread its result on it): focus is held inside, Esc and the backdrop close it,
 * the page behind is inert. Its look comes from where it is used: `Sheet` draws the drawer,
 * `windowLook.pop` the guest's tablecloth window, `sheetFrame` a night sheet with its own head,
 * and an object of its own (a photo held up, a ticket, the record crate) brings its own sheet.
 * Never write a bare `<dialog>` outside ui/; the guard in components.test.ts fails on it.
 */
export function Dialog(props: ComponentProps<'dialog'>) {
  return <dialog {...props} />
}
