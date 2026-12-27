import { Icon, type IconName } from '@/ui/Icon'
import s from './tally.module.css'

/**
 * A scale told in marks: beans for how strong, sugar cubes for how sweet, bowls for how hungry.
 * `n` marks are lit; with `of`, the rest of the scale stands dim beside them. The marks are
 * decorative: `label` («قوت ۳ از ۵») is what a screen reader hears.
 *
 * Colours: `--tally-on` (the lit marks, the words' colour by default), `--tally-off` (the dim ones)
 * and `--glyph-cut` (a bean's seam) on the tally or around it.
 */
export function Tally({ glyph, n, of, size = 12, stroke, label, className }: { glyph: IconName; n: number; of?: number; size?: number; stroke?: number; label?: string; className?: string }) {
  return (
    <span className={[s.tally, className].filter(Boolean).join(' ')}>
      {label && <span className="sr-only">{label}</span>}
      {Array.from({ length: Math.max(of ?? n, n) }, (_, k) => (
        <Icon key={k} name={glyph} size={size} stroke={stroke} className={k < n ? undefined : s.off} />
      ))}
    </span>
  )
}
