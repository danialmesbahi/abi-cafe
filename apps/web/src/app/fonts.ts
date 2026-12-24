import localFont from 'next/font/local'

/**
 * Self-hosted fonts (OFL, vendored in src/fonts): no Google dependency at build or
 * runtime, which matters for visitors and CI inside Iran.
 * Each script subset is its own family so the browser only downloads what a page uses.
 *
 *  Display : Lalezar: the chunky Persian display face the café already uses on Instagram.
 *  Text    : Vazirmatn: clear UI/body Persian with excellent digits.
 *  Serif   : Noto Naskh Arabic: long-form journal reading.
 */
export const displayFa = localFont({
  src: '../fonts/lalezar-arabic-400-normal.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-display-fa',
  preload: true,
  // no fallback here: it would come before the Latin half, and «!» and «.» in a headline would be
  // drawn in the phone's own thin font. The last resort is at the end of --font-display (global.css).
  adjustFontFallback: false,
})

export const displayLatin = localFont({
  src: '../fonts/lalezar-latin-400-normal.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-display-latin',
  preload: false,
})

export const textFa = localFont({
  src: '../fonts/vazirmatn-arabic-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-text-fa',
  preload: true,
  fallback: ['Tahoma', 'system-ui', 'sans-serif'],
})

export const textLatin = localFont({
  src: '../fonts/vazirmatn-latin-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-text-latin',
  preload: false,
})

export const serifFa = localFont({
  src: '../fonts/noto-naskh-arabic-arabic-wght-normal.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-serif-fa',
  preload: false,
  fallback: ['Georgia', 'serif'],
})

export const fontVariables = [displayFa, displayLatin, textFa, textLatin, serifFa].map((f) => f.variable).join(' ')
