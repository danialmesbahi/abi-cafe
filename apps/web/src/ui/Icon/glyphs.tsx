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
/** a line drawn across a filled shape (a bean's seam, a leaf's midrib): the page's colour by default,
 * so it reads as a cut; `--glyph-cut` gives it another */
const cut = { stroke: 'var(--glyph-cut, var(--paper, #fff))' } as const
/** a vein on a line glyph (a leaf's midrib): fainter than its outline; on a filled leaf `--glyph-cut`
 * turns it into a cut */
const vein = { stroke: 'var(--glyph-cut, currentColor)', opacity: 'var(--glyph-cut-opacity, 0.6)' } as const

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
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  keep: <path d="M7 4.5h10v15l-5-3.8-5 3.8z" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  repeat: <path d="M4.8 9.6a3.6 3.6 0 0 1 3.6-3.6h10.8m-3-3L19.2 6l-3 3M19.2 14.4a3.6 3.6 0 0 1-3.6 3.6H4.8m3 3L4.8 18l3-3" />,
  link: <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />,
  minus: <path d="M5 12h14" />,
  zoomIn: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5M10.5 8v5M8 10.5h5" />
    </>
  ),
  share: <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" />,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  external: <path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12.5h10L18 7M9 7V4h6v3" />,
  refresh: <path d="M5 9a7 7 0 0 1 12.5-3.5L19 7M19 3v4h-4M19 15a7 7 0 0 1-12.5 3.5L5 17M5 21v-4h4" />,
  logout: (
    <>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M9 8 5 12l4 4M5 12h10" />
    </>
  ),
  filter: (
    <>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2.2" />
      <circle cx="10" cy="17" r="2.2" />
    </>
  ),
  arrange: <path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4" />,
  grip: (
    <g {...solid}>
      <circle cx="9" cy="6" r="1.6" />
      <circle cx="15" cy="6" r="1.6" />
      <circle cx="9" cy="12" r="1.6" />
      <circle cx="15" cy="12" r="1.6" />
      <circle cx="9" cy="18" r="1.6" />
      <circle cx="15" cy="18" r="1.6" />
    </g>
  ),
  more: (
    <g {...solid}>
      <circle cx="12" cy="5.5" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="12" cy="18.5" r="1.8" />
    </g>
  ),
  addSquare: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M12 8.5v7M8.5 12h7" />
    </>
  ),
  /** the counter's side panel; its arrow (the last path) turns with the panel in CSS */
  panel: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
      <path d="M15 4.5v15" />
      <path d="M8 9.5 10.5 12 8 14.5" />
    </>
  ),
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
  arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
  arrowDown: <path d="M12 5v14m-6-6 6 6 6-6" />,
  arrowOut: <path d="M16.5 7.5l-9 9M7.5 8.5v8h8" />,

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
  rewind: <path {...solid} d="M11 6v12l-8-6zM20 6v12l-8-6z" />,
  forward: <path {...solid} d="M13 6v12l8-6zM4 6v12l8-6z" />,
  replay: <path {...solid} d="M12 5a7 7 0 1 1-6.6 4.7l1.9.6A5 5 0 1 0 12 7v3L7.5 6 12 2z" />,
  grid: (
    <g {...solid}>
      <rect x="4" y="4" width="7" height="7" rx="1.8" />
      <rect x="13" y="4" width="7" height="7" rx="1.8" />
      <rect x="4" y="13" width="7" height="7" rx="1.8" />
      <rect x="13" y="13" width="7" height="7" rx="1.8" />
    </g>
  ),

  /** the counter's home: its doors, four rooms in a square */
  doors: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  lines: <path d="M5 6h14M5 12h14M5 18h14" />,
  text: <path d="M5 6h14M5 12h14M5 18h9" />,
  columns: <path d="M4 5h4.5v14H4zM9.75 5h4.5v9h-4.5zM15.5 5H20v11h-4.5z" />,
  shelves: <path d="M4 7h16M4 12h16M4 17h16M8 7v10" />,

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
  person: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6" />
    </>
  ),
  lockPlus: (
    <>
      <rect x="3.5" y="10.5" width="13" height="9.5" rx="2.6" />
      <path d="M6.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M19.5 3.5v4M17.5 5.5h4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.6" />
    </>
  ),
  picture: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <circle cx="9.5" cy="10" r="1.6" />
      <path d="m5 17 4.5-4 3 2.5L16 12l3 3" />
    </>
  ),
  album: (
    <path {...solid} d="M7 3h11a3 3 0 0 1 3 3v11h-2V6a1 1 0 0 0-1-1H7zM3 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4M4 20h16" />
      <circle cx="10" cy="13" r="1.6" />
      <circle cx="15" cy="8" r="1.6" />
    </>
  ),
  signboard: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M9 20h6M12 16v4" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 21h8M12 17v4" />
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
    </>
  ),
  announce: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Z" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="3" y="14" width="4.5" height="6" rx="1.5" />
      <rect x="16.5" y="14" width="4.5" height="6" rx="1.5" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  music: (
    <>
      <path d="M9 18.5V6l10-2.5v12" />
      <circle {...solid} cx="6.5" cy="18.5" r="2.5" />
      <circle {...solid} cx="16.5" cy="15.5" r="2.5" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" />
      <path d="M9 8.5h6M9 12h6M9 15.5h3" />
    </>
  ),
  glass: (
    <>
      <path d="M6.5 4h11l-1.6 15.2a1.5 1.5 0 0 1-1.5 1.3H9.6a1.5 1.5 0 0 1-1.5-1.3z" />
      <path d="M7.4 10c1.6-.9 3.1-.9 4.6 0s3 .9 4.6 0" />
    </>
  ),
  hand: (
    <path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V4.8a1.5 1.5 0 0 1 3 0V12M14 11.5V6.3a1.5 1.5 0 0 1 3 0V14c0 3.6-2.4 6.5-5.6 6.5-2.3 0-3.6-1-4.9-3l-2-3.2a1.4 1.4 0 0 1 2.3-1.6L8 14" />
  ),
  warning: (
    <>
      <path d="M12 3.5 21 19.5H3z" />
      <path d="M12 9.5v4.5M12 16.8v.2" />
    </>
  ),
  send: <path d="M22 3 9.2 11.6M22 3l-7.5 18-3.3-8.1L3 9.5 22 3Z" />,
  chat: <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />,
  /** a heads-up: a "!" on a faint disc of its own colour */
  alert: (
    <>
      <circle cx="12" cy="12" r="10.5" fill="currentColor" opacity="0.18" stroke="none" />
      <path d="M12 6.6v6.6" />
      <circle {...solid} cx="12" cy="17.1" r="1.6" />
    </>
  ),
  /* ─── the menu: what a drink is like (the moods, the flavour map, the item card's tags) */
  /** hot: steam rising */
  steam: <path d="M8 18c-2.4-2.6 2.4-4.4 0-8M12 18c-2.4-2.6 2.4-4.4 0-8M16 18c-2.4-2.6 2.4-4.4 0-8" />,
  /** cold */
  snow: <path d="M12 2.4v19.2M3.72 7.2l16.56 9.6M3.72 16.8l16.56-9.6M9.6 4.2l2.4 2.4 2.4-2.4M9.6 19.8l2.4-2.4 2.4 2.4" />,
  /** warm or cold, either */
  half: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 3.6a8.4 8.4 0 0 1 0 16.8z" fill="currentColor" />
    </>
  ),
  /** a sugar cube: sweet (one per step on a scale) */
  sugar: (
    <>
      <rect x="5" y="7" width="11" height="11" rx="2" />
      <path d="M5 7l3-3h11v11l-3 3M16 7l3-3" />
    </>
  ),
  /** no sugar */
  noSugar: (
    <>
      <rect x="5" y="7" width="11" height="11" rx="2" />
      <path d="M5 7l3-3h11v11l-3 3M16 7l3-3M3.5 20.5l17-17" />
    </>
  ),
  /** vegetarian (its midrib in --glyph-cut where the leaf is filled) */
  leaf: (
    <>
      <path d="M5 19C5 10 10.5 5 19 5c0 8.5-5 14-14 14z" />
      <path d="M5 19l8-8" style={vein} />
    </>
  ),
  /** meat */
  drumstick: (
    <>
      <ellipse cx="14.5" cy="9.5" rx="5.5" ry="4.5" transform="rotate(-45 14.5 9.5)" />
      <path d="M10.5 13.5l-4.5 4.5" />
      <circle cx="5.2" cy="17" r="1.5" />
      <circle cx="7" cy="18.8" r="1.5" />
    </>
  ),
  /** a coffee bean, filled: strong (its seam in --glyph-cut) */
  bean: (
    <>
      <ellipse cx="12" cy="12" rx="6" ry="8.5" fill="currentColor" stroke="none" />
      <path d="M11 4.5c3 3-1.5 8 1.8 15" style={cut} />
    </>
  ),
  /** a bowl: how hungry */
  bowl: (
    <>
      <path d="M2 10h20a10 10 0 0 1-20 0z" fill="currentColor" />
      <path d="M9 6.8c-1.2-1.4 1.2-2.2 0-3.6M15 6.8c-1.2-1.4 1.2-2.2 0-3.6" />
    </>
  ),
  /** dairy */
  milk: <path d="M8.25 2.25h7.5v3.3l2.25 3.45v12.75H6V9l2.25-3.45zM6 12.75h12" />,
  /** nuts */
  nut: <path d="M12 3.75c4.5 0 7.5 3.6 7.5 8.4S15.9 21 12 21 4.5 16.95 4.5 12.15 7.5 3.75 12 3.75zM12 3.75v17.25" />,
  /** gluten */
  wheat: <path d="M12 21.75V7.5M12 12 8.25 9.3M12 12l3.75-2.7M12 16.5 8.25 13.8M12 16.5l3.75-2.7M12 7.5 9.9 4.8 12 2.25l2.1 2.55z" />,
  /** vegan */
  sprout: <path d="M12 21.75V12M12 12c0-4.5 3-7.5 8.25-7.5 0 5.1-3.6 7.5-8.25 7.5zM12 15c0-3.6-2.4-6-6.75-6 0 4.05 2.85 6 6.75 6z" />,
  /** from Bushehr */
  palm: <path d="M12 22.5V10.5M12 10.5C9 6 4.5 6 2.25 7.5M12 10.5c3-4.5 7.5-4.5 9.75-3M12 10.5C10.5 6 7.5 3 4.5 3M12 10.5c1.5-4.5 4.5-7.5 7.5-7.5" />,
  /** egg */
  egg: <path d="M12 2.25c4.2 0 7.5 6.45 7.5 11.4S16.2 21.75 12 21.75 4.5 18.6 4.5 13.65 7.8 2.25 12 2.25z" />,
  /** the meals: the sun on the horizon */
  mealBreakfast: <path d="M3.6 16.2h16.8M7.2 16.2a4.8 4.8 0 0 1 9.6 0M12 6v2.4M5.4 9l1.8 1.8M18.6 9l-1.8 1.8" />,
  /** a bowl */
  mealLunch: <path d="M4.2 12h15.6a7.8 5.4 0 0 1-15.6 0zM7.8 19.8h8.4M10.2 8.4c-0.9-1.2 0.9-1.8 0-3M13.8 8.4c-0.9-1.2 0.9-1.8 0-3" />,
  /** a cup, all day */
  mealAllDay: <path d="M5.4 10.2h10.8v3.6a4.8 4.8 0 0 1-4.8 4.8h-1.2a4.8 4.8 0 0 1-4.8-4.8zM16.2 11.4h1.2a1.8 1.8 0 0 1 0 3.6h-1.2M9 7.2c-0.9-1.2 0.9-1.8 0-3M12.6 7.2c-0.9-1.2 0.9-1.8 0-3" />,
  /** the moon over a plate */
  mealDinner: <path d="M16.2 12.6a4.8 4.8 0 0 1-6-6 4.8 4.8 0 1 0 6 6zM4.2 19.8h15.6M7.2 19.8c0-2.4 1.8-3.6 4.8-3.6s4.8 1.2 4.8 3.6" />,
  /** the tray */
  tray: (
    <>
      <ellipse cx="12" cy="15.75" rx="10.5" ry="3.75" />
      <path d="M6.75 13.5c0-3.75 2.25-6 5.25-6s5.25 2.25 5.25 6" />
    </>
  ),
  /** up or down, solid (a number that rose) */
  caret: <path {...solid} d="M12 5 20 17H4Z" />,
  /* ─── the guest card and the profile */
  stamp: <path d="M4.8 15.6h14.4M7.2 15.6c0-3.6 1.8-4.2 1.8-7.2a3 3 0 0 1 6 0c0 3 1.8 3.6 1.8 7.2M4.8 19.2h14.4" />,
  gamepad: <path d="M4.8 8.4h14.4v9.6H4.8zM9 11.4V15M7.2 13.2h3.6M15 12.6h.01M16.8 14.4h.01" />,
  card: <path d="M3 6.6h18v10.8H3zM3 10.8h18M6.6 14.4h3.6" />,
  bullets: <path d="M8.4 6h12M8.4 12h12M8.4 18h12M4.2 6h.01M4.2 12h.01M4.2 18h.01" />,
  /** a username: the "@" drawn as one line */
  at: (
    <>
      <circle cx="12" cy="12" r="3.6" />
      <path d="M15.6 12v1.4a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.3 6.7" />
    </>
  ),
  /** the camera's frame corners: scan a code */
  scan: <path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4M7 12h10" />,
  /* ─── day and night */
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
    </>
  ),
  moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />,
  /** the phone as a device (not a call): «مثل گوشی», the account's number */
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h0" />
    </>
  ),
  /* ─── the counter's room marks: each room's glyph on its key bow (KeyArt), its tile and the rail */
  roomToday: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  roomPrices: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M9 10.5c0-1.2 1.3-2 3-2s3 .8 3 2-1.3 1.6-3 1.6-3 .5-3 1.8 1.3 2 3 2 3-.8 3-2M12 7v1.5M12 15.5V17" />
    </>
  ),
  roomMenu: (
    <>
      <path d="M5 9h11v4a5.5 5.5 0 0 1-11 0z" />
      <path d="M16 10h1.5a2.3 2.3 0 0 1 0 4.6H15.6M8 4.5c-.8 1 .8 1.6 0 2.8M11.5 4.5c-.8 1 .8 1.6 0 2.8" />
    </>
  ),
  roomJournal: (
    <>
      <path d="M6 4h9l3 3v13H6z" />
      <path d="M9 10h6M9 13.5h6M9 17h4" />
    </>
  ),
  roomArt: (
    <>
      <rect x="4.5" y="5" width="15" height="14" rx="1" />
      <path d="M4.5 16l4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5" />
      <circle cx="15.5" cy="9" r="1.4" />
    </>
  ),
  roomEvents: (
    <>
      <rect x="4.5" y="6" width="15" height="13.5" rx="1.5" />
      <path d="M4.5 10h15M8.5 4v4M15.5 4v4M12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" />
    </>
  ),
  roomMusic: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 4a8 8 0 0 1 6.5 3.4" />
    </>
  ),
  roomHome: <path d="M4.5 11.5 12 5l7.5 6.5V19.5h-5v-5h-5v5h-5z" />,
  roomVoices: <path d="M3 12h2.5l2-5 3 11 3-14 3 10 1.5-3H21" />,
  roomPoints: (
    <>
      <path d="M12 3v11" />
      <path d="M7 21h10l-1-3H8z" />
      <path d="M8.5 7.5h7v4.5h-7z" />
    </>
  ),
  roomGuests: (
    <>
      <path d="M8 4.5V3.2h8v1.3" />
      <rect x="4" y="4.5" width="16" height="15.5" rx="2" />
      <circle cx="12" cy="10" r="2.3" />
      <path d="M7.8 16.8c.5-2.3 2.1-3.5 4.2-3.5s3.7 1.2 4.2 3.5" />
    </>
  ),
  roomTables: (
    <>
      <rect x="4.5" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="14" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="4.5" y="14" width="5.5" height="5.5" rx="1" />
      <path d="M14 14h2.2v2.2M19.5 14v.01M17.3 17.3h2.2v2.2M14 19.5h2.2" />
    </>
  ),
  roomSurveys: (
    <>
      <path d="M4.5 5.5h15v10h-9l-4.5 4v-4h-1.5z" />
      <path d="M8.5 10.5h7" />
    </>
  ),
  roomGames: (
    <>
      <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
      <path d="M14.5 8v1.6M14.5 11.2v1.6M14.5 14.4V16" />
    </>
  ),
  roomReports: <path d="M5 19.5V13M10 19.5V8.5M15 19.5v-6M20 19.5V5" />,
  roomSettings: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  roomShifts: <path d="M4 6h16v14H4zM8 4v4m8-4v4M4 10h16M7 14h5m1 3h4" />,
  roomAttendance: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
      <path d="m9.3 10.4 1.9 1.9 3.6-3.7" />
    </>
  ),
  roomNotes: (
    <>
      <path d="M6 4h9l3 3v5" />
      <path d="M6 4v16h6M9 9.5h5M9 13h3" />
      <path d="m14.5 20 .5-2.5 4.5-4.5 2 2-4.5 4.5-2.5.5z" />
    </>
  ),
  roomTasks: (
    <>
      <path d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v13.5l-3-2-3 2-3-2-3 2V6A1.5 1.5 0 0 1 7 4.5z" />
      <path d="m9 10 1.6 1.6L14.5 8M9.5 14.5h5" />
    </>
  ),
  roomStaff: (
    <>
      <circle cx="9" cy="9" r="2.6" />
      <circle cx="16" cy="10" r="2.1" />
      <path d="M4.5 18c.6-3 2.3-4.5 4.5-4.5s3.9 1.5 4.5 4.5M13.5 14c2.6-.6 4.6.4 5.5 3.5" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof glyphs
