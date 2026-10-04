import { HeaderShell } from './HeaderShell'
import { SailNav } from './SailNav'
import styles from './chrome.module.css'

export function SiteHeader() {
  return (
    <>
      <HeaderShell>
        <SailNav />
      </HeaderShell>
      <div className={styles.headerSpace} aria-hidden="true" />
    </>
  )
}
