import { color } from '@abi/tokens'
import { KEY_BY_NAME, type KeyName } from '@/modules/identity/keys'
import { Icon, glyphs, type IconName } from '@/ui/Icon'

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
/** Each room's glyph in the one icon set (ui/Icon, the «room…» marks). */
const ROOM_ICON: Record<MarkName, IconName> = {
  today: 'roomToday',
  prices: 'roomPrices',
  menu: 'roomMenu',
  journal: 'roomJournal',
  art: 'roomArt',
  events: 'roomEvents',
  music: 'roomMusic',
  home: 'roomHome',
  voices: 'roomVoices',
  points: 'roomPoints',
  guests: 'roomGuests',
  tables: 'roomTables',
  surveys: 'roomSurveys',
  games: 'roomGames',
  reports: 'roomReports',
  settings: 'roomSettings',
  shifts: 'roomShifts',
  attendance: 'roomAttendance',
  notes: 'roomNotes',
  tasks: 'roomTasks',
  staff: 'roomStaff',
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
        {glyphs[ROOM_ICON[name]]}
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
        {glyphs[ROOM_ICON[name]]}
      </g>
    </svg>
  )
}

/** A room's glyph on its own, drawn in currentColor (24×24). */
export function KeyGlyph({ name, size = 24, strokeWidth = 1.9 }: { name: MarkName; size?: number; strokeWidth?: number }) {
  return <Icon name={ROOM_ICON[name]} size={size} stroke={strokeWidth} />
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
