import type { ReactNode } from 'react'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import s from './stepper.module.css'

type Side = { label: string; disabled?: boolean }

/**
 * The one − / + pair of the staff space: a night tile on each side of what it changes (a number,
 * a field, a dial), each with its spoken name, shut at its end. `small` for a tight row.
 */
export function Stepper({ less, more, onStep, small, invalid, className, children }: {
  less: Side
  more: Side
  onStep: (delta: -1 | 1) => void
  small?: boolean
  invalid?: boolean
  className?: string
  children?: ReactNode
}) {
  const size = small ? 'small' : undefined
  return (
    <span className={className ? `${s.stepper} ${className}` : s.stepper} data-invalid={invalid || undefined}>
      <Button surface="staff" tile round size={size} aria-label={less.label} disabled={less.disabled} onClick={() => onStep(-1)}>
        <Icon name="minus" size={16} stroke={2.6} />
      </Button>
      {children}
      <Button surface="staff" tile round size={size} aria-label={more.label} disabled={more.disabled} onClick={() => onStep(1)}>
        <Icon name="plus" size={16} stroke={2.6} />
      </Button>
    </span>
  )
}
