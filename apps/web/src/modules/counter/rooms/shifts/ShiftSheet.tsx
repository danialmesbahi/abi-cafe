import type { ComponentProps } from 'react'
import { Sheet } from '@/ui/Sheet'
import s from './shifts.module.css'

export function ShiftSheet({ compact, ...props }: Omit<ComponentProps<typeof Sheet>, 'className' | 'focusTitle'> & { compact?: boolean }) {
  return <Sheet {...props} className={compact ? s.shiftSheet + ' ' + s.compactSheet : s.shiftSheet} focusTitle />
}
