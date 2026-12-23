/** The profile's line icons: one 20px grid, one stroke, the colour of the words around them. */
export const GLYPH = {
  stamp: 'M4 13h12M6 13c0-3 1.5-3.5 1.5-6a2.5 2.5 0 0 1 5 0c0 2.5 1.5 3 1.5 6M4 16h12',
  voice: 'M10 3a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 5 0v-4A2.5 2.5 0 0 0 10 3zM5 9.5a5 5 0 0 0 10 0M10 14.5V17',
  game: 'M4 7h12v8H4zM7.5 9.5v3M6 11h3M12.5 10.5h.01M14 12h.01',
  rank: 'M10 3l2.2 4.5 4.8.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9L3 8.2l4.8-.7z',
  road: 'M3 16h4v-4h4V8h4V4h2',
  face: 'M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4.5 17c.6-3.2 2.8-4.7 5.5-4.7s4.9 1.5 5.5 4.7',
  list: 'M7 5h10M7 10h10M7 15h10M3.5 5h.01M3.5 10h.01M3.5 15h.01',
  card: 'M2.5 5.5h15v9h-15zM2.5 9h15M5.5 12h3',
  sun: 'M10 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4',
  phone: 'M7 2.5h6a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zM9 15h2',
  out: 'M11.5 3.5h4v13h-4M8 6.5 4.5 10 8 13.5M4.5 10h8.5',
  lock: 'M5.5 9h9v8h-9zM7.5 9V6.5a2.5 2.5 0 0 1 5 0V9M10 12.5v1.5',
  gift: 'M3.5 8h13v3h-13zM4.5 11h11v6h-11zM10 8v9M10 8c-1.5-3-5-3-4.5-.5.3 1.5 4.5.5 4.5.5zM10 8c1.5-3 5-3 4.5-.5-.3 1.5-4.5.5-4.5.5z',
} as const
export type GlyphName = keyof typeof GLYPH

export function Glyph({ name, size = 18 }: { name: GlyphName; size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      <path d={GLYPH[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
