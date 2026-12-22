'use client'

/* eslint-disable @next/next/no-img-element */
import type { MemberView } from '@abi/contracts/members'
import { useEffect, useState } from 'react'
import { Icon } from '@/ui/Icon'
import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Press } from '@/ui/Press'
import type { MemberCard, Pass } from '../card'
import { RANKS } from '../ranks'
import { CardFront } from './CardFront'
import { CharacterFace } from './CharacterFace'
import { Count, ProfileSheet } from './ProfileParts'
import { Waterline } from './Waterline'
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

function CodeSheet({ pass, gifts, onClose }: { pass: Pass; gifts: number; onClose: () => void }) {
  useWake(true)
  return (
    <ProfileSheet open title="کد کارت" onClose={onClose}>
      <div className={s.code}>
        <span className={s.qr} aria-hidden="true" dangerouslySetInnerHTML={{ __html: pass.qr }} />
        <Digits code={pass.code} />
        {gifts > 0 && <p className={s.giftHere}>{gifts > 1 ? `${toFaDigits(gifts)} هدیه هم منتظرت است` : 'یک هدیه هم منتظرت است'}؛ صندوق آن را می‌بیند.</p>}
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
    return `صدف‌هایت برای ${RANKS[st.next.tier]!.name} کافی است؛ ${toFaDigits(left)} کار مانده`
  }
  if (st.next) return st.total ? `${fa(st.next.left)} صدف تا لیگ ${RANKS[st.next.tier]!.name}` : 'اولین صدفت را از همین خرید بگیر'
  return `اول هر ماه ${fa(card.seats)} کارت پرصدف سر میز نهنگ می‌نشینند`
}

/**
 * The top of the guest's page: the card in the hand, under it the صدف that count (big), the lenj
 * on its way to the next league, one sentence, and the one key the till needs.
 */
export function Hero({ member, card, moment, explain = false }: { member: MemberView; card: MemberCard; moment: Moment | null; explain?: boolean }) {
  const [codeOpen, setCodeOpen] = useState(false)
  const st = card.standing
  useEffect(() => {
    if (moment) setCodeOpen(false)
  }, [moment])
  const face = member.photo ? <img src={member.photo} alt="" /> : <CharacterFace slug={member.avatar} motion="full" size={72} />
  const next = st.next ? RANKS[st.next.tier]!.name : null
  return (
    <div className={s.hero}>
      <div className={s.cardSpot} data-stamped={moment ? '' : undefined}>
        <CardFront tier={st.tier} name={member.name} no={card.no} seat={st.seat} seats={card.seats} hero face={face} sizes="(min-width: 1024px) 400px, (max-width: 560px) calc(100vw - 40px), 520px" />
        {moment && (
          <span key={moment.id} className={s.imprint} dir="ltr" aria-hidden="true">
            +{fa(moment.points)}
          </span>
        )}
      </div>
      <div className={s.purse}>
        <p className={s.held}>
          <b className="display">
            <Count value={st.held} />
          </b>
          <span>صدف</span>
        </p>
        <small className={s.heldNote}>
          صدف‌های {fa(card.windowDays)} روز اخیر؛ لیگت با همین‌ها حساب می‌شود.
          {explain && (
            <>
              {' '}
              <Press
                className={`link-ink ${s.whyKey}`}
                onClick={() => {
                  const to = document.getElementById('down')
                  to?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
                  to?.querySelector('h2')?.focus({ preventScroll: true })
                }}
              >
                چطور کم می‌شود؟
              </Press>
            </>
          )}
        </small>
        {next && <Waterline value={pointsShare(card)} from={moment?.from} label={`راه ${RANKS[st.tier]!.name} تا ${next}`} start={RANKS[st.tier]!.name} end={next} />}
        {moment ? (
          <p className={`${s.line} ${s.moment}`}>
            <span className={s.label}>مهر خورد</span>{' '}
            <b>
              <span dir="ltr">
                +<Count value={moment.points} from={0} />
              </span>{' '}
              صدف
            </b>
          </p>
        ) : (
          <p className={s.line}>{sentence(card)}</p>
        )}
      </div>
      <Button className={s.codeKey} onClick={() => setCodeOpen(true)}>
        <Icon name="qr" size={22} />
        نشان دادن کد به صندوق
      </Button>
      {codeOpen && <CodeSheet pass={card.pass} gifts={card.perks.waiting.length} onClose={() => setCodeOpen(false)} />}
    </div>
  )
}
