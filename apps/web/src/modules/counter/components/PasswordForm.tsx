'use client'

import { useRouter } from 'next/navigation'
import { useActionState, useEffect } from 'react'
import { changePasswordAction, type ActionResult } from '../actions'
import { JsFlag } from './JsFlag'
import styles from './counter.module.css'

/** Change my password. On a first sign-in (one-time key) there is no "current password" step. */
export function PasswordForm({ first }: { first: boolean }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(changePasswordAction, null)

  const router = useRouter()

  useEffect(() => {
    if (state?.ok && first) router.replace('/counter')
  }, [state, first, router])

  return (
    <form action={action} className={styles.meCard} aria-labelledby="pw-title">
      <h2 id="pw-title" className={styles.sheetTitle} style={{ fontSize: '1.5rem' }}>
        {first ? 'رمز خودت را بساز' : 'عوض کردن رمز'}
      </h2>
      <JsFlag />
      {first && <p className={styles.firstNote}>با یک کلید یک‌بارمصرف آمدی. حالا رمزی بساز که فقط خودت بدانی؛ از این به بعد با همین وارد می‌شوی.</p>}
      {state && !state.ok && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}
      {state?.ok && !first && (
        <p className={styles.ok} role="status">
          رمز تازه ثبت شد.
        </p>
      )}
      {!first && (
        <div className={styles.field}>
          <label htmlFor="pw-current">رمز فعلی</label>
          <input id="pw-current" name="current" type="password" className={styles.input} dir="ltr" autoComplete="current-password" required />
        </div>
      )}
      <div className={styles.rowFields}>
        <div className={styles.field}>
          <label htmlFor="pw-next">رمز تازه</label>
          <input id="pw-next" name="next" type="password" className={styles.input} dir="ltr" autoComplete="new-password" minLength={8} required />
        </div>
        <div className={styles.field}>
          <label htmlFor="pw-again">دوباره</label>
          <input id="pw-again" name="again" type="password" className={styles.input} dir="ltr" autoComplete="new-password" minLength={8} required />
        </div>
      </div>
      <button type="submit" className={styles.solidBtn} disabled={pending}>
        {pending ? 'در حال ثبت…' : first ? 'بساز و برو تو' : 'ثبت رمز تازه'}
      </button>
    </form>
  )
}
