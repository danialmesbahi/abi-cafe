'use client'

import { useEffect } from 'react'

/**
 * «بلیت ذخیره»: keeps a spare ticket for this visit (modules/site/doors.ts), so a move to the
 * site's other address (abicafe.com ⇄ abicafe.ir) arrives signed in, with the same tray. Asked
 * for when the page opens and again whenever it goes to the background (the moment someone
 * switches a VPN on or off), with everything this browser keeps under `abi.`. The service worker
 * reads it from the `abi-door` cache; the bridge from an httpOnly cookie.
 */
const CACHE = 'abi-door'

function kept(): Record<string, string> {
  const out: Record<string, string> = {}
  try {
    let total = 0
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      const v = k && /^abi\.[\w.:-]{1,80}$/.test(k) ? localStorage.getItem(k) : null
      if (k && v !== null && v.length <= 12_000 && total + v.length <= 24_000 && Object.keys(out).length < 40) {
        out[k] = v
        total += v.length
      }
    }
  } catch {
    /* private mode */
  }
  return out
}

export function DoorKey({ doors }: { doors: string[] }) {
  useEffect(() => {
    if (!doors.includes(location.origin) || !window.isSecureContext || !('caches' in window)) return
    let last = ''
    const renew = async (leaving = false) => {
      const body = JSON.stringify({ state: kept() })
      if (leaving && body === last) return
      last = body
      try {
        const res = await fetch('/api/public/door/spare', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          keepalive: leaving,
        })
        if (!res.ok) return
        const { t } = (await res.json()) as { t: string | null }
        const c = await caches.open(CACHE)
        await (t ? c.put('/__spare', new Response(t)) : c.delete('/__spare'))
      } catch {
        /* this address is not answering; the last spare stays */
      }
    }
    const idle = window.setTimeout(() => void renew(), 1500)
    const onHide = () => document.visibilityState === 'hidden' && void renew(true)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.clearTimeout(idle)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [doors])
  return null
}
