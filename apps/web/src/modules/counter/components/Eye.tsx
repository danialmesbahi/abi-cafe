import styles from './counter.module.css'

/**
 * The show/hide eye: an almond eye whose iris is a coffee bean. Closed, the lid drops and the
 * lashes hang down; open, the lid lifts and the bean looks at you. Pure SVG + CSS transforms.
 */
export function Eye({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 32 24" width="28" height="21" className={styles.eye} data-open={open || undefined} aria-hidden="true">
      <g className={styles.eyeBall}>
        <path d="M2.5 12C6 6.5 10.5 4 16 4s10 2.5 13.5 8C26 17.5 21.5 20 16 20S6 17.5 2.5 12Z" fill="#fff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        {/* the coffee-bean iris */}
        <g className={styles.bean}>
          <ellipse cx="16" cy="12" rx="4.6" ry="5.6" fill="var(--walnut)" transform="rotate(-18 16 12)" />
          <path d="M14.4 7.6c2.6 2.2 0.6 6.6 3.2 8.8" fill="none" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </g>
      {/* the lid: closed it is a line with lashes */}
      <g className={styles.lid} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M2.5 11c4 4.5 8.5 6.5 13.5 6.5s9.5-2 13.5-6.5" />
        <path d="M8 15.6l-1.6 3M13 17.2l-.6 3.2M19 17.2l.6 3.2M24 15.6l1.6 3" />
      </g>
    </svg>
  )
}
