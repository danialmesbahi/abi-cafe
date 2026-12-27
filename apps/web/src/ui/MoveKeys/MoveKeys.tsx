import type { ReactNode } from 'react'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import s from './moveKeys.module.css'

/**
 * The one pair of keys that moves a thing in its list: up (earlier) and down (later), each a
 * night tile, shut at the ends. `name` is what moves, for the keys' spoken names; `words` shows
 * words instead of arrows (`['جلوتر', 'عقب‌تر']`). Anything after them (a ×, a trash key) rides in
 * the same row.
 */
export function MoveKeys({ name, first, last, onMove, words, small, className, children }: {
  name: string
  first: boolean
  last: boolean
  onMove: (delta: -1 | 1) => void
  words?: [string, string]
  small?: boolean
  className?: string
  children?: ReactNode
}) {
  const size = small ? 'small' : undefined
  return (
    <span className={className ? `${s.keys} ${className}` : s.keys}>
      <Button surface="staff" tile round={!words} size={size} disabled={first} onClick={() => onMove(-1)} aria-label={words ? undefined : `«${name}» یکی بالاتر`}>
        {words ? words[0] : <Icon name="chevronUp" size={18} stroke={2.2} />}
      </Button>
      <Button surface="staff" tile round={!words} size={size} disabled={last} onClick={() => onMove(1)} aria-label={words ? undefined : `«${name}» یکی پایین‌تر`}>
        {words ? words[1] : <Icon name="chevronDown" size={18} stroke={2.2} />}
      </Button>
      {children}
    </span>
  )
}
