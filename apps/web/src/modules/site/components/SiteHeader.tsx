import { HeaderShell } from './HeaderShell'
import { SailNav } from './SailNav'
import styles from './chrome.module.css'

/** `hidden`: sections switched off in «موتورخانه» (their links leave the sail). */
export function SiteHeader({ hidden = [] }: { hidden?: string[] }) {
  return (
    <>
      <HeaderShell>
        <SailNav hidden={hidden} />
      </HeaderShell>
      <div className={styles.headerSpace} aria-hidden="true" />
    </>
  )
}
