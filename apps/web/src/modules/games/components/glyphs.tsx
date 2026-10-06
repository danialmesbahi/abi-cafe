import type { GameName } from '@abi/contracts/games'

/** Each game's little drawing on the shelf: navy ink, one warm accent. */
export function GameGlyph({ game }: { game: GameName }) {
  if (game === 'dooz')
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" fill="none" strokeLinecap="round">
        <path d="M18 8v32M30 8v32M8 18h32M8 30h32" stroke="currentColor" strokeWidth="2.6" />
        <path d="M10.5 10.5l5 5M15.5 10.5l-5 5M34.5 34.5l-5-5" stroke="currentColor" strokeWidth="2.8" />
        <circle cx="24" cy="24" r="3.4" stroke="var(--red-ink)" strokeWidth="2.6" />
        <circle cx="35" cy="13" r="3.4" stroke="var(--red-ink)" strokeWidth="2.6" />
      </svg>
    )
  if (game === 'mench')
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 6h10v13h13v10H29v13H19V29H6V19h13z" stroke="currentColor" strokeWidth="2.6" />
        <circle cx="24" cy="24" r="3.2" fill="var(--red-ink)" />
        <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        <circle cx="36" cy="36" r="2.6" fill="currentColor" />
      </svg>
    )
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" fill="none" strokeLinejoin="round">
      <rect x="6" y="8" width="36" height="32" rx="3" stroke="currentColor" strokeWidth="2.6" />
      <path d="M24 8v32" stroke="currentColor" strokeWidth="2" />
      <path d="M9 11l3 11 3-11M15 11l3 11 3-11M27 37l3-11 3 11M33 37l3-11 3 11" stroke="currentColor" strokeWidth="2" />
      <circle cx="13" cy="33" r="3" fill="var(--red-ink)" />
      <circle cx="35" cy="15" r="3" fill="currentColor" />
    </svg>
  )
}

/** دوز's marks, as if brushed on with the café's inks: navy crosses, red rings. */
export function MarkX() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M24 22c14 15 32 35 54 57" stroke="var(--abi-900)" strokeWidth="11" />
      <path d="M77 23C60 39 42 57 23 78" stroke="var(--abi-900)" strokeWidth="11" />
    </svg>
  )
}
export function MarkO() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M50 20c18-1 30 13 30 30 0 17-13 30-30 30S20 67 20 50c0-15 10-27 26-29.5" stroke="var(--red-ink)" strokeWidth="10.5" />
    </svg>
  )
}
