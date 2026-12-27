import type { CSSProperties, HTMLAttributes, Ref } from 'react'
import s from './sideDesk.module.css'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/**
 * A counter room with a side («امروز»'s frame): on a wide screen the side (the field, the day,
 * the keys) is one column that stays put and only the work beside it scrolls; on a phone the
 * side's parts join the page in the order the room gives them (CSS `order`), or stay one block
 * (`keep`). `side` is the side column's width (default `minmax(300px, 360px)`).
 * Today, the prices, the tapes, the numbers, the shop window, the signboard, the menu, the crate
 * and the points all stand in it.
 */
export function SideDesk({ side, className, style, ref, ...rest }: HTMLAttributes<HTMLDivElement> & { side?: string; ref?: Ref<HTMLDivElement> }) {
  return <div ref={ref} className={cx(s.desk, className)} style={side ? ({ '--side-w': side, ...style } as CSSProperties) : style} {...rest} />
}

/** The side of a `SideDesk`: held beside the work on a wide screen, scrolling on its own only if it is taller than the screen. */
export function DeskSide({ as: Tag = 'div', keep, className, ...rest }: HTMLAttributes<HTMLElement> & { as?: 'div' | 'aside'; keep?: boolean }) {
  return <Tag className={cx(s.side, className)} data-keep={keep || undefined} {...rest} />
}
