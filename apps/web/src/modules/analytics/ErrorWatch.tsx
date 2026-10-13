'use client'

import { useEffect } from 'react'
import { track } from './client'

/**
 * For «موتورخانه»'s watch: a script that breaks on a guest's page is written down (its message and
 * where), a few per page at most. Opaque cross-origin errors ("Script error.") and browser
 * extensions say nothing useful, so they are left out.
 */
export function ErrorWatch() {
  useEffect(() => {
    let sent = 0
    const seen = new Set<string>()
    const send = (msg: string, at: string) => {
      if (sent >= 3 || !msg || /^Script error\.?$/.test(msg) || /extension:\/\//.test(at)) return
      const key = `${msg}|${at}`
      if (seen.has(key)) return
      seen.add(key)
      sent++
      track('client_error', { msg: msg.slice(0, 200), at: at.slice(0, 200) })
    }
    const onError = (e: ErrorEvent) => send(e.message, e.filename ? `${e.filename.replace(location.origin, '')}:${e.lineno}` : '')
    const onRejection = (e: PromiseRejectionEvent) => {
      const r = e.reason as { message?: string; stack?: string } | string | undefined
      send(typeof r === 'string' ? r : (r?.message ?? 'unhandled rejection'), typeof r === 'object' ? (r?.stack?.split('\n')[1]?.trim() ?? '') : '')
    }
    addEventListener('error', onError)
    addEventListener('unhandledrejection', onRejection)
    return () => {
      removeEventListener('error', onError)
      removeEventListener('unhandledrejection', onRejection)
    }
  }, [])
  return null
}

/** On the site's 404 page: which address guests (or old links) still knock on. */
export function TrackNotFound() {
  useEffect(() => track('not_found', document.referrer ? { from: new URL(document.referrer).pathname.slice(0, 200) } : undefined), [])
  return null
}
