/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from 'react'
import s from './sea.module.css'

/** The class that sets everything inside it for the water: cream words, glass faces, cream when chosen. */
export const underwater = s.under
/** The sea's blues by day and by night, for a patch of it outside a `scene`. */
export const seaTones = s.tones

/**
 * The sea the surveys happen in. `depth` runs from 0 (just under the surface) to 1 (the deep): one
 * tall column of water slides up behind the page, so only a transform moves. The light that falls
 * through the surface stays near the top of the column and is left behind on the way down.
 */
export function Water({ depth = 0, still }: { depth?: number; still?: boolean }) {
  return (
    <div className={s.water} data-still={still || undefined} style={{ '--depth': depth } as CSSProperties} aria-hidden="true">
      <div className={s.column}>
        <i className={s.light} />
      </div>
    </div>
  )
}

/** A breath of bubbles: seven that rise once (give it a new `key` to breathe again). */
export function Bubbles() {
  return (
    <span className={s.bubbles} aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <i key={n} />
      ))}
    </span>
  )
}

/** The water's edge: two swells and the café's lenj riding between them. */
export function Waterline({ className }: { className?: string }) {
  return (
    <div className={className ? `${s.line} ${className}` : s.line} aria-hidden="true">
      <i className={s.swellBack} />
      <img className={s.lenj} src="/brand/hero/dhow.webp" alt="" width={450} height={350} decoding="async" />
      <i className={s.swell} />
    </div>
  )
}

/**
 * The surface: the harbour's sky with the page's words in it, the lenj on the water's edge,
 * whatever the guest starts from just under the water, and far below it the humpback's shadow, who
 * waits at the end of the dive. Stands on `Water`.
 */
export function Shore({ sky, children, leaving }: { sky: ReactNode; children: ReactNode; leaving?: boolean }) {
  return (
    <div className={s.shore} data-leaving={leaving || undefined} inert={leaving}>
      <div className={s.sky}>
        <img className={s.gulls} src="/brand/hero/gulls.webp" alt="" width={300} height={150} decoding="async" />
        <div className={s.copy}>{sky}</div>
        <Waterline />
      </div>
      <div className={`${s.below} ${s.under}`}>{children}</div>
      <img className={s.shadow} src="/brand/footer/whale-640.webp" alt="" width={640} height={269} loading="lazy" decoding="async" />
    </div>
  )
}
