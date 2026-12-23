'use client'

import { usePathname } from 'next/navigation'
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
 * Only signed-in staff mount this frame. Hide it on the way out. SignIn loads a new document
 * on success, so a client refresh here would only race the server's redirect.
 */
export function FrameGate({
  slim,
  badges: first,
  chrome,
  children,
}: {
  slim?: boolean
  badges?: Badges
  chrome?: React.ReactNode
  children: React.ReactNode
}) {
  const path = usePathname()
  const outside = path === '/counter/login'
  const [badges, setBadges] = useState<Badges>(first ?? {})
  const was = useRef(path)

  useEffect(() => setBadges(first ?? {}), [first])

  useEffect(() => {
    const from = was.current
    was.current = path
    if (!outside && from !== path) badgesAction().then(setBadges, () => undefined)
  }, [path, outside])

  if (outside) return <>{children}</>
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
