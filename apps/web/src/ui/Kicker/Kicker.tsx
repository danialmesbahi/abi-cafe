import type { HTMLAttributes, ReactNode } from 'react'

/**
 * The small bold line over a title that says where you are («پیشنهاد امروز»، «گرامافون آبی»).
 * One for the whole site (./kicker.css): its ink is --kicker-ink (the section's colour by default),
 * so a section recolours it with that property and places it with a class. `chip`: the same words
 * on a little tinted pill («به‌زودی»). A `p` by default; `span` inside a line; `h2`/`h3` when the
 * kicker is itself the section's heading.
 */
export function Kicker({ as: Tag = 'p', chip, className, children, ...rest }: { as?: 'p' | 'span' | 'h2' | 'h3'; chip?: boolean; children: ReactNode } & HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={['kicker', chip && 'kicker--chip', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </Tag>
  )
}
