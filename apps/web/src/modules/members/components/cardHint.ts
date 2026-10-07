import { MEMBER_HINT_COOKIE } from '@abi/contracts/members'

/** The signed-in guest's name and face, read from the readable twin of the sign-in cookie. */
export interface CardHint {
  n: string
  a: string
  p: string | null
}

export function readCardHint(): CardHint | null {
  const raw = document.cookie.split('; ').find((c) => c.startsWith(`${MEMBER_HINT_COOKIE}=`))
  if (!raw) return null
  try {
    let value = raw.slice(MEMBER_HINT_COOKIE.length + 1)
    for (let i = 0; i < 3 && !value.startsWith('{'); i++) value = decodeURIComponent(value)
    return JSON.parse(value) as CardHint
  } catch {
    return null
  }
}

/** Tell the header's stamp the card changed (signed in, renamed, signed out). */
export const CARD_EVENT = 'abi:card'
export const announceCard = () => window.dispatchEvent(new Event(CARD_EVENT))
