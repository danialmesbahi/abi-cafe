/*
 * The gramophone's own icon set, shared by the full player and the mini player. Drawn on a
 * 24-unit grid with rounded corners and joins, like the site's other hand-inked marks.
 * Playback icons are never mirrored for RTL: a record turns one way, in every language.
 */

type IconProps = { size?: number }

export const PlayIcon = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    {/* nudged right: a triangle's optical centre sits left of its box's centre */}
    <path d="M8.6 5.2v13.6a1.1 1.1 0 0 0 1.7.92l10-6.8a1.1 1.1 0 0 0 0-1.84l-10-6.8a1.1 1.1 0 0 0-1.7.92z" fill="currentColor" />
  </svg>
)

export const PauseIcon = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <rect x="6" y="5" width="4.4" height="14" rx="1.6" fill="currentColor" />
    <rect x="13.6" y="5" width="4.4" height="14" rx="1.6" fill="currentColor" />
  </svg>
)

export const NextIcon = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M5 6.3v11.4a1 1 0 0 0 1.56.83l8.3-5.7a1 1 0 0 0 0-1.66l-8.3-5.7A1 1 0 0 0 5 6.3z" fill="currentColor" />
    <rect x="16.4" y="5.4" width="2.8" height="13.2" rx="1.4" fill="currentColor" />
  </svg>
)

export const PrevIcon = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <g transform="matrix(-1 0 0 1 24 0)">
      <path d="M5 6.3v11.4a1 1 0 0 0 1.56.83l8.3-5.7a1 1 0 0 0 0-1.66l-8.3-5.7A1 1 0 0 0 5 6.3z" fill="currentColor" />
      <rect x="16.4" y="5.4" width="2.8" height="13.2" rx="1.4" fill="currentColor" />
    </g>
  </svg>
)

export const CloseIcon = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)

/** Points toward the inline start in RTL (→), toward the previous sleeves of the crate. */
export const ChevronStart = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M9.5 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronEnd = ({ size = 24 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** The crate laid out on the counter: every sleeve at once. */
export const GridIcon = ({ size = 20 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <rect x="4" y="4" width="7" height="7" rx="1.8" fill="currentColor" />
    <rect x="13" y="4" width="7" height="7" rx="1.8" fill="currentColor" />
    <rect x="4" y="13" width="7" height="7" rx="1.8" fill="currentColor" />
    <rect x="13" y="13" width="7" height="7" rx="1.8" fill="currentColor" />
  </svg>
)

/** Back into one row of standing sleeves. */
export const RowIcon = ({ size = 20 }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <rect x="3" y="7" width="5" height="10" rx="1.4" fill="currentColor" />
    <rect x="9.5" y="7" width="5" height="10" rx="1.4" fill="currentColor" />
    <rect x="16" y="7" width="5" height="10" rx="1.4" fill="currentColor" opacity="0.5" />
  </svg>
)

/** Three bars that dance while a record plays (still when it is paused). */
export function Bars({ on, className }: { on: boolean; className?: string }) {
  return (
    <span className={className} data-on={on || undefined} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}
