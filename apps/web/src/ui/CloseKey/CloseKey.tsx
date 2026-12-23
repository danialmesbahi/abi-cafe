import type { ButtonHTMLAttributes } from 'react'
import { buttonClass } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import s from './closeKey.module.css'

export type CloseKeyVariant = 'key' | 'tile' | 'soft' | 'bare'

/**
 * The one × of the whole site: every sheet, card, panel, hint and toast closes with this key.
 *
 * - `key` (default): the menu's close key, a solid round key in the sheet's key colour (the café's
 *   navy, cream in the dark theme, unless a dress sets --btn-bg); it lifts, sinks and leans like
 *   every .btn. Every guest sheet closes with exactly this key (Danial, 2026-12-20).
 * - `tile`: the staff space's night tile (a raised square with a hairline), for night panels.
 * - `soft`: a pale round tile on the staff space's paper sheets.
 * - `bare`: only the ×, on a strip that is already a surface (a toast, a calendar bar).
 *
 * `className` only places and sizes it (`--btn-size` for the round keys); the look and the × are
 * this component's. Its CSS sits in the `ui` layer, so a context's own rule always wins.
 */
export function CloseKey({
  onClick,
  className,
  label = 'بستن',
  variant = 'key',
  small,
  ...rest
}: {
  onClick: () => void
  className?: string
  label?: string
  variant?: CloseKeyVariant
  /** a small × (a hint's note): the key keeps its tap size */
  small?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'className' | 'children' | 'type'>) {
  const round = variant === 'key'
  const cls = round ? [buttonClass({ round: true }), s.key] : [s[variant]]
  return (
    <button
      type="button"
      className={[...cls, className].filter(Boolean).join(' ')}
      onClick={onClick}
      aria-label={label}
      data-close={variant}
      {...rest}
    >
      <Icon name="close" size={small ? 15 : round ? 20 : 18} stroke={small || round ? 2.6 : 2.2} />
    </button>
  )
}
