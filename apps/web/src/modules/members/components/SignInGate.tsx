'use client'

import { useEffect, useRef, useState } from 'react'
import { useToast } from '@/ui/Toast'
import { guestName, mountGate, type Ask } from '../gate'

const load = () => import('./SignInSheet').then((m) => m.SignInSheet)
type Sheet = Awaited<ReturnType<typeof load>>

/**
 * Mounted once in the site's layout: the place `needGuest` (../gate.ts) opens the sign-in sheet in,
 * on whatever page the guest is. The sheet's own code comes when the page is at rest, and only to a
 * phone without a card. `on`: false while the cards are switched off, so nobody is asked.
 */
export function SignInGate({ on }: { on: boolean }) {
  const [Sheet, setSheet] = useState<{ view: Sheet } | null>(null)
  const [asked, setAsked] = useState<{ no: number; ask: Ask; open: boolean } | null>(null)
  const live = useRef<Ask | null>(null)
  const { fail, view } = useToast()

  useEffect(() => {
    if (!on) return mountGate(null)
    const unmount = mountGate(async (ask) => {
      live.current?.done(false)
      live.current = ask
      try {
        const sheet = await load()
        if (live.current !== ask) return
        setSheet({ view: sheet })
        setAsked((was) => ({ no: (was?.no ?? 0) + 1, ask, open: true }))
      } catch {
        if (live.current === ask) live.current = null
        ask.done(false)
        fail('به اینترنت وصل نشدیم. دوباره امتحان کن.')
      }
    })
    const early = guestName() ? 0 : window.setTimeout(() => void load().catch(() => undefined), 2500)
    return () => {
      clearTimeout(early)
      unmount()
      live.current?.done(false)
      live.current = null
    }
  }, [on, fail])

  const finish = (ok: boolean) => {
    const ask = live.current
    live.current = null
    setAsked((was) => was && { ...was, open: false })
    ask?.done(ok)
  }

  return (
    <>
      {Sheet && asked && <Sheet.view key={asked.no} open={asked.open} ask={asked.ask} onDone={finish} />}
      {view}
    </>
  )
}
