/**
 * Cafe Abi design tokens v2 ("آبی" first). tokens.css is the runtime source of truth;
 * this module mirrors it for TS consumers (OG images, QR/print generators, admin).
 */
export const color = {
  abi50: '#f1f6fb',
  abi100: '#e1ecf7',
  abi200: '#c3d9ef',
  abi300: '#98bfe2',
  abi400: '#6fa5d4',
  abi500: '#4d88c0',
  abi600: '#3a70a6',
  abi700: '#2b5690',
  abi800: '#223f73',
  abi900: '#1b2563',
  abi950: '#0e1238',
  cream: '#eaf1f9',
  paper: '#f8fafc',
  sand: '#ecf1f6',
  red: '#d8412f',
  redInk: '#b8321f',
  saffron: '#e6b43f',
  brass: '#85600a',
  palm: '#4c6b58',
  walnut: '#7a4a2a',
  brick: '#aa4a3a',
  siniz: '#1f7074',
} as const

export const motion = {
  stamp: 'cubic-bezier(.2, 1.4, .35, 1)',
  slide: 'cubic-bezier(.22, .9, .24, 1)',
  light: 'cubic-bezier(.1, .7, .2, 1)',
  fast: 160,
  base: 320,
  slow: 640,
} as const

export type ColorToken = keyof typeof color
