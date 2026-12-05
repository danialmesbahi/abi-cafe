'use client'

import { useState } from 'react'
import { toFaDigits, toLatinDigits } from '@/lib/persian'

/** Staff can enter ۸۳۰ on a phone keypad or 08:30 with a keyboard. Store Tehran civil time. */
export function ClockField({ value, onChange, className }: { value: string; onChange: (time: string) => void; className?: string }) {
  const [typing, setTyping] = useState<string | null>(null)
  const [invalid, setInvalid] = useState(false)
  return <input className={className} type="text" dir="ltr" inputMode="numeric" maxLength={5}
    required placeholder="۰۸:۳۰" autoComplete="off" aria-invalid={invalid || undefined}
    value={typing ?? toFaDigits(value)}
    onChange={event => {
      const text = toLatinDigits(event.target.value)
      const match = /^(\d{1,2}):?(\d{2})$/.exec(text)
      const valid = match && Number(match[1]) < 24 && Number(match[2]) < 60
      event.target.setCustomValidity(text && !valid ? 'ساعت را از ۰۰:۰۰ تا ۲۳:۵۹ وارد کن.' : '')
      setTyping(toFaDigits(text))
      setInvalid(false)
      onChange(valid ? match[1].padStart(2,'0') + ':' + match[2] : '')
    }}
    onInvalid={()=>setInvalid(true)}
    onBlur={event=>{
      if (event.target.validity.customError) setInvalid(true)
      else setTyping(null)
    }} />
}
