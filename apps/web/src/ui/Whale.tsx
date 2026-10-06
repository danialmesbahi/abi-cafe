/**
 * The café's humpback (the one hanging under the cobalt beams) as a small glyph: long flat head
 * with a few knobs, pale grooved throat, the long white-edged flipper, the fluke of the café's
 * whale-tail necklace raised behind, and a spout. The head points left, which is "forward" in a
 * right-to-left page. The fluke and the spout are tagged `data-part` so a surface can move them
 * (the fluke turns about its stock, at 36.8 10.4 in the viewBox). `ink` colours the back,
 * `belly` the throat and edges.
 */
export function Whale({ size = 34, ink = 'currentColor', belly = 'var(--cream)', className }: { size?: number; ink?: string; belly?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 26" width={size} height={(size * 26) / 44} aria-hidden="true">
      <g data-part="spout" fill="none" stroke={ink} strokeWidth="1" strokeLinecap="round">
        <path d="M7.4 9.4Q7 6.6 4.8 5.4Q3.6 4.8 3.8 3.6M7.8 9.4Q8.4 6.6 10.6 5.4Q11.8 4.8 11.6 3.6" />
        <circle cx="2.4" cy="6.4" r="0.6" fill={ink} stroke="none" />
        <circle cx="13" cy="6.4" r="0.6" fill={ink} stroke="none" />
      </g>
      <path data-part="fluke" d="M36.4 10.6Q34 8.6 33 4Q36 5.6 38 7.2Q40.4 5 43.6 5.2Q41.8 9.4 37.6 11Z" fill={ink} />
      <path d="M1.2 15.8Q2.4 11.8 9.4 10.6Q19.6 9.2 27.4 11.4Q31.8 12.4 36.6 9.6L37.6 10.8Q33.4 14.6 27 17.6Q17.6 21.8 9 20.6Q2.2 19.6 1.2 15.8Z" fill={ink} />
      <path d="M1.6 16.6Q6.6 20.2 14.6 20.3Q21.4 20 26.4 17.2Q18 18.6 10.4 18.2Q4.6 17.8 1.6 16.6Z" fill={belly} />
      <path d="M1.8 16Q6.8 16.8 12 15.8" fill="none" stroke={belly} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M24.6 11 27.2 9.4 27.8 11.6Z" fill={ink} />
      <path data-part="flipper" d="M12.4 18.2Q16.8 22.6 24.2 24.6Q20.6 20.6 16.4 17.8Z" fill={ink} stroke={belly} strokeWidth="0.7" strokeLinejoin="round" />
      <circle cx="10.2" cy="14.2" r="0.7" fill={belly} />
      <g fill={belly} opacity="0.85">
        <circle cx="3.4" cy="14.2" r="0.55" />
        <circle cx="5.2" cy="12.6" r="0.55" />
        <circle cx="7.2" cy="11.8" r="0.5" />
      </g>
    </svg>
  )
}
