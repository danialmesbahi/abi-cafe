'use client'

import { useId, useState } from 'react'
import { parseClock } from '@/lib/clock'
import { toFaDigits } from '@/lib/persian'
import { ClockInput } from '@/ui/Field'
import s from './shifts.module.css'

/** A shift's hour: its name over the typed time (ui ClockInput), and the line that says it is not one. `onChange` gets HH:MM, or '' while it is not a time yet. */
export function ClockField({ label, value, onChange, placeholder = '۰۸:۳۰' }: {
  label: string
  value: string
  placeholder?: string
  onChange: (time: string) => void
}) {
  const id = useId()
  const errorId = id + '-error'
  const [typing, setTyping] = useState<string | null>(null)
  const [invalid, setInvalid] = useState(false)
  return <div className={s.clockControl}>
    <label htmlFor={id}>{label}</label>
    <ClockInput bare id={id} required placeholder={placeholder}
      aria-invalid={invalid || undefined} aria-describedby={invalid ? errorId : undefined}
      value={typing ?? toFaDigits(value)}
      onText={text => {
        setTyping(text)
        setInvalid(false)
        onChange(parseClock(text) ?? '')
      }}
      onInvalid={() => setInvalid(true)}
      onBlur={event => {
        const text = event.currentTarget.value
        if (!text.trim() || parseClock(text)) setTyping(null)
        else setInvalid(true)
      }} />
    {invalid && <small id={errorId}>ساعتی بین ۰۰:۰۰ و ۲۳:۵۹ وارد کن.</small>}
  </div>
}
