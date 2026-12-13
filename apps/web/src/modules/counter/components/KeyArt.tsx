import { color } from '@abi/tokens'
import { KEY_BY_NAME, type KeyName } from '@/modules/identity/keys'

/**
 * Bow colours: the café's inks from the site's tokens, drawn on brass (SVG fills, so plain hex).
 * The phone's red is only the voices' key; «vermilion» is the old name of the clay ink a person's tag
 * can still carry (the portraits' vermilion as an ink), «palm» now draws the runner's teal.
 */
export const INK_HEX: Record<string, string> = {
  sky: color.abi400,
  tile: color.abi600,
  ink: color.abi900,
  red: color.red,
  clay: color.brick,
  vermilion: color.brick,
  saffron: color.saffron,
  palm: color.siniz,
  cream: color.cream,
}

/** A person's tag on the night (face discs without a photo, the rail's dot): light enough for a navy initial. */
export const TAG_FACE: Record<string, string> = {
  sky: 'var(--lit-sky)',
  tile: 'var(--lit-tile)',
  cream: 'var(--cream)',
  vermilion: 'var(--lit-clay)',
  saffron: 'var(--lit-saffron)',
  palm: 'var(--lit-palm)',
}

/**
 * A room's mark: one per key, plus the rooms every member opens without one
 * («ورود و خروج»: a pin with a tick, the punch that only counts inside the café;
 * «یادداشت برای همکار»: a sheet with a pen on it).
 */
export type MarkName = KeyName | 'attendance' | 'notes'
const MARK_INK: Record<Exclude<MarkName, KeyName>, string> = { attendance: 'palm', notes: 'saffron' }
const inkOf = (name: MarkName) => (name in MARK_INK ? MARK_INK[name as keyof typeof MARK_INK] : KEY_BY_NAME[name as KeyName].ink)

/** A tiny glyph inside each key's bow (24×24 space, stroke = white). */
const GLYPH: Record<MarkName, React.ReactNode> = {
  today: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  prices: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M9 10.5c0-1.2 1.3-2 3-2s3 .8 3 2-1.3 1.6-3 1.6-3 .5-3 1.8 1.3 2 3 2 3-.8 3-2M12 7v1.5M12 15.5V17" />
    </>
  ),
  menu: (
    <>
      <path d="M5 9h11v4a5.5 5.5 0 0 1-11 0z" />
      <path d="M16 10h1.5a2.3 2.3 0 0 1 0 4.6H15.6M8 4.5c-.8 1 .8 1.6 0 2.8M11.5 4.5c-.8 1 .8 1.6 0 2.8" />
    </>
  ),
  journal: (
    <>
      <path d="M6 4h9l3 3v13H6z" />
      <path d="M9 10h6M9 13.5h6M9 17h4" />
    </>
  ),
  art: (
    <>
      <rect x="4.5" y="5" width="15" height="14" rx="1" />
      <path d="M4.5 16l4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5" />
      <circle cx="15.5" cy="9" r="1.4" />
    </>
  ),
  events: (
    <>
      <rect x="4.5" y="6" width="15" height="13.5" rx="1.5" />
      <path d="M4.5 10h15M8.5 4v4M15.5 4v4M12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" />
    </>
  ),
  music: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 4a8 8 0 0 1 6.5 3.4" />
    </>
  ),
  home: <path d="M4.5 11.5 12 5l7.5 6.5V19.5h-5v-5h-5v5h-5z" />,
  voices: <path d="M3 12h2.5l2-5 3 11 3-14 3 10 1.5-3H21" />,
  points: (
    <>
      <path d="M12 3v11" />
      <path d="M7 21h10l-1-3H8z" />
      <path d="M8.5 7.5h7v4.5h-7z" />
    </>
  ),
  tables: (
    <>
      <rect x="4.5" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="14" y="4.5" width="5.5" height="5.5" rx="1" />
      <rect x="4.5" y="14" width="5.5" height="5.5" rx="1" />
      <path d="M14 14h2.2v2.2M19.5 14v.01M17.3 17.3h2.2v2.2M14 19.5h2.2" />
    </>
  ),
  surveys: (
    <>
      <path d="M4.5 5.5h15v10h-9l-4.5 4v-4h-1.5z" />
      <path d="M8.5 10.5h7" />
    </>
  ),
  games: (
    <>
      <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
      <path d="M14.5 8v1.6M14.5 11.2v1.6M14.5 14.4V16" />
    </>
  ),
  reports: <path d="M5 19.5V13M10 19.5V8.5M15 19.5v-6M20 19.5V5" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  shifts: <path d="M4 6h16v14H4zM8 4v4m8-4v4M4 10h16M7 14h5m1 3h4" />,
  attendance: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
      <path d="m9.3 10.4 1.9 1.9 3.6-3.7" />
    </>
  ),
  notes: (
    <>
      <path d="M6 4h9l3 3v5" />
      <path d="M6 4v16h6M9 9.5h5M9 13h3" />
      <path d="m14.5 20 .5-2.5 4.5-4.5 2 2-4.5 4.5-2.5.5z" />
    </>
  ),
  tasks: (
    <>
      <path d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v13.5l-3-2-3 2-3-2-3 2V6A1.5 1.5 0 0 1 7 4.5z" />
      <path d="m9 10 1.6 1.6L14.5 8M9.5 14.5h5" />
    </>
  ),
  staff: (
    <>
      <circle cx="9" cy="9" r="2.6" />
      <circle cx="16" cy="10" r="2.1" />
      <path d="M4.5 18c.6-3 2.3-4.5 4.5-4.5s3.9 1.5 4.5 4.5M13.5 14c2.6-.6 4.6.4 5.5 3.5" />
    </>
  ),
}

