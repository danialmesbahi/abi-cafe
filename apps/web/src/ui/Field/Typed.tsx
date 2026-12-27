'use client'

import { useState, type ComponentProps } from 'react'
import { parseClock } from '@/lib/clock'
import { faMoney, toFaDigits, toLatinDigits } from '@/lib/persian'
import { parseThousands, showThousands } from '@/lib/thousands'
import { Input } from './Field'

type InputProps = Omit<ComponentProps<typeof Input>, 'value' | 'onChange' | 'type'>

/**
 * A whole number typed on the keypad: shown in Persian digits (`money`: grouped like a price),
 * read back whatever digits the phone sends, clamped to `max`, at most `digits` long. Empty is null.
 */
export function NumberInput({ value, onValue, max, digits, money, ...rest }: InputProps & { value: number | null; onValue: (n: number | null) => void; max?: number; digits?: number; money?: boolean }) {
  return (
    <Input
      inputMode="numeric"
      dir="ltr"
      autoComplete="off"
      {...rest}
      value={value === null ? '' : money ? faMoney(value) : toFaDigits(value)}
      onChange={(e) => {
        const typed = toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, digits)
        onValue(typed ? Math.min(max ?? Number.MAX_SAFE_INTEGER, Number(typed)) : null)
      }}
    />
  )
}

/**
 * A price typed the way the café says it, in thousands of tomans («۸۵» is ۸۵٬۰۰۰, «۸۷٫۵» is ۸۷٬۵۰۰; a
 * full number is read as it is, lib/thousands.ts). `value` and `onValue` are tomans, null for no
 * price. The words stay as typed until the field is left, then settle into the thousands.
 */
export function PriceInput({ value, onValue, onBlur, ...rest }: InputProps & { value: number | null; onValue: (tomans: number | null) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <Input
      inputMode="decimal"
      dir="ltr"
      autoComplete="off"
      {...rest}
      value={draft ?? showThousands(value)}
      onChange={(e) => {
        const typed = toFaDigits(e.target.value.replace(/[^\d۰-۹٠-٩.,٫٬/]/g, '').slice(0, 11))
        setDraft(typed)
        const n = parseThousands(typed)
        if (n !== undefined) onValue(n)
      }}
      onBlur={(e) => {
        setDraft(null)
        onBlur?.(e)
      }}
    />
  )
}

/**
 * A time typed on the keypad (۸، ۸۳۰، ۸:۳۰…, lib/clock.ts): the words as typed, in Persian digits;
 * on leaving the field a time it understands is written out whole (۰۸:۳۰). `onText` gets the
 * words; read the time itself with `parseClock`.
 */
export function ClockInput({ value, onText, onBlur, ...rest }: InputProps & { value: string; onText: (text: string) => void }) {
  return (
    <Input
      inputMode="numeric"
      dir="ltr"
      autoComplete="off"
      spellCheck={false}
      maxLength={12}
      placeholder="۰۸:۳۰"
      {...rest}
      type="text"
      value={value}
      onChange={(e) => onText(toFaDigits(e.target.value))}
      onBlur={(e) => {
        const time = parseClock(value)
        if (time) onText(toFaDigits(time))
        onBlur?.(e)
      }}
    />
  )
}
