import type { CSSProperties } from 'react'
import s from './steam.module.css'

/**
 * Steam over something hot: the drink on its card and sheet, the cup on the menu's table, the
 * counter's banner. Decorative (aria-hidden); still under reduced motion. The caller places it
 * with `className`; without one it sits over a drink's picture, centred near its top.
 *
 * `look`: `rise` (default), three thin wisps that draw themselves upward; `curl`, soft blurred
 * curls that drift off a cup just served. `tall` stretches the wisps for a narrow, high spot.
 */
export function Steam({ look = 'rise', tall, className }: { look?: 'rise' | 'curl'; tall?: boolean; className?: string }) {
  const cls = `${s.steam} ${look === 'curl' ? s.curl : s.rise} ${className ?? s.over}`
  if (look === 'curl')
    return (
      <svg className={cls} viewBox="0 0 100 100" aria-hidden="true">
        <path d="M40 70c-8-10 10-14 2-26s8-16 4-24" />
        <path d="M56 74c-6-10 12-14 4-26s6-16 2-22" />
        <path d="M48 60c-6-8 8-12 2-20" />
      </svg>
    )
  const wisps = tall
    ? [14, 30, 46].map((x) => `M${x} 78 C ${x - 9} 62, ${x + 9} 48, ${x} 32 S ${x - 6} 12, ${x} 2`)
    : [18, 40, 62].map((x) => `M${x} 58 C ${x - 10} 44, ${x + 10} 34, ${x} 20 S ${x - 6} 6, ${x} 0`)
  return (
    <svg className={cls} viewBox={tall ? '0 0 60 80' : '0 0 80 60'} aria-hidden="true">
      {wisps.map((d, i) => (
        <path key={i} d={d} style={{ '--i': i } as CSSProperties} />
      ))}
    </svg>
  )
}
