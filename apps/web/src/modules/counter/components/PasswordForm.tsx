'use client'

import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useToast } from '@/ui/Toast'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { changePasswordAction, type PasswordResult } from '../actions'
import { JsFlag } from './JsFlag'
import { NightField, PasswordInput } from './NightField'
import styles from './counter.module.css'

type Field = 'current' | 'next' | 'again'
const MIN = 8

/**
 * «من»: my password. Folded to one row («رمز ورود» and a «عوض کردن» button) until it is needed;
 * open, it asks for the current password, the new one and the new one again, ticks off the two
 * rules as you type (eight letters, the same twice), and says any problem under its own field.
 * Saved, it folds back with a short receipt. On a first sign-in (a one-time password) it is open
 * from the start, has no "current" step, and goes on to «خانه» when done.
 */
export function PasswordForm({ first }: { first: boolean }) {
  const [state, action, pending] = useActionState<PasswordResult | null, FormData>(changePasswordAction, null)
  const router = useRouter()
  const [open, setOpen] = useState(first)
  const [next, setNext] = useState('')
  const [again, setAgain] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [saved, setSaved] = useState(false)
  const refs = { current: useRef<HTMLInputElement>(null), next: useRef<HTMLInputElement>(null), again: useRef<HTMLInputElement>(null) }
  const panel = useId()
  const { say, view } = useToast()

  useEffect(() => {
    if (!state) return
    if (state.ok) {
      if (first) return router.replace('/counter')
      setOpen(false)
      setSaved(true)
      setNext('')
      setAgain('')
      setErrors({})
      say('رمز تازه ثبت شد.')
      return
    }
    // the form clears its fields after every try; the rules start over with them
    setNext('')
    setAgain('')
    const field = state.field ?? 'next'
    setErrors({ [field]: state.error })
    refs[field].current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const long = next.length >= MIN
  const same = again.length > 0 && next === again

  // read from the form itself (the fields are not held by React, so nothing typed early is lost)
  function check(e: FormEvent<HTMLFormElement>) {
    const form = new FormData(e.currentTarget)
    const [n, a] = [String(form.get('next') ?? ''), String(form.get('again') ?? '')]
    const found: Partial<Record<Field, string>> = {}
    if (!first && !String(form.get('current') ?? '')) found.current = 'رمز فعلی را بنویس.'
    if (n.length < MIN) found.next = n ? 'رمز تازه دست‌کم ۸ حرف باشد.' : 'رمز تازه را بنویس.'
    else if (n !== a) found.again = a ? 'با رمز تازه یکی نیست.' : 'رمز تازه را یک بار دیگر بنویس.'
    if (Object.keys(found).length) {
      e.preventDefault()
      setErrors(found)
      const firstBad = (['current', 'next', 'again'] as Field[]).find((f) => found[f])!
      refs[firstBad].current?.focus()
      return
    }
    setErrors({})
  }

  const clear = (f: Field) => errors[f] && setErrors((e) => ({ ...e, [f]: undefined }))

  const toggle = () => {
    setSaved(false)
    setOpen((o) => {
      if (!o) requestAnimationFrame(() => (first ? refs.next : refs.current).current?.focus())
      return !o
    })
  }

  return (
    <div className={styles.meItem} role="group" aria-labelledby="pw-title" data-open={open || undefined}>
      <div className={styles.meRow}>
        <span className={styles.meRowMark} aria-hidden="true">
          <Icon name="lock" size={20} stroke={1.8} />
        </span>
        <div className={styles.meRowText}>
          <h3 id="pw-title">{first ? 'رمز خودت را بساز' : 'رمز ورود'}</h3>
          <small>
            {saved ? (
              <span className={styles.meSaved}>✓ رمز تازه ثبت شد</span>
            ) : first ? (
              'با یک رمز یک‌بارمصرف آمدی؛ حالا رمزی بساز که فقط خودت بدانی.'
            ) : (
              'رمزی که فقط خودت می‌دانی'
            )}
          </small>
        </div>
        {!first && (
          <Button surface="staff" tile className={styles.meRowBtn} onClick={toggle} aria-expanded={open} aria-controls={panel}>
            {!open && <Icon name="pen" size={16} />}
            {open ? 'بی‌خیال' : 'عوض کردن'}
          </Button>
        )}
      </div>

      <div id={panel} className={styles.meFold} hidden={!open}>
        <form action={action} onSubmit={check} noValidate className={styles.mePwForm}>
          <JsFlag />
          {!first && (
            <NightField id="pw-current" label="رمز فعلی" error={errors.current} icon={<Icon name="lock" size={20} stroke={1.8} />} eye>
              <PasswordInput
                ref={refs.current}
                id="pw-current"
                name="current"
                autoComplete="current-password"
                onChange={() => clear('current')}
                invalid={Boolean(errors.current)}
                described={Boolean(errors.current)}
              />
            </NightField>
          )}
          <NightField id="pw-next" label="رمز تازه" error={errors.next} icon={<Icon name="lockPlus" size={20} stroke={1.8} />} eye>
            <PasswordInput
              ref={refs.next}
              id="pw-next"
              name="next"
              autoComplete="new-password"
              onChange={(e) => (setNext(e.target.value), clear('next'))}
              invalid={Boolean(errors.next)}
              described={Boolean(errors.next)}
            />
          </NightField>
          <NightField id="pw-again" label="رمز تازه، یک بار دیگر" error={errors.again} icon={<Icon name="lockPlus" size={20} stroke={1.8} />} eye>
            <PasswordInput
              ref={refs.again}
              id="pw-again"
              name="again"
              autoComplete="new-password"
              onChange={(e) => (setAgain(e.target.value), clear('again'))}
              invalid={Boolean(errors.again)}
              described={Boolean(errors.again)}
            />
          </NightField>

          <ul className={styles.meRules} aria-label="شرط‌های رمز تازه">
            <li data-ok={long || undefined}>دست‌کم ۸ حرف</li>
            <li data-ok={same || undefined}>هر دو بار یکی</li>
          </ul>

          <Button surface="staff" tile variant="brass" type="submit" className={styles.mePwGo} disabled={pending} aria-busy={pending || undefined}>
            {pending && <span className={styles.siSpin} aria-hidden="true" />}
            {pending ? 'در حال ثبت' : first ? 'بساز و برو به خانه' : 'ثبت رمز تازه'}
          </Button>
          {!first && <p className={styles.meNote}>با رمز تازه، گوشی‌ها و کامپیوترهای دیگری که با این حساب باز بودند بیرون می‌روند.</p>}
        </form>
      </div>
      {view}
    </div>
  )
}
