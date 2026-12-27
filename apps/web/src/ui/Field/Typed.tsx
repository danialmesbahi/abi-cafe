'use client'

import type { ComponentProps } from 'react'
import { parseClock } from '@/lib/clock'
import { faMoney, toFaDigits, toLatinDigits } from '@/lib/persian'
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
