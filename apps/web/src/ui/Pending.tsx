'use client'

import { useLinkStatus } from 'next/link'
import s from './pending.module.css'

/**
 * Put inside a `next/link`: while the page it leads to is on its way, the link itself answers
 * (it settles in, pressed, and breathes), so a tap is never met with nothing. Pages that arrive
 * at once never show it.
 */
export function Pending() {
  const { pending } = useLinkStatus()
  return <span className={s.mark} data-on={pending || undefined} aria-hidden="true" />
}
