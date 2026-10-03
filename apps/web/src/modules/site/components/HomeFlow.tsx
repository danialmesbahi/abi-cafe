import { Children, isValidElement, type ReactElement, type ReactNode } from 'react'
import type { HomeSection } from '../sections'

type Slotted = ReactElement<{ 'data-slot'?: HomeSection }>

/**
 * The homepage below the harbour, in the order «صفحهٔ اول» chose. Each child names its
 * section with `data-slot`; the DOM follows the order, so reading and tab order do too.
 */
export function HomeFlow({ order, className, children }: { order: HomeSection[]; className?: string; children: ReactNode }) {
  const rank = (el: Slotted) => {
    const i = order.indexOf(el.props['data-slot']!)
    return i < 0 ? order.length : i
  }
  const sections = (Children.toArray(children).filter(isValidElement) as Slotted[]).sort((a, b) => rank(a) - rank(b))
  return <div className={className}>{sections}</div>
}
