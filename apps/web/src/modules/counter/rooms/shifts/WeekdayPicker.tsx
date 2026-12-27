'use client'

import type { ReactNode } from 'react'
import { Checkbox } from '@/ui/Field'
import { weekdays } from './attendanceView'
import w from './weekdayPicker.module.css'

/**
 * The week's days, each a ticked chip: the one picker of the shifts forms (a repeat, an absence's
 * repeat, a coverage need, the work plan). Controlled with `value`/`onChange` (day indexes,
 * Saturday = 0), or a plain form field with `name` and `defaultValue`. `children` go under the days
 * (a warning).
 */
export function WeekdayPicker({
  legend,
  value,
  onChange,
  name,
  defaultValue,
  className,
  children,
}: {
  legend: string
  value?: number[]
  onChange?: (days: number[]) => void
  name?: string
  defaultValue?: number[]
  className?: string
  children?: ReactNode
}) {
  return (
    <fieldset className={className ? `${w.set} ${className}` : w.set}>
      <legend>{legend}</legend>
      <div className={w.days}>
        {weekdays.map((label, index) => (
          <label key={label} className={w.day}>
            <Checkbox
              name={name}
              value={name ? index : undefined}
              checked={value ? value.includes(index) : undefined}
              defaultChecked={value ? undefined : defaultValue?.includes(index)}
              onChange={value && onChange ? (e) => onChange(e.target.checked ? [...value, index] : value.filter((day) => day !== index)) : undefined}
            />
            {label}
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  )
}
