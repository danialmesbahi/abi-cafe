'use client'

import { SKINS, skinOf, type Skin } from '@/modules/menu/skins'
import { Swatch, Swatches } from '@/ui/Swatches'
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
    <Swatches label={label} className={styles.grid}>
      {options.map((o) => {
        const s = skinOf(o.skin)
        return (
          <Swatch
            key={o.value || 'follow'}
            on={value === o.value}
            label={o.label}
            named
            bare
            className={styles.opt}
            data-follow={o.value === follow.value || undefined}
            onClick={() => onChange(o.value)}
            style={{ '--f': s.frame, '--p': s.panel, '--k': s.key, '--w': 'dark' in s && s.dark ? 'rgb(251 243 220 / 0.85)' : 'rgb(27 37 99 / 0.55)' } as React.CSSProperties}
          >
            <span className={styles.card}>
              <span className={styles.well} />
              <span className={styles.lines}>
                <i />
                <i />
              </span>
              <span className={styles.key} />
            </span>
          </Swatch>
        )
      })}
    </Swatches>
  )
}
