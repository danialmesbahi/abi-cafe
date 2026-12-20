import type { CSSProperties } from 'react'
import { glyphs, type IconName } from './glyphs'

export type { IconName }

/**
 * One of the site's icons (glyphs.tsx). Decorative by default (aria-hidden): the key or link it
 * sits in carries the words. Give `label` only when the icon alone is the content.
 * Without `size` it takes its box from CSS (a round key sizes its own icon).
 */
export function Icon({
  name,
  size,
  stroke = 2,
  filled,
  label,
  className,
  style,
}: {
  name: IconName
  /** px (or a CSS length such as '1em'); leave out to size it from CSS */
  size?: number | string
  /** line width on the 24-unit grid */
  stroke?: number
  /** fill a line glyph with its colour (a lit star, a solid handset) */
  filled?: boolean
  label?: string
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      data-icon={name}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {glyphs[name]}
    </svg>
  )
}
