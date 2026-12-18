'use client'

import { useEffect, useState } from 'react'
import { readChoice, setChoice, type ModeChoice } from '@/lib/theme'
import { readCardHint } from '@/modules/members/components/cardHint'
import styles from './footer.module.css'

const MODES: { value: ModeChoice; label: string; icon: React.ReactNode }[] = [
  {
    value: 'light',
    label: 'روز',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </>
    ),
  },
  { value: 'dark', label: 'شب', icon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" /> },
  {
    value: 'system',
    label: 'مثل گوشی',
    icon: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2.5" />
        <path d="M11 18h2" />
      </>
    ),
  },
]

/**
 * «ظاهر سایت»: the site's look on this phone, at the foot of the page beside installing the app; a
 * setting of the site, not of the card. A guest who is signed in has it kept on their card too, so
 * it follows them to another phone (ProfileHome applies it there).
 */
export function FooterMode() {
  const [choice, setLocal] = useState<ModeChoice | null>(null)
  useEffect(() => setLocal(readChoice()), [])
  function pick(next: ModeChoice) {
    setLocal(next)
    setChoice(next)
    if (readCardHint()?.n) void fetch('/api/public/members/me', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ theme: next }) }).catch(() => null)
  }
  return (
    <div className={styles.mode} role="group" aria-label="ظاهر سایت">
      <span className={styles.modeLabel} aria-hidden="true">
        ظاهر سایت
      </span>
      <span className={styles.modeKeys}>
        {MODES.map((m) => (
          <button key={m.value} type="button" className={styles.modeKey} aria-pressed={choice === m.value} onClick={() => pick(m.value)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {m.icon}
            </svg>
            {m.label}
          </button>
        ))}
      </span>
    </div>
  )
}
