'use client'

import { useMemo, useState } from 'react'
import { MOODS, VOICE_THEMES, type Mood, type VoiceTheme } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import { MOOD_INK, MOOD_LABELS, THEME_LABELS } from '../constants'
import type { PublicVoice } from '../queries'
import { VoiceLine } from './VoiceLine'
import styles from './voices.module.css'

/** The listening room: filter by mood colour or theme; featured voices lead. */
export function VoiceRoom({ voices }: { voices: PublicVoice[] }) {
  const [mood, setMood] = useState<Mood | null>(null)
  const [theme, setTheme] = useState<VoiceTheme | null>(null)

  const moodsPresent = useMemo(() => MOODS.filter((m) => voices.some((v) => v.mood === m)), [voices])
  const themesPresent = useMemo(() => VOICE_THEMES.filter((t) => voices.some((v) => v.theme === t)), [voices])
  const shown = voices.filter((v) => (!mood || v.mood === mood) && (!theme || v.theme === theme))
  const featured = shown.filter((v) => v.featured)
  const rest = shown.filter((v) => !v.featured)

  return (
    <div className="wrap">
      <div className={styles.filters} role="group" aria-label="صافی صداها">
        <div className={styles.filterRow}>
          <button type="button" className={styles.filter} aria-pressed={!mood} onClick={() => setMood(null)}>
            همهٔ حال‌ها
          </button>
          {moodsPresent.map((m) => (
            <button key={m} type="button" className={styles.filter} aria-pressed={mood === m} onClick={() => setMood(mood === m ? null : m)} style={{ '--m': MOOD_INK[m] } as React.CSSProperties}>
              <span className={styles.swatch} aria-hidden="true" />
              {MOOD_LABELS[m]}
            </button>
          ))}
        </div>
        {themesPresent.length > 1 && (
          <div className={styles.filterRow}>
            <button type="button" className={styles.filter} aria-pressed={!theme} onClick={() => setTheme(null)}>
              همهٔ موضوع‌ها
            </button>
            {themesPresent.map((t) => (
              <button key={t} type="button" className={styles.filter} aria-pressed={theme === t} onClick={() => setTheme(theme === t ? null : t)}>
                {THEME_LABELS[t]}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className={styles.count} aria-live="polite">
        {toFaDigits(shown.length)} صدا
      </p>

      {featured.length > 0 && (
        <section aria-label="صداهای برگزیده" className={styles.featuredGroup}>
          {featured.map((v, i) => (
            <VoiceLine key={v.id} voice={v} index={i} />
          ))}
        </section>
      )}
      <section aria-label="همهٔ صداها">
        {rest.map((v, i) => (
          <VoiceLine key={v.id} voice={v} index={i} />
        ))}
      </section>
      {shown.length === 0 && <p className="empty">با این صافی صدایی نیست.</p>}
    </div>
  )
}
