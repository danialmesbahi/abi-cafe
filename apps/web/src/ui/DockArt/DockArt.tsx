import s from './dockArt.module.css'

export type DockArtName = 'die' | 'bell' | 'tray'

/* a white die in three-quarter view, soft at every corner */
const DIE_OUTLINE = 'M13.7 3.9Q16 2.6 18.3 3.9L25.3 7.9Q27.6 9.2 27.6 11.8V20Q27.6 22.6 25.4 23.9L18.2 28.1Q16 29.4 13.8 28.1L6.6 23.9Q4.4 22.6 4.4 20V11.8Q4.4 9.2 6.7 7.9Z'

const ART: Record<DockArtName, React.ReactNode> = {
  /* the die of «تاس بنداز»: the lit top with its saffron pip, two sky sides with their pips */
  die: (
    <>
      <path d={DIE_OUTLINE} className={s.top} />
      <path d="M4.4 11.8Q4.4 9.2 6.7 10.5L16 15.8V26.8Q16 29.4 13.8 28.1L6.6 23.9Q4.4 22.6 4.4 20Z" className={s.left} />
      <path d="M16 15.8L25.3 10.5Q27.6 9.2 27.6 11.8V20Q27.6 22.6 25.4 23.9L18.2 28.1Q16 29.4 16 26.8Z" className={s.right} />
      <path d="M16 15.8L6.9 10.6M16 15.8L25.1 10.6M16 15.8V27" className={s.edge} />
      <path d={DIE_OUTLINE} className={s.rim} />
      <ellipse cx="16" cy="9.2" rx="2.8" ry="1.6" className={s.sun} />
      <g className={s.pips}>
        <circle cx="7.9" cy="15.2" r="1.8" />
        <circle cx="12.5" cy="23.2" r="1.8" />
        <circle cx="18.9" cy="17.5" r="1.7" />
        <circle cx="21.8" cy="19.2" r="1.7" />
        <circle cx="24.7" cy="20.9" r="1.7" />
      </g>
    </>
  ),
  /* the waiter's key: a counter bell */
  bell: (
    <>
      <path d="M3.6 23.4a12.4 3.9 0 0 0 24.8 0v2.1a12.4 3.9 0 0 1-24.8 0z" className={s.right} />
      <ellipse cx="16" cy="23.4" rx="12.4" ry="3.9" className={s.left} />
      <path d="M6.6 23.2C6.6 15.6 10.6 11 16 11s9.4 4.6 9.4 12.2c-2.6 1-5.7 1.5-9.4 1.5s-6.8-.5-9.4-1.5z" className={s.top} />
      <path d="M16 11c5.4 0 9.4 4.6 9.4 12.2-1.5.6-3.2 1-5 1.2C20.4 17.4 18.8 12.6 16 11z" className={s.right} />
      <path d="M10.1 18.6c.4-2.4 1.6-4.3 3.3-5.3" className={s.edge} />
      <path d="M6.6 23.2C6.6 15.6 10.6 11 16 11s9.4 4.6 9.4 12.2M3.6 23.4a12.4 3.9 0 0 0 24.8 0v2.1a12.4 3.9 0 0 1-24.8 0zM3.6 23.4a12.4 3.9 0 0 1 24.8 0" className={s.rim} />
      <path d="M16 11V8.6" className={s.rim} />
      <ellipse cx="16" cy="7.6" rx="3.3" ry="1.5" className={s.sun} />
      <ellipse cx="16" cy="7.6" rx="3.3" ry="1.5" className={s.rim} />
    </>
  ),
  /* «سینی من»: a round tray with a cup on it */
  tray: (
    <>
      <path d="M2.8 21.6a13.2 5 0 0 0 26.4 0v2.2a13.2 5 0 0 1-26.4 0z" className={s.right} />
      <ellipse cx="16" cy="21.6" rx="13.2" ry="5" className={s.top} />
      <ellipse cx="16" cy="21.6" rx="10.2" ry="3.6" className={s.left} />
      <path d="M10.8 11.4h9.4l-1.2 8a3.5 1.3 0 0 1-7 0z" className={s.top} />
      <path d="M16.6 11.4h3.6l-1.2 8a3.5 1.3 0 0 1-2.6 1.2z" className={s.right} />
      <path d="M20 13.4c2.6-.4 3.6 1 3.2 2.4-.4 1.4-2 2-3.8 1.8" className={s.rim} />
      <path d="M2.8 21.6a13.2 5 0 0 0 26.4 0v2.2a13.2 5 0 0 1-26.4 0zM2.8 21.6a13.2 5 0 0 1 26.4 0M10.8 11.4h9.4l-1.2 8a3.5 1.3 0 0 1-7 0z" className={s.rim} />
      <ellipse cx="15.5" cy="11.4" rx="4.7" ry="1.5" className={s.sun} />
      <ellipse cx="15.5" cy="11.4" rx="4.7" ry="1.5" className={s.rim} />
    </>
  ),
}

/**
 * The painted signs on the menu's thumb keys (the die, the waiter's bell, the tray): one set, in
 * three-quarter view, drawn in the die's colours so the keys at the thumb read as one family.
 * Decorative: the key around it carries the words.
 */
export function DockArt({ art, size = 28, className }: { art: DockArtName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={className ? `${s.art} ${className}` : s.art} data-dock-art={art}>
      {ART[art]}
    </svg>
  )
}
