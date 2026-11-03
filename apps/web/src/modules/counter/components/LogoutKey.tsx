'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { logoutAction } from '../actions'
import { useDialog } from '../rooms/kit'
import styles from './counter.module.css'

/**
 * «من»: the way out of this device, the last row of «حساب من». The row only asks first: a small
 * night card with «بمون» (the safe one, focused) and a red «خروج». Without JavaScript the row is the form's own submit and
 * signs out at once, as before.
 */
export function LogoutKey() {
  const [open, setOpen] = useState(false)
  const dialog = useDialog(open, () => setOpen(false))

  return (
    <form action={logoutAction} className={styles.meItem}>
      {/* the last row of «حساب من»: a red mark, its words; the row itself is the key */}
      <button
        type="submit"
        className={styles.meExit}
        aria-haspopup="dialog"
        aria-label="خروج از این دستگاه"
        aria-describedby="exit-hint"
        onClick={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
      >
        <span className={styles.meRowMark} aria-hidden="true">
          <ExitIcon />
        </span>
        <span className={styles.meRowText}>
          <strong>خروج از این دستگاه</strong>
          <small id="exit-hint">فقط همین گوشی یا کامپیوتر</small>
        </span>
      </button>
      <dialog className={styles.exitAsk} {...dialog} aria-labelledby="exit-title" aria-describedby="exit-text">
        {open && (
          <div className={styles.exitAskIn}>
            <span className={styles.exitAskMark} aria-hidden="true">
              <ExitIcon size={22} />
            </span>
            <h2 id="exit-title">از این دستگاه خارج می‌شوی؟</h2>
            <p id="exit-text">فقط همین گوشی یا کامپیوتر از حسابت بیرون می‌آید. برای برگشتن، نام کاربری و رمزت را لازم داری.</p>
            <div className={styles.exitAskKeys}>
              <button type="button" className={styles.cBtn} onClick={() => setOpen(false)} autoFocus>
                بمون
              </button>
              <Leave />
            </div>
          </div>
        )}
      </dialog>
    </form>
  )
}

/** The red key inside the card: it submits the form around the dialog, and turns while it goes. */
function Leave() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className={styles.cBtn} data-tone="red" data-solid="" disabled={pending} aria-busy={pending || undefined}>
      {pending ? <span className={styles.siSpin} aria-hidden="true" /> : <ExitIcon />}
      خروج
    </button>
  )
}

function ExitIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M9 8 5 12l4 4M5 12h10" />
    </svg>
  )
}
