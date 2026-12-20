'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Input } from '@/ui/Field'
import { unlockAction } from '../actions'
import styles from './engine.module.css'

/** The hatch of the engine room: a round steel door that opens with the six digits of the day. */
export function EngineDoor() {
  const router = useRouter()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [pending, start] = useTransition()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    start(async () => {
      const res = await unlockAction(code)
      if (res.ok) router.refresh()
      else {
        setError(res.error)
        setCode('')
      }
    })
  }

  return (
    <div className={styles.doorRoom}>
      <form className={styles.hatch} onSubmit={submit} aria-labelledby="engine-door-title">
        <span className={styles.bolts} aria-hidden="true" />
        <h1 id="engine-door-title" className={styles.hatchTitle}>
          موتورخانه
        </h1>
        <label htmlFor="engine-code" className={styles.hatchLabel}>
          کد شش‌رقمی برنامه‌ی Authenticator
        </label>
        <Input bare
          id="engine-code"
          className={styles.code}
          value={toFaDigits(code)}
          onChange={(e) => setCode(e.target.value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '').slice(0, 6))}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required
          autoFocus
          dir="ltr"
          aria-describedby={error ? 'engine-error' : undefined}
        />
        <button type="submit" className={styles.wheel} disabled={pending || code.length !== 6}>
          {pending ? 'در حال باز شدن…' : 'باز کن'}
        </button>
        {error && (
          <p id="engine-error" className={styles.doorError} role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  )
}
