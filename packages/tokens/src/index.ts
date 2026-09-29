/**
 * Cafe Abi design tokens.
 *
 * Derived from the café's physical identity:
 *  - ink:      the deep indigo of the calligraphic «آبی» logo and the Instagram type
 *  - tile:     the steel blue of the tiled storefront lettering and the ceiling light frames
 *  - paper:    the warm cream of the printed menu
 *  - clay:     the terracotta of the printed menu headings / sunset stamp
 *  - saffron / vermilion: the portrait wall (yellow grounds) and the red rotary phone
 *  - palm:     the muted green of the palm painting
 * The CSS custom properties in tokens.css are the runtime source of truth; this
 * module mirrors them for TS consumers (OG images, QR/print generators, admin).
 */
export const color = {
  ink: '#1f2466',
  inkDeep: '#141845',
  tile: '#3f76a8',
  tileLight: '#5a8fb8',
  sky: '#8fb9d6',
  paper: '#f6efe4',
  paperDeep: '#ece1cf',
  bone: '#fbf8f2',
  clay: '#d9683f',
  clayDeep: '#b24f2b',
  saffron: '#e3b23c',
  vermilion: '#d23a2a',
  palm: '#4f6b58',
  walnut: '#7a4a2a',
  graphite: '#2b2a28',
} as const

export const font = {
  display: 'var(--font-display)',
  text: 'var(--font-text)',
  serif: 'var(--font-serif)',
} as const

export const motion = {
  /** A rubber stamp landing: fast in, slight overshoot. */
  stamp: 'cubic-bezier(.2, 1.4, .35, 1)',
  /** Paper sliding on a table: long, soft settle. */
  slide: 'cubic-bezier(.22, .9, .24, 1)',
  /** Light switching on: quick ease-out. */
  light: 'cubic-bezier(.1, .7, .2, 1)',
  fast: 160,
  base: 320,
  slow: 640,
} as const

export type ColorToken = keyof typeof color
