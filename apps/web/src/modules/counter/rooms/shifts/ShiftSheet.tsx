import type { ComponentProps } from 'react'
import { Sheet } from '../kit'
import s from './shifts.module.css'

export function ShiftSheet(props: Omit<ComponentProps<typeof Sheet>, 'className' | 'focusTitle'>) {
  return <Sheet {...props} className={s.shiftSheet} focusTitle />
}
