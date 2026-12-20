'use client'

import { useState, type ComponentProps, type ReactNode } from 'react'
import { Field } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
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
          <Icon name="alert" size={15} stroke={2.7} />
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
    <Icon name="person" size={20} stroke={1.8} />
  )
}

export function LockIcon() {
  return (
    <Icon name="lock" size={20} stroke={1.8} />
  )
}

/** A new password's mark: the lock with a small spark. */
export function NewLockIcon() {
  return (
    <Icon name="lockPlus" size={20} stroke={1.8} />
  )
}
