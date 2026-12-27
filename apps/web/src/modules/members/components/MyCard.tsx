'use client'

import { useEffect, useState } from 'react'
import type { MemberView } from '@abi/contracts/members'
import { Icon } from '@/ui/Icon'
import { formatNumber, toFaDigits } from '@/lib/persian'
import { NavList, NavRow } from '@/ui/NavList'
import { Card } from '@/ui/Card'
import { LeagueSteps } from './LeagueSteps'
import type { ClubView, MemberCard } from '../card'
import { CardFront } from './CardFront'
import { Leagues } from './Leagues'
import { announceCard } from './cardHint'
import { ProfileForm } from './ProfileForm'
import { ProfileHome } from './ProfileHome'
import { ProfileSheet } from './ProfileParts'
import { SiteSettings } from './SiteSettings'
import type { Openable } from './openable'
import { useSignIn } from './useSignIn'
import s from './profile.module.css'

/** «کارت من»: signing in (number, code, a name) until there is a card, and the profile after that. */
export function MyCard({ initial, card, start, club }: { initial: MemberView | null; card: MemberCard | null; start: Openable | null; club: ClubView }) {
  const [member, setMember] = useState<MemberView | null>(initial)
  // an old card signing in on a new phone goes straight home, and is told so
  const [welcome, setWelcome] = useState(false)
  const turn = !member ? 'in' : !member.name ? 'name' : 'home'
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [turn])
  const done = (m: MemberView | null) => {
    setMember(m)
    announceCard()
  }
  if (!member)
    return (
      <SignIn
        club={club}
        onIn={(m) => {
          setWelcome(Boolean(m.name))
          done(m)
        }}
      />
    )
  if (!member.name)
    return (
      <Step at={2} title="اسمت روی کارت" lead="این اسم و این چهره روی کارتت می‌نشیند. بعدا هم از تنظیمات عوض می‌شود." club={club}>
        <ProfileForm member={member} onDone={done} />
      </Step>
    )
  return <ProfileHome member={member} initial={card} start={start} welcome={welcome} onSaved={done} onOut={() => done(null)} />
}

const STEPS = ['شماره', 'کد', 'اسم'] as const

/**
 * Signing in is one small sheet, one thing at a time: the card, the three named steps, one line
 * on what to do, the field and one key. Beside it (under it on a phone) what a card gives, on the
 * first step only, and two plain keys that need no card: the five leagues and the site's settings.
 */
function Step({ at, title, lead, club, children }: { at: 0 | 1 | 2; title: string; lead: React.ReactNode; club: ClubView; children: React.ReactNode }) {
  const [sheet, setSheet] = useState<'leagues' | 'site' | null>(null)
  return (
    <div className={s.signin}>
      <Card as="section" tone="paper" className={s.signinBox} aria-labelledby="signin-title">
        <span className={s.signinArt}>
          <CardFront tier={0} name="اسم تو" no={null} seat={null} seats={0} sizes="208px" />
        </span>
        <header className={s.signinHead}>
          <ol className={s.steps} aria-label={`مرحله ${toFaDigits(at + 1)} از ۳`}>
            {STEPS.map((name, i) => (
              <li key={name} data-done={i < at || undefined} aria-current={i === at ? 'step' : undefined}>
                <span aria-hidden="true">{toFaDigits(i + 1)}</span>
                {name}
              </li>
            ))}
          </ol>
          <h1 id="signin-title" className={`display ${s.title}`}>
            {title}
          </h1>
          <p className={s.fine}>{lead}</p>
        </header>
        {children}
      </Card>
      <aside className={s.signinAside} aria-label="کارت آبی و سایت">
        {at === 0 && (
          <Card as="ul" tone="paper" className={s.gives} aria-label="کارت آبی چه می‌دهد">
            <li>
              <Icon name="stamp" size={18} stroke={1.9} />
              <span>
                <b>صدف از هر خرید</b>
                <small>هر {formatNumber(club.rules.tomansPerPoint)} تومان یک صدف؛ کد را سر صندوق نشان بده.</small>
              </span>
            </li>
            <li>
              <Icon name="star" size={18} stroke={1.9} />
              <span>
                <b>پنج لیگ، از موج تا نهنگ</b>
                <small>با صدف‌ها بالا برو؛ هر لیگ مزیت و هدیه خودش را دارد.</small>
              </span>
            </li>
            <li>
              <Icon name="person" size={18} stroke={1.9} />
              <span>
                <b>بدون رمز</b>
                <small>فقط شماره موبایل و یک اسم.</small>
              </span>
            </li>
          </Card>
        )}
        <NavList label="بدون کارت هم">
          <NavRow art={<LeagueSteps at={0} />} name="پنج لیگ آبی" note="خط هر لیگ، مزیت‌ها و قاعده‌ها" onClick={() => setSheet('leagues')} />
          <NavRow art={<Icon name="sun" size={18} stroke={1.9} />} name="تنظیمات سایت" note="ظاهر روز و شب، روی همین گوشی" onClick={() => setSheet('site')} />
        </NavList>
      </aside>
      <ProfileSheet open={sheet === 'leagues'} title="پنج لیگ آبی" onClose={() => setSheet(null)}>
        <Leagues rules={club.rules} perks={club.perks} missions={club.missions} />
      </ProfileSheet>
      <SiteSettings open={sheet === 'site'} onClose={() => setSheet(null)} />
    </div>
  )
}

/** The number, then the code: the one sign-in form (useSignIn.tsx) on this page's own sheet. */
function SignIn({ onIn, club }: { onIn: (m: MemberView) => void; club: ClubView }) {
  const { step, sent, form } = useSignIn({ onIn })
  return step === 'phone' ? (
    <Step at={0} title="کارت آبی بگیر" lead="شماره موبایلت را بزن تا کد ورود را پیامک کنیم." club={club}>
      {form}
    </Step>
  ) : (
    <Step at={1} title="کد را بزن" lead={sent} club={club}>
      {form}
    </Step>
  )
}
