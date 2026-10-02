import styles from './chalknote.module.css'

/** The day's line, written on a little chalkboard (the same board the staff write it on). */
export function ChalkNote({ text }: { text: string }) {
  return (
    <p className={styles.note}>
      <span className={styles.label}>امروز در آبی</span>
      <span className={styles.text}>{text}</span>
    </p>
  )
}
