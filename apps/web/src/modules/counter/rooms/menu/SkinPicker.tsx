'use client'

import { SKINS, skinOf, type Skin } from '@/modules/menu/skins'
import styles from './skinPicker.module.css'

/**
 * «پوسته کارت»: the dresses a card on the menu may wear (modules/menu/skins.ts), each drawn as a
 * little card of its own (its frame, the panel with the drawing's well, the words and the + key in
 * its colours), so the choice is seen, not read. The first is «follow» (a category: the dress of its
 * ink; an item: its category's), drawn in the dress it would give.
 */
export function SkinPicker({
  value,
  follow,
  onChange,
  label,
}: {
  value: string
  /** the value that means «follow», its words, and the dress it gives now */
  follow: { value: string; label: string; skin: Skin }
  onChange: (v: string) => void
  label: string
}) {
  const options = [{ value: follow.value, label: follow.label, skin: follow.skin }, ...SKINS.map((s) => ({ value: s.value as string, label: s.label as string, skin: s.value }))]
  return (
    <div className={styles.grid} role="radiogroup" aria-label={label}>
      {options.map((o) => {
        const s = skinOf(o.skin)
        const on = value === o.value
        return (
          <button
            key={o.value || 'follow'}
            type="button"
            role="radio"
            aria-checked={on}
            className={styles.opt}
            data-follow={o.value === follow.value || undefined}
            onClick={() => onChange(o.value)}
            style={{ '--f': s.frame, '--p': s.panel, '--k': s.key, '--w': 'dark' in s && s.dark ? 'rgb(251 243 220 / 0.85)' : 'rgb(27 37 99 / 0.55)' } as React.CSSProperties}
          >
            <span className={styles.card} aria-hidden="true">
              <span className={styles.well} />
              <span className={styles.lines}>
                <i />
                <i />
              </span>
              <span className={styles.key} />
            </span>
            <span className={styles.name}>{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}
