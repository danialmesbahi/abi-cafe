'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { Dialog, useDialog } from '@/ui/Sheet'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Press } from '@/ui/Press'
import { logoutAction } from '../actions'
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
      <Press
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
          <Icon name="logout" size={18} />
        </span>
        <span className={styles.meRowText}>
          <strong>خروج از این دستگاه</strong>
          <small id="exit-hint">فقط همین گوشی یا کامپیوتر</small>
        </span>
      </Press>
      <Dialog className={styles.exitAsk} {...dialog} aria-labelledby="exit-title" aria-describedby="exit-text">
        {open && (
          <div className={styles.exitAskIn}>
            <span className={styles.exitAskMark} aria-hidden="true">
              <Icon name="logout" size={22} />
            </span>
            <h2 id="exit-title">از این دستگاه خارج می‌شوی؟</h2>
            <p id="exit-text">فقط همین گوشی یا کامپیوتر از حسابت بیرون می‌آید. برای برگشتن، نام کاربری و رمزت را لازم داری.</p>
            <div className={styles.exitAskKeys}>
              <Button surface="staff" tile onClick={() => setOpen(false)} autoFocus>
                بمون
              </Button>
              <Leave />
            </div>
          </div>
        )}
      </Dialog>
    </form>
  )
}

/** The red key inside the card: it submits the form around the dialog, and turns while it goes. */
function Leave() {
  const { pending } = useFormStatus()
  return (
    <Button surface="staff" tile variant="red" type="submit" disabled={pending} aria-busy={pending || undefined}>
      {pending ? <span className={styles.siSpin} aria-hidden="true" /> : <Icon name="logout" size={18} />}
      خروج
    </Button>
  )
}

