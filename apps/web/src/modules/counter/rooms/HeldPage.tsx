import styles from './held.module.css'

/**
 * Wide screens: a room whose list runs under a held board (prices, menu) scrolls as one frame
 * as tall as the screen, so one swipe runs all the way down. Inside it, the page head goes
 * first, then the side column and the board float 19px below the top while the rows pass under
 * them to the screen's edge. Phones and tablets: it is not there (`display: contents`), the page
 * scrolls as ever.
 */
export function HeldPage({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.held} data-held-page="">
      {children}
    </div>
  )
}

/** back to the top of the room, whichever way it scrolls (the held frame, or the page) */
export function roomScrollTo(top: number) {
  scrollTo({ top })
  document.querySelector<HTMLElement>('[data-held-page]')?.scrollTo({ top })
}

/** where the room is scrolled to, to come back to it later */
export const roomScrollY = () => ({ page: scrollY, frame: document.querySelector<HTMLElement>('[data-held-page]')?.scrollTop ?? 0 })
export function roomScrollBack(y: { page: number; frame: number }) {
  scrollTo({ top: y.page })
  document.querySelector<HTMLElement>('[data-held-page]')?.scrollTo({ top: y.frame })
}
