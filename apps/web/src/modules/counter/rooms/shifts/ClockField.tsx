'use client'

import { useId, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Input } from '@/ui/Field'
import { parseClock } from './clockInput'
import s from './shifts.module.css'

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
    <Input bare id={id} type="text" dir="ltr" inputMode="numeric" maxLength={12}
      required placeholder={placeholder} autoComplete="off" spellCheck={false}
      aria-invalid={invalid || undefined} aria-describedby={invalid ? errorId : undefined}
      value={typing ?? toFaDigits(value)}
      onChange={event => {
        const text = event.target.value
        setTyping(toFaDigits(text))
        setInvalid(false)
        onChange(parseClock(text) ?? '')
      }}
      onInvalid={() => setInvalid(true)}
      onBlur={() => {
        if (typing === null) return
        if (!typing.trim() || parseClock(typing)) setTyping(null)
        else setInvalid(true)
      }} />
    {invalid && <small id={errorId}>ساعتی بین ۰۰:۰۰ و ۲۳:۵۹ وارد کن.</small>}
  </div>
}
