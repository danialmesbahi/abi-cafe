'use client'

import { usePathname, useRouter } from 'next/navigation'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { KeyName } from '@/modules/identity/keys'
import { badgesAction } from '../actions'
import { CallAlerts } from './CallAlerts'
import styles from './counter.module.css'

type Badges = Partial<Record<KeyName, number>>
const BadgeContext = createContext<Badges>({})
/** The red dots (voices waiting), kept fresh as you move between pages. */
export const useBadges = () => useContext(BadgeContext)

/**
 * Holds the frame around every page but the sign-in. The layout is drawn once, so the gate
 * also notices a sign-in (the frame then asks the server for itself again).
 */
export function FrameGate({
  signedIn,
  slim,
  badges: first,
  chrome,
  children,
}: {
  signedIn: boolean
  slim?: boolean
  badges?: Badges
  chrome?: React.ReactNode
  children: React.ReactNode
}) {
  const path = usePathname()
  const router = useRouter()
  const outside = path === '/counter/login'
  const [badges, setBadges] = useState<Badges>(first ?? {})
  const was = useRef(path)

  useEffect(() => setBadges(first ?? {}), [first])

  useEffect(() => {
    const from = was.current
    was.current = path
    if (outside) return
    // just came in through the sign-in (or no frame yet): draw the frame for whoever is here now
    if (!signedIn || from === '/counter/login') {
      router.refresh()
      return
    }
    if (from !== path) badgesAction().then(setBadges, () => undefined)
  }, [path, outside, signedIn, router])

  if (!signedIn || outside) return <>{children}</>
  return (
    <BadgeContext.Provider value={badges}>
      <div className={styles.shell} data-shell data-slim={slim || undefined}>
        {chrome}
        <CallAlerts />
        <main id="main" className={styles.page}>
          {children}
        </main>
      </div>
    </BadgeContext.Provider>
  )
}
