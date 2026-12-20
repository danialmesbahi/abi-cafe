import type { ReactNode } from 'react'

/*
 * The site's one icon set. Every glyph is drawn once, here, on a 24-unit grid, in the hand-inked
 * line of the café's other marks (round caps and joins, `currentColor`). Line glyphs take the
 * Icon's stroke; a glyph that is a solid shape says so with its own fill.
 *
 * Directions are physical (right, left, up, down), never start/end: a chevron that means
 * «next» points left in Persian and right in English, and the caller knows which it means.
 * Playback glyphs are never mirrored: a record turns one way in every language.
 *
 * Adding a glyph: draw it here once, give it a plain name, and use <Icon name="…" />.
 * Never paste an <svg> path into a component (tests/unit/components.test.ts guards this).
 */

const solid = { fill: 'currentColor', stroke: 'none' } as const

export const glyphs = {
  /* ─── actions */
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  undo: (
    <>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </>
  ),
  pen: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16z" />
      <path d="m13.5 6.5 4 4" />
    </>
  ),
  expand: <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />,
  print: (
    <>
      <path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2" />
      <path d="M7 14h10v6H7z" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  repeat: <path d="M4.8 9.6a3.6 3.6 0 0 1 3.6-3.6h10.8m-3-3L19.2 6l-3 3M19.2 14.4a3.6 3.6 0 0 1-3.6 3.6H4.8m3 3L4.8 18l3-3" />,
  link: <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />,
  locate: (
    <>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </>
  ),

  /* ─── direction */
  chevronRight: <path d="m9 6 6 6-6 6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronUp: <path d="m6 15 6-6 6 6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,

  /* ─── playback (solid, never mirrored) */
  play: (
    // nudged right: a triangle's optical centre sits left of its box's centre
    <path {...solid} d="M8.6 5.2v13.6a1.1 1.1 0 0 0 1.7.92l10-6.8a1.1 1.1 0 0 0 0-1.84l-10-6.8a1.1 1.1 0 0 0-1.7.92z" />
  ),
  pause: (
    <g {...solid}>
      <rect x="6" y="5" width="4.4" height="14" rx="1.6" />
      <rect x="13.6" y="5" width="4.4" height="14" rx="1.6" />
    </g>
  ),
  next: (
    <g {...solid}>
      <path d="M5 6.3v11.4a1 1 0 0 0 1.56.83l8.3-5.7a1 1 0 0 0 0-1.66l-8.3-5.7A1 1 0 0 0 5 6.3z" />
      <rect x="16.4" y="5.4" width="2.8" height="13.2" rx="1.4" />
    </g>
  ),
  prev: (
    <g {...solid} transform="matrix(-1 0 0 1 24 0)">
      <path d="M5 6.3v11.4a1 1 0 0 0 1.56.83l8.3-5.7a1 1 0 0 0 0-1.66l-8.3-5.7A1 1 0 0 0 5 6.3z" />
      <rect x="16.4" y="5.4" width="2.8" height="13.2" rx="1.4" />
    </g>
  ),
  grid: (
    <g {...solid}>
      <rect x="4" y="4" width="7" height="7" rx="1.8" />
      <rect x="13" y="4" width="7" height="7" rx="1.8" />
      <rect x="4" y="13" width="7" height="7" rx="1.8" />
      <rect x="13" y="13" width="7" height="7" rx="1.8" />
    </g>
  ),

  /* ─── things */
  star: <path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" />,
  qr: (
    <>
      <rect x="4.5" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="14" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="4.5" y="14" width="5.5" height="5.5" rx="1" />
      <path d="M14 14h2.2v2.2M19.5 14v.01M17.3 17.3h2.2v2.2M14 19.5h2.2" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  ticket: (
    <>
      <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
      <path d="M14.5 8v1.6M14.5 11.2v1.6M14.5 14.4V16" />
    </>
  ),
  note: (
    <>
      <path d="M6 4h9l3 3v13H6z" />
      <path d="M9 10h6M9 13.5h6M9 17h3.5" />
    </>
  ),
  task: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <path d="m8.5 12 2.4 2.4 4.6-5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="7.5" r="3" />
      <path d="M3.5 19v-1.5a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4V19M16 5a3 3 0 0 1 0 6m1 2.5a4 4 0 0 1 3.5 4V19" />
    </>
  ),
  personAdd: (
    <path d="M3 19.2v-1.2a3.6 3.6 0 0 1 3.6-3.6h4.8a3.6 3.6 0 0 1 3.6 3.6v1.2m3.6-12v7.2m-3.6-3.6h7.2M9 10.8a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" />
    </>
  ),
  quote: <path d="M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6" />,
  list: <path d="M5 4h14v16H5ZM9 9h6M9 13h6M9 17h3" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h0" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof glyphs
