import type { CSSProperties } from 'react'

/**
 * The skeleton (global.css → «arrival»): the one look for anything on its way, on the site and in
 * the staff rooms. `pic` holds a picture's box (paper, a thin wave, a light passing over), `block`
 * a card or a panel, `line` a line of words. Give it the size the real thing will take, so nothing
 * moves when it lands. Pictures already in the page get the same look from SiteMotion instead.
 */
export function Skel({ kind = 'block', className, style, i }: { kind?: 'pic' | 'block' | 'line'; className?: string; style?: CSSProperties; i?: number }) {
  return <span className={`skel-${kind}${className ? ` ${className}` : ''}`} style={i == null ? style : ({ ...style, animationDelay: `${i * 90}ms` } as CSSProperties)} aria-hidden="true" />
}
