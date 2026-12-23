'use client'

import { useEffect, useState } from 'react'
import { Icon, type IconName } from '@/ui/Icon'
import { readChoice, setChoice, type ModeChoice } from '@/lib/theme'
import { Press } from '@/ui/Press'
import { Card, cardClass } from '@/ui/Card'
import { ProfileSheet } from './ProfileParts'
import s from './profile.module.css'

const MODES: { value: ModeChoice; label: string; icon: IconName }[] = [
  { value: 'light', label: 'روز', icon: 'sun' },
  { value: 'dark', label: 'شب', icon: 'moon' },
  { value: 'system', label: 'مثل گوشی', icon: 'mobile' },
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
        <Card as="section" tone="paper" className={s.card} aria-labelledby="site-look">
          <h3 id="site-look" className={s.siteHead}>
            ظاهر
          </h3>
          <div className={s.modeRow} role="group" aria-label="ظاهر سایت">
            {MODES.map((m) => (
              <Press key={m.value} className={cardClass('paper', s.modeKey)} aria-pressed={choice === m.value} onClick={() => pick(m.value)}>
                <Icon name={m.icon} size={22} stroke={1.8} />
                {m.label}
              </Press>
            ))}
          </div>
          <p className={s.meta}>«مثل گوشی» یعنی هر وقت گوشی‌ات شب شد، سایت هم شب می‌شود.</p>
        </Card>
      </div>
    </ProfileSheet>
  )
}