/**
 * One key: a coloured bow with the key's glyph, a brass shank and its bit.
 * `held=false` draws it as an outline on the wall: the key you could be given.
 */
export function KeyArt({ name, held = true, size = 64, title }: { name: KeyName; held?: boolean; size?: number; title?: string }) {
  const k = KEY_BY_NAME[name]
  const bow = INK_HEX[k.ink] ?? INK_HEX.sky
  const brass = held ? color.saffron : 'none'
  const line = held ? color.abi900 : 'currentColor'
  return (
    <svg
      viewBox="0 0 96 40"
      width={size}
      height={(size * 40) / 96}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ overflow: 'visible' }}
    >
      {/* shank and bit */}
      <path
        d="M36 17.5h50a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H80v6h-5v-6h-4v4h-5v-4H36z"
        fill={brass}
        stroke={line}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeDasharray={held ? undefined : '3 3'}
      />
      {/* bow */}
      <circle cx="20" cy="20" r="17" fill={held ? bow : 'none'} stroke={line} strokeWidth="2.4" strokeDasharray={held ? undefined : '3 3'} />
      <circle cx="20" cy="20" r="12.5" fill="none" stroke={held ? 'rgb(255 255 255 / .35)' : 'none'} strokeWidth="1.2" />
      <g transform="translate(8 8)" fill="none" stroke={held ? (k.ink === 'saffron' ? color.abi900 : '#fff') : 'currentColor'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {GLYPH[name]}
      </g>
    </svg>
  )
}

/** Just the key's bow: its ink, its glyph. The small mark of a room in the side panel and the key-ring sheet. */
export function KeyBow({ name, size = 30 }: { name: MarkName; size?: number }) {
  const k = { ink: inkOf(name) }
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill={INK_HEX[k.ink] ?? INK_HEX.sky} />
      <circle cx="20" cy="20" r="14" fill="none" stroke="rgb(255 255 255 / .3)" strokeWidth="1" />
      <g transform="translate(8 8)" fill="none" stroke={k.ink === 'saffron' ? color.abi900 : '#fff'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {GLYPH[name]}
      </g>
    </svg>
  )
}

/** A room's glyph on its own, drawn in currentColor (24×24). */
export function KeyGlyph({ name, size = 24, strokeWidth = 1.9 }: { name: MarkName; size?: number; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPH[name]}
    </svg>
  )
}

/** The same inks, lifted to read on the night wall (icons, glows and hairlines on dark surfaces): the counter's --lit-* tokens. */
export const INK_LIGHT: Record<string, string> = {
  sky: 'var(--lit-sky)',
  tile: 'var(--lit-tile)',
  ink: 'var(--lit-ink)',
  red: 'var(--lit-red)',
  clay: 'var(--lit-clay)',
  vermilion: 'var(--lit-clay)',
  saffron: 'var(--lit-saffron)',
  palm: 'var(--lit-palm)',
  cream: 'var(--cream)',
}

/** A room's mark on the night wall: its glyph in its lifted ink, on a soft tile of the same ink. */
export function KeyChip({ name, className }: { name: MarkName; className?: string }) {
  const ink = INK_LIGHT[inkOf(name)] ?? INK_LIGHT.sky
  return (
    <span className={className} style={{ '--chip': ink } as React.CSSProperties} aria-hidden="true">
      <KeyGlyph name={name} size={22} strokeWidth={1.9} />
    </span>
  )
}
