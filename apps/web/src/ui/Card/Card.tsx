import type { HTMLAttributes, Ref } from 'react'
import s from './card.module.css'

export type CardTone = 'night' | 'paper'
type Tag = 'div' | 'section' | 'article' | 'aside' | 'li' | 'ul' | 'ol' | 'figure' | 'p' | 'form' | 'details' | 'header' | 'nav' | 'span'

/** The card's face as a class, for an element that must carry it itself (a pressed card is a `Press`). */
export const cardClass = (tone: CardTone = 'night', className?: string) => (className ? `${s[tone]} ${className}` : s[tone])

/**
 * The one card: a raised box that holds a part of a page. `night` (default) is the counter's: a
 * shade lighter than the wall with a hairline edge. `paper` is the guest's: the raised paper with
 * its soft rule. What it holds and how it lays it out are the place's (`className`); its corner is
 * `--card-r`, its colours `--card-face`, `--card-edge`.
 */
export function Card({ as: El = 'div', tone = 'night', className, ref, ...rest }: HTMLAttributes<HTMLElement> & { as?: Tag; tone?: CardTone; ref?: Ref<HTMLElement> }) {
  const Any = El as 'div'
  return <Any ref={ref as Ref<HTMLDivElement>} className={cardClass(tone, className)} {...(rest as HTMLAttributes<HTMLDivElement>)} />
}
