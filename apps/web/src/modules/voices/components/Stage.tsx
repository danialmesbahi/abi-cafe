import styles from './stage.module.css'

/**
 * Where the recorder stands: nothing around it but its shadow, and a soft light behind it in the
 * colour of the tape's feeling (`tint`), brighter while it plays or records (`lit`).
 */
export function Stage({ lit = false, tint, children }: { lit?: boolean; tint?: string; children: React.ReactNode }) {
  return (
    <div className={styles.stage} data-lit={lit || undefined} style={tint ? ({ '--mood': tint } as React.CSSProperties) : undefined}>
      <span className={styles.glow} aria-hidden="true" />
      <div className={styles.on}>{children}</div>
    </div>
  )
}
