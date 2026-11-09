'use client'

/* eslint-disable @next/next/no-img-element */
import type { MemberView } from '@abi/contracts/members'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { MemberCard, Pass } from '../card'
import { RANKS } from '../ranks'
import { CardFront } from './CardFront'
import { CharacterFace } from './CharacterFace'
import { Count, ProfileSheet, Track } from './ProfileParts'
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
  useEffect(() => {
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } }
    if (!on || !nav.wakeLock) return
    let lock: { release: () => Promise<void> } | null = null
    let dead = false
    const ask = () => {
      if (document.visibilityState !== 'visible') return
      nav.wakeLock!
        .request('screen')
        .then((l) => {
          if (dead) return void l.release()
          lock = l
        })
        .catch(() => undefined)
    }
    ask()
    document.addEventListener('visibilitychange', ask)
    return () => {
      dead = true
      document.removeEventListener('visibilitychange', ask)
      void lock?.release()
    }
  }, [on])
}

/** «۴۸۲۹ ۱۷۳۶»: four and four, so a cashier can read it off in one breath. */
export function Digits({ code }: { code: string }) {
  return (
    <span className={`num ${s.digits}`} dir="ltr" data-pass-code={code}>
      <span className="sr-only">{[...code].map((d) => toFaDigits(d)).join(' ')}</span>
      <span aria-hidden="true">{toFaDigits(code.slice(0, 4))}</span>
      <span aria-hidden="true">{toFaDigits(code.slice(4))}</span>
    </span>
  )
}

function CodeSheet({ pass, onClose }: { pass: Pass; onClose: () => void }) {
  useWake(true)
  return (
    <ProfileSheet open title="کد کارت" onClose={onClose}>
      <div className={s.code}>
        <span className={s.qr} aria-hidden="true" dangerouslySetInnerHTML={{ __html: pass.qr }} />
        <Digits code={pass.code} />
        <p className={s.hint}>این را به صندوق نشان بده. تا این صفحه باز است گوشی خاموش نمی‌شود.</p>
      </div>
    </ProfileSheet>
  )
}

/** How much of the way to the next rank the points have come: the same number the sentence says. */
export const pointsShare = (card: MemberCard) => {
  const points = card.path.steps.find((x) => x.kind === 'points')
  return points ? Math.min(1, points.value / points.target) : 1
}

/** Where the guest stands, in one sentence anyone can read. */
function sentence(card: MemberCard): string {
  const st = card.standing
  const points = card.path.steps.find((x) => x.kind === 'points')
  if (st.seat != null) return `صندلی ${toFaDigits(st.seat)} از ${toFaDigits(card.seats)} میز نهنگ مال توست`
  if (st.next && points?.done) {
    const left = card.path.steps.filter((x) => !x.done && !x.soon).length
    return `امتیازت کافی است؛ ${toFaDigits(left)} کار تا ${RANKS[st.next.tier]!.name} مانده`
  }
  if (st.next && points) return st.total ? `${fa(points.value)} از ${fa(points.target)} امتیاز تا ${RANKS[st.next.tier]!.name}` : 'هنوز امتیازی نگرفته‌ای'
  return `${fa(st.held)} امتیاز داری؛ اول هر ماه ${fa(card.seats)} نفر نهنگ می‌شوند`
}

/** The card with the guest's face on it, where they stand, and the one thing to do at the till. */
export function Hero({ member, card, moment }: { member: MemberView; card: MemberCard; moment: Moment | null }) {
  const [codeOpen, setCodeOpen] = useState(false)
  const st = card.standing
  useEffect(() => {
    if (moment) setCodeOpen(false)
  }, [moment])
  const face = member.photo ? <img src={member.photo} alt="" /> : <CharacterFace slug={member.avatar} motion="full" size={72} />
  return (
    <div className={s.hero}>
      <div className={s.cardSpot} data-stamped={moment ? '' : undefined}>
        <CardFront tier={st.tier} name={member.name} no={card.no} seat={st.seat} seats={card.seats} hero face={face} sizes="(min-width: 1024px) 380px, (max-width: 560px) calc(100vw - 40px), 420px" />
        {moment && (
          <span key={moment.id} className={s.imprint} dir="ltr" aria-hidden="true">
            +{fa(moment.points)}
          </span>
        )}
      </div>
      <div className={s.where}>
        {moment ? (
          <div className={s.moment}>
            <span className={s.label}>مهر خورد</span>
            <b className={`display ${s.line}`}>
              <span dir="ltr">
                +<Count value={moment.points} from={0} />
              </span>{' '}
              امتیاز
            </b>
            <Track value={pointsShare(card)} from={moment.from} />
          </div>
        ) : (
          <p className={`display ${s.line}`}>{sentence(card)}</p>
        )}
      </div>
      <button type="button" className="btn" onClick={() => setCodeOpen(true)}>
        نشان دادن کد به صندوق
      </button>
      {codeOpen && <CodeSheet pass={card.pass} onClose={() => setCodeOpen(false)} />}
    </div>
  )
}
