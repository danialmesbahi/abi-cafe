'use client'

import { useEffect, useState } from 'react'
import { readChoice, setChoice, type ModeChoice } from '@/lib/theme'
import { ProfileSheet } from './ProfileParts'
import s from './profile.module.css'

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
 * «تنظیمات سایت»: how the whole site looks on this phone, kept apart from the card's own settings and
 * open to anyone on «کارت من», signed in or not. It changes at once and is kept in this browser; a
 * signed-in guest's choice is kept on their card too (`onPick`), so it follows them to another phone.
 */
export function SiteSettings({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick?: (m: ModeChoice) => void }) {
  const [choice, setLocal] = useState<ModeChoice | null>(null)
  useEffect(() => {
    if (open) setLocal(readChoice())
  }, [open])
  function pick(next: ModeChoice) {
    setLocal(next)
    setChoice(next)
    onPick?.(next)
  }
  return (
    <ProfileSheet open={open} title="تنظیمات سایت" onClose={onClose}>
      <div className={s.siteSet}>
        <p className={s.meta}>این‌ها فقط ظاهر سایت را روی همین گوشی عوض می‌کنند و ربطی به کارت ندارند.</p>
        <section className={s.card} aria-labelledby="site-look">
          <h3 id="site-look" className={s.siteHead}>
            ظاهر
          </h3>
          <div className={s.modeRow} role="group" aria-label="ظاهر سایت">
            {MODES.map((m) => (
              <button key={m.value} type="button" className={s.modeKey} aria-pressed={choice === m.value} onClick={() => pick(m.value)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {m.icon}
                </svg>
                {m.label}
              </button>
            ))}
          </div>
          <p className={s.meta}>«مثل گوشی» یعنی هر وقت گوشی‌ات شب شد، سایت هم شب می‌شود.</p>
        </section>
      </div>
    </ProfileSheet>
  )
}
