import type { HTMLAttributes, Ref } from 'react'
import s from './finder.module.css'

/**
 * A staff room's search strip (the menu desk, the crate, the prices, the booth, today): on a phone it
 * rides in a strip of the top bar's own glass, edge to edge, under the bar while the bar is there
 * and at the very top when the bar steps aside; on a wide screen it simply heads the side column.
 * It holds the SearchField and whatever sits with it (the meals, the lists, the tools).
 */
export function Finder({ className, ref, ...rest }: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return <div ref={ref} className={className ? `${s.finder} ${className}` : s.finder} {...rest} />
}
