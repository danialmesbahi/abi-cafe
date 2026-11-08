'use client'

import { useSitePath } from '@/i18n/useSitePath'
import { useEffect, useRef } from 'react'
import { openTableSitting } from '@/modules/tables/guest'
import { setSource, track } from './client'

/**
 * Page views + QR attribution.
 * QR codes point at short paths (/m, /m/<code>, /s/<survey>). The proxy rewrites them
 * to the real page (no redirect round-trip); here we record the scan and quietly
 * replace the address bar with the canonical URL.
 */
export function AnalyticsTracker() {
  const pathname = useSitePath()
  const last = useRef<string | null>(null)

  useEffect(() => {
    const real = location.pathname
    const qr = real.match(/^\/(m|s)(?:\/([^/?#]+))?(?:\/([^/?#]+))?\/?$/)
    if (qr && last.current === null) {
      const kind = qr[1]
      const code = decodeURIComponent((kind === 'm' ? qr[2] : qr[3]) ?? '') || undefined
      setSource(code ? `qr:${code}` : 'qr')
      track('qr_open', { target: kind === 'm' ? 'menu' : 'survey', ...(code ? { code } : {}) })
      if (kind === 'm' && code) openTableSitting(code)
      const canonical = kind === 'm' ? '/menu' : `/surveys/${qr[2] ?? ''}`
      history.replaceState(history.state, '', canonical + location.search + location.hash)
    }
    const key = location.pathname
    if (last.current !== key) {
      last.current = key
      track('page_view')
    }
  }, [pathname])

  return null
}
