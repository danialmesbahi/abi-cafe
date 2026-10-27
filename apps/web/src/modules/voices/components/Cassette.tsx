import styles from './cassette.module.css'

/**
 * A cassette tape, drawn in the house line (flat fills, navy ink, the site's print grain): a
 * shell in the voice's mood colour, a cream label written by its guest (title, name, their
 * photo), and two reels whose tape moves from one to the other as the voice plays. `blank` is
 * the unrecorded tape of the recorder, its label still empty.
 */
export function Cassette({
  shell,
  title,
  name,
  photo,
  playing = false,
  progress = 0,
  blank = false,
  side = 'A',
  className,
}: {
  shell: string
  title?: string
  name?: string
  photo?: string
  playing?: boolean
  progress?: number
  blank?: boolean
  side?: string
  className?: string
}) {
  const p = Math.max(0, Math.min(1, progress))
  // the tape on each spool: the left one empties as the right one fills
  const left = 9 + 13 * (1 - p)
  const right = 9 + 13 * p
  return (
    <div className={`${styles.cassette} ${className ?? ''}`} data-playing={playing || undefined} data-blank={blank || undefined} style={{ '--shell': shell } as React.CSSProperties}>
      <svg viewBox="0 0 320 200" className={styles.body} aria-hidden="true">
        <rect x="2.5" y="2.5" width="315" height="195" rx="16" className={styles.shell} />
        <path d="M78 197.5l16-34h132l16 34" className={styles.foot} />
        <circle cx="128" cy="184" r="5" className={styles.ink} />
        <circle cx="192" cy="184" r="5" className={styles.ink} />
        {[
          [14, 14],
          [306, 14],
          [14, 186],
          [306, 186],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="4.5" className={styles.screw} />
            <path d={`M${x! - 2.5} ${y}h5`} className={styles.slot} />
          </g>
        ))}
        <rect x="20" y="16" width="280" height="90" rx="8" className={styles.label} />
        <path d="M20 94h280" className={styles.stripe} />
        <path d="M20 99h280" className={styles.stripe} />
        {/* the tape window */}
        <rect x="72" y="113" width="176" height="46" rx="23" className={styles.window} />
        <circle cx="108" cy="136" r={left} className={styles.tape} />
        <circle cx="212" cy="136" r={right} className={styles.tape} />
        <path d={`M${108 - 4} ${136 + left - 1}L${212 + 4} ${136 + right - 1}`} className={styles.strand} />
        <g className={styles.reel} style={{ transformOrigin: '108px 136px' }}>
          <circle cx="108" cy="136" r="10" className={styles.hub} />
          <path d="M108 128v4M108 140v4M100 136h4M112 136h4" className={styles.teeth} />
        </g>
        <g className={styles.reel} style={{ transformOrigin: '212px 136px' }}>
          <circle cx="212" cy="136" r="10" className={styles.hub} />
          <path d="M212 128v4M212 140v4M204 136h4M216 136h4" className={styles.teeth} />
        </g>
      </svg>
      <div className={styles.labelText}>
        {blank ? (
          <span className={styles.blankLines} aria-hidden="true" />
        ) : (
          <>
            {photo && (
              <span className={styles.photo} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" draggable={false} loading="lazy" decoding="async" />
              </span>
            )}
            <span className={styles.words}>
              <span className={styles.title}>{title || 'صدایی از آبی'}</span>
              <span className={styles.name}>از {name || 'بی‌نام'}</span>
            </span>
          </>
        )}
        <span className={styles.side} aria-hidden="true">
          {side}
        </span>
      </div>
    </div>
  )
}
