'use client'

import { useRef, useState } from 'react'
import type { MemberView } from '@abi/contracts/members'
import type { IconName } from '@/ui/Icon'
import type { Ask, GuestReason } from '../gate'
import { announceCard } from './cardHint'
import { ProfileForm } from './ProfileForm'
import { ProfileSheet } from './ProfileParts'
import s from './profile.module.css'
import { useSignIn } from './useSignIn'

/** Why the guest is asked, in the words of what they were about to do. */
const WHY: Record<GuestReason, { icon: IconName; title: string; foot?: string }> = {
  voice: { icon: 'mic', title: 'برای گذاشتن صدا، وارد شو' },
  survey: { icon: 'note', title: 'برای جواب دادن، وارد شو' },
  call: { icon: 'hand', title: 'برای صدا زدن گارسون، وارد شو', foot: 'عجله داری؟ این پنجره را ببند و «کار خیلی فوری» را بزن؛ آن یکی ورود نمی‌خواهد.' },
  game: { icon: 'ticket', title: 'برای بازی، وارد شو' },
  comment: { icon: 'chat', title: 'برای نوشتن در دفتر یادبود، وارد شو' },
  like: { icon: 'heart', title: 'برای پسندیدن، وارد شو' },
  save: { icon: 'keep', title: 'برای نگه داشتن، وارد شو' },
  write: { icon: 'pen', title: 'برای نوشتن در مجله، وارد شو' },
}

/**
 * Signing in over the page the guest is on: the number, the code, and for a new guest a name; then
 * the sheet goes and what they pressed carries on. Short on purpose (it shares a phone's screen with
 * the keyboard): the card itself, its leagues and its face wait on «کارت من».
 */
export function SignInSheet({ open, ask, onDone }: { open: boolean; ask: Ask; onDone: (ok: boolean) => void }) {
  const [member, setMember] = useState<MemberView | null>(ask.member)
  const first = useRef<HTMLInputElement>(null)
  const { step, sent, form } = useSignIn({
    firstField: first,
    onClosed: () => onDone(true),
    onIn: (m) => {
      announceCard()
      if (m.name) onDone(true)
      else setMember(m)
    },
  })
  const why = WHY[ask.reason]
  const close = () => onDone(false)

  if (member)
    return (
      <ProfileSheet open={open} icon="person" title="اسمت چیه؟" lead="همین یک قدم مانده. چهره کارتت را هر وقت خواستی از «کارت من» انتخاب کن." focus={first} onClose={close}>
        <ProfileForm
          quick={first}
          member={member}
          onDone={() => {
            announceCard()
            onDone(true)
          }}
        />
      </ProfileSheet>
    )
  return (
    <ProfileSheet
      open={open}
      icon={step === 'phone' ? why.icon : 'phone'}
      title={step === 'phone' ? why.title : 'کد را بزن'}
      lead={step === 'phone' ? 'شماره موبایلت را بزن تا کد را پیامک کنیم. اگر کارت آبی نداری، همین‌جا ساخته می‌شود.' : sent}
      focus={first}
      onClose={close}
    >
      {form}
      {step === 'phone' && why.foot && <p className={s.small}>{why.foot}</p>}
    </ProfileSheet>
  )
}
