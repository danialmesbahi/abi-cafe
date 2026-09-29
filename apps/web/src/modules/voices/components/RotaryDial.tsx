import styles from './recorder.module.css'

/**
 * The red rotary telephone from the café's palm corner, as an instrument:
 * ten finger holes around a dial; the ring fills as the 3-minute tape runs out,
 * and the holes glow with your voice level while recording.
 */
export function RotaryDial({ progress, level, active, size = 260, children }: { progress: number; level: number; active: boolean; size?: number; children: React.ReactNode }) {
  const R = 46
  const C = 2 * Math.PI * R
  return (
    <div className={styles.dial} style={{ width: size, height: size, '--level': level } as React.CSSProperties} data-active={active || undefined}>
      <svg viewBox="0 0 100 100" className={styles.dialSvg} aria-hidden="true">
        <circle cx="50" cy="50" r="48.5" className={styles.dialBase} />
        <circle cx="50" cy="50" r={R} className={styles.dialTrack} />
        <circle
          cx="50"
          cy="50"
          r={R}
          className={styles.dialProgress}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - Math.min(1, progress))}
          transform="rotate(-90 50 50)"
        />
        <g className={styles.holes}>
          {Array.from({ length: 10 }, (_, i) => {
            // Holes span ~300°, leaving the finger-stop gap at the bottom right, like a real dial.
            const a = ((-60 - i * 30) * Math.PI) / 180
            return <circle key={i} cx={(50 + 33 * Math.cos(a)).toFixed(2)} cy={(50 + 33 * Math.sin(a)).toFixed(2)} r="6" style={{ '--h': i } as React.CSSProperties} />
          })}
        </g>
        <path d="M78 74 L88 82" className={styles.stop} />
      </svg>
      <div className={styles.dialCenter}>{children}</div>
    </div>
  )
}
