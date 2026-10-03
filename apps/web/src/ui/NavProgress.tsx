'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState } from 'react'
import s from './navprogress.module.css'

/** Same-tab, same-site link to another page (not a hash jump, a download or a new tab). */
function leadsElsewhere(e: MouseEvent): boolean {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!a || a.hasAttribute('download') || (a.target && a.target !== '_self')) return false
  const to = new URL(a.href, location.href)
  if (to.origin !== location.origin) return false
  return to.pathname !== location.pathname || to.search !== location.search
}

/**
 * The site's own loading line: the moment a link is pressed, a thin strip of sea runs in
 * along the top of the screen in the reading direction (right to left) until the next page
 * is in, then fills and fades. Pages that arrive at once finish before it shows (it waits a
 * beat), so it never flickers.
 */
function Line({ tone }: { tone: 'day' | 'night' }) {
  const path = usePathname()
  const query = useSearchParams()?.toString()
  // p: how far the sea has come in (0..1); null when hidden
  const [p, setP] = useState<number | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const tick = useRef<ReturnType<typeof setInterval>>(undefined)
  const going = useRef(false)

  const stop = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    clearInterval(tick.current)
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!leadsElsewhere(e)) return
      stop()
      going.current = true
      timers.current.push(
        setTimeout(() => {
          if (!going.current) return
          setP(0.12)
          // creeps on, ever slower, never quite to the end before the page is in
          tick.current = setInterval(() => setP((v) => (v === null ? v : v + (0.92 - v) * 0.09)), 250)
        }, 90),
      )
      // never left hanging if a navigation fails or is cancelled
      timers.current.push(setTimeout(() => ((going.current = false), stop(), setP(null)), 15000))
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      stop()
    }
  }, [])

  // the next page is in: fill to the end, then fade away
  useEffect(() => {
    if (!going.current) return
    going.current = false
    stop()
    setP((v) => (v === null ? null : 1))
    timers.current.push(setTimeout(() => setP(null), 380))
  }, [path, query])

  return (
    <div className={s.line} data-tone={tone} data-on={p !== null || undefined} data-done={p === 1 || undefined} aria-hidden="true">
      <span className={s.sea} style={{ '--p': p ?? 0 } as React.CSSProperties} />
    </div>
  )
}

export function NavProgress({ tone = 'day' }: { tone?: 'day' | 'night' }) {
  return (
    <Suspense fallback={null}>
      <Line tone={tone} />
    </Suspense>
  )
}
