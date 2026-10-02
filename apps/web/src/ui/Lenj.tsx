/**
 * The Bushehr lenj as a small glyph: lateen sail on a long slanted yard, a low hull with a
 * raised bow. The bow points left, which is "forward" in a right-to-left page.
 * `ink` colours the hull and lines, `sail` the canvas.
 */
export function Lenj({ size = 30, ink = 'currentColor', sail = 'var(--cream)', className }: { size?: number; ink?: string; sail?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 30" width={size} height={(size * 30) / 40} aria-hidden="true">
      <path d="M8 12.5 33 2.2Q30.5 12 23.5 19.2Q14 17.5 8 12.5Z" fill={sail} stroke={ink} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M6.2 13.4 34.6 1.5" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M22.5 7v12.6" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M34.6 1.5l3.8 1.2-3.3 1.6" fill={ink} />
      <path d="M1.8 18.6 7.6 25.6H31.4Q35.2 25.6 37.8 20.4L38.2 19.4Z" fill={ink} />
      <path d="M5.2 21.6H35" stroke={sail} strokeWidth="1" strokeLinecap="round" opacity="0.85" />
    </svg>
  )
}
