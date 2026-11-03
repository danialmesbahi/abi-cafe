'use client'

import { useReportWebVitals } from 'next/web-vitals'
import { track } from './client'

const KEPT = new Set(['LCP', 'INP', 'CLS'])

/**
 * Google's three page-experience numbers, measured on guests' own phones and sent to the café's
 * own logbook (no outside service): how soon the page is there (LCP), how fast it answers a tap
 * (INP), how still it stays (CLS). «دفتر آمار» shows them, so speed work is judged on real phones.
 */
export function WebVitals() {
  useReportWebVitals((m) => {
    if (!KEPT.has(m.name)) return
    track('web_vital', { metric: m.name, value: m.name === 'CLS' ? Math.round(m.value * 1000) / 1000 : Math.round(m.value), rating: m.rating })
  })
  return null
}
