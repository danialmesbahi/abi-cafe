'use client'

import type { AnalyticsEventInput, AnalyticsEventName } from '@abi/contracts/constants'

/**
 * Tiny first-party analytics client (~1 KB).
 *  - no cookies, no localStorage ids: a random id lives only for this tab (sessionStorage)
 *  - respects Global Privacy Control and Do Not Track
 *  - batches and flushes with sendBeacon (never blocks navigation)
 */
const ENDPOINT = '/api/public/e'
let queue: AnalyticsEventInput[] = []
let timer: ReturnType<typeof setTimeout> | null = null

function optedOut(): boolean {
  if (typeof navigator === 'undefined') return true
  const n = navigator as Navigator & { globalPrivacyControl?: boolean }
  return n.globalPrivacyControl === true || n.doNotTrack === '1'
}

function sessionId(): string {
  try {
    let sid = sessionStorage.getItem('abi.sid')
    if (!sid) {
      sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4)
      sessionStorage.setItem('abi.sid', sid)
    }
    return sid
  } catch {
    return 'nostorage00'
  }
}

export function getSource(): string | undefined {
  try {
    return sessionStorage.getItem('abi.src') ?? undefined
  } catch {
    return undefined
  }
}

export function setSource(src: string) {
  try {
    sessionStorage.setItem('abi.src', src)
  } catch {
    /* ignore */
  }
}

/** Send what is queued now (for a page that is about to go away). */
export const flushTrack = () => flush()

function flush() {
  timer = null
  if (!queue.length) return
  const body = JSON.stringify({ events: queue.splice(0, 20) })
  const blob = new Blob([body], { type: 'application/json' })
  if (!navigator.sendBeacon?.(ENDPOINT, blob)) {
    void fetch(ENDPOINT, { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {})
  }
  if (queue.length) flush()
}

export function track(name: AnalyticsEventName, props?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined' || optedOut()) return
  const cleanProps = props ? Object.fromEntries(Object.entries(props).map(([k, v]) => [k, typeof v === 'string' ? v.slice(0, 200) : v])) : undefined
  queue.push({
    name,
    path: location.pathname.slice(0, 300),
    sid: sessionId(),
    source: getSource(),
    ref: document.referrer && !document.referrer.startsWith(location.origin) ? new URL(document.referrer).hostname : undefined,
    props: cleanProps,
  })
  if (!timer) timer = setTimeout(flush, 1500)
}

if (typeof window !== 'undefined') {
  addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush()
  })
  addEventListener('pagehide', flush)
}
