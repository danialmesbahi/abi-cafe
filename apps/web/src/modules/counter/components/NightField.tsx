'use client'

import { useState, type ComponentProps, type ReactNode } from 'react'
import { Field } from '@/ui/Field'
import { Eye } from './Eye'
import styles from './counter.module.css'

/**
 * A field on the staff space's night cards (the sign-in, «من»), drawn like the site's own search
 * fields: the label, a white pill with an ink rim on a hard base and a small mark at its start
 * (the input inside takes `styles.nightInput`), and under it one line: what is wrong (red, and the field is
 * outlined) or a heads-up (amber). The input inside points at that line with `aria-describedby`
 * (its id is `${id}-msg`).
 */
export function NightField({
  id,
  label,
  error,
  info,
  icon,
  eye,
  children,
}: {
  id: string
  label: string
  error?: string
  info?: string
  icon: ReactNode
  /** the field holds a password with its eye (it needs room on the other side) */
  eye?: boolean
  children: ReactNode
}) {
  const line = error ?? info
  return (
    <Field className={styles.nightField} data-invalid={error ? '' : undefined} data-eye={eye ? '' : undefined}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.nightBox}>
        <span className={styles.nightIcon} aria-hidden="true">
          {icon}
        </span>
        {children}
      </div>
      {line && (
        <p id={`${id}-msg`} className={styles.nightMsg} data-tone={error ? 'error' : 'info'}>
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.18" />
            <path d="M8 4.4v4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="8" cy="11.4" r="1.05" fill="currentColor" />
          </svg>
          {line}
        </p>
      )}
    </Field>
  )
}

/** A password input with its eye (the coffee-bean eye shows and hides what is written). */
export function PasswordInput({ described, invalid, ...props }: ComponentProps<'input'> & { described?: boolean; invalid?: boolean }) {
  const [show, setShow] = useState(false)
  return (
    <>
      <input
        {...props}
        className={styles.nightInput}
        type={show ? 'text' : 'password'}
        dir="ltr"
        aria-invalid={invalid || undefined}
        aria-describedby={described ? `${props.id}-msg` : undefined}
      />
      <button type="button" className={styles.nightEye} onClick={() => setShow((v) => !v)} aria-pressed={show} aria-label={show ? 'پنهان کردن رمز' : 'نمایش رمز'}>
        <Eye open={show} />
      </button>
    </>
  )
}

export function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.8 19.5c1.3-3.4 4-5.2 7.2-5.2s5.9 1.8 7.2 5.2" />
    </svg>
  )
}

export function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.6" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <circle cx="12" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** A new password's mark: the lock with a small spark. */
export function NewLockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="10.5" width="13" height="9.5" rx="2.6" />
      <path d="M6.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M19.5 3.5v4M17.5 5.5h4" />
    </svg>
  )
}
