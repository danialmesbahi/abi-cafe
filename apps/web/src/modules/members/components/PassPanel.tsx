'use client'

import type { MemberView } from '@abi/contracts/members'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { MemberCard, Pass } from '../card'
import { RANKS } from '../ranks'
import { CardFront } from './CardFront'
import { Count, Track } from './ProfileParts'
import { fa } from './memberDates'
import s from './pass.module.css'

/** The card's stamp as it lands: what the page shows for a few seconds after the cashier presses. */
export interface Moment {
  id: number
  points: number
  /** where the line stood before this stamp */
  from: number
}

/** Keeps the screen on while the code is up, where the phone allows it. */
function useWake(on: boolean) {
  const [held, setHeld] = useState(false)
  useEffect(() => {
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void>; addEventListener: (e: 'release', f: () => void) => void }> } }
    if (!on || !nav.wakeLock) return
    let lock: Awaited<ReturnType<NonNullable<typeof nav.wakeLock>['request']>> | null = null
    let dead = false
    const ask = () => {
      if (document.visibilityState !== 'visible') return
      nav.wakeLock!
        .request('screen')
        .then((l) => {
          if (dead) return void l.release()
          lock = l
          setHeld(true)
          l.addEventListener('release', () => setHeld(false))
        })
        .catch(() => setHeld(false))
    }
    ask()
    document.addEventListener('visibilitychange', ask)
    return () => {
      dead = true
      document.removeEventListener('visibilitychange', ask)
      void lock?.release()
      setHeld(false)
    }
  }, [on])
  return held
}

const QR = ({ pass }: { pass: Pass }) => <span className={s.qrArt} dangerouslySetInnerHTML={{ __html: pass.qr }} />

/** «۴۸۲۹ ۱۷۳۶»: four and four, so a cashier can read it off in one breath. */
function Digits({ code }: { code: string }) {
  return (
    <span className={`num ${s.digits}`} dir="ltr" data-pass-code={code}>
      <span className="sr-only">{[...code].map((d) => toFaDigits(d)).join(' ')}</span>
      <span aria-hidden="true">{toFaDigits(code.slice(0, 4))}</span>
      <span aria-hidden="true">{toFaDigits(code.slice(4))}</span>
    </span>
  )
}

/** The card, and the slip under it with its permanent code for the till: the first thing on the page, always ready. */
export function PassPanel({ member, card, on, moment }: { member: MemberView; card: MemberCard; on: boolean; moment: Moment | null }) {
  const [flipped, setFlipped] = useState(false)
  const { pass } = card
  const wake = useWake(on)
  const st = card.standing
  useEffect(() => {
    if (moment) setFlipped(false)
  }, [moment])
  const nextName = st.next ? RANKS[st.next.tier]!.name : null
  return (
    <div className={s.pass}>
      <div className={s.cardSpot} data-stamped={moment ? '' : undefined}>
        <button type="button" className={s.flip} data-flipped={flipped || undefined} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={flipped ? 'برگرداندن کارت به رو' : 'برگرداندن کارت برای کد بزرگ'}>
          <span className={s.flipInner}>
            <span className={s.flipFace}>
              <CardFront tier={st.tier} name={member.name} no={card.no} seat={st.seat} seats={card.seats} hero sizes="(min-width: 1024px) 380px, (max-width: 560px) calc(100vw - 40px), 420px" />
            </span>
            <span className={s.flipBack}>
              {flipped && (
                <>
                  <span className={s.backQr}>
                    <QR pass={pass} />
                  </span>
                  <span className={s.backSide}>
                    <span className={s.label}>کد صندوق</span>
                    <Digits code={pass.code} />
                  </span>
                </>
              )}
            </span>
          </span>
        </button>
        {moment && (
          <span key={moment.id} className={s.imprint} dir="ltr" aria-hidden="true">
            +{fa(moment.points)}
          </span>
        )}
      </div>

      <section className={s.slip} aria-label="کد صندوق">
        <div className={s.slipCode} data-away={moment ? '' : undefined}>
          <span className={s.slipQr} aria-hidden="true">
            <QR pass={pass} />
          </span>
          <div className={s.slipWords}>
            <div className={s.slipHead}>
              <span className={s.label}>کد صندوق</span>
            </div>
            <Digits code={pass.code} />
            <p className={s.hint}>{wake ? 'به صندوق نشانش بده. تا این صفحه باز است گوشی خاموش نمی‌شود.' : 'به صندوق نشانش بده. این کد ثابت است و مال کارت توست.'}</p>
          </div>
        </div>
        {moment && (
          <div className={s.moment}>
            <span className={s.label}>مهر خورد</span>
            <b className={`display ${s.momentNum}`}>
              <span dir="ltr">
                +<Count value={moment.points} from={0} />
              </span>{' '}
              امتیاز
            </b>
            <Track value={st.next?.fraction ?? 1} from={moment.from} />
            <span className={s.hint}>{st.next && nextName ? `${fa(st.next.left)} امتیاز تا ${nextName}` : `${fa(st.held)} امتیاز در ${fa(card.windowDays)} روز اخیر`}</span>
          </div>
        )}
      </section>
    </div>
  )
}
