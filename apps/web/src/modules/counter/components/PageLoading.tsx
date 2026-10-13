import type { KeyName } from '@/modules/identity/keys'
import { ROOMS } from '../roomList'
import { RoomHead } from '../rooms/RoomHead'
import styles from './counter.module.css'

/**
 * A page on its way, inside the frame that stays put. Its own head (the way home, its mark,
 * its name) is drawn at once, exactly where the page will draw it; the body's outline only
 * fades in if the page takes a moment, so a quick page never flashes an empty box.
 */
export function PageLoading({ section, body = 'cards' }: { section: KeyName; body?: 'cards' | 'rows' }) {
  const room = ROOMS.find((r) => r.key === section)
  return (
    <div role="status">
      <span className="sr-only">یک لحظه…</span>
      {room && <RoomHead keyName={section} title={room.title} />}
      <SkeletonBody kind={body} />
    </div>
  )
}

export function SkeletonBody({ kind = 'cards' }: { kind?: 'cards' | 'rows' | 'home' | 'me' }) {
  // «من»: me and my account in one column, my sections beside them, as the page lays them out
  if (kind === 'me')
    return (
      <div className={`${styles.skel} ${styles.mePage}`} data-kind="me" aria-hidden="true">
        <div className={styles.meSide}>
          <span className={styles.skelMe} />
          <span className={styles.skelRow} />
        </div>
        <span className={styles.skelTall} />
      </div>
    )
  return (
    <div className={styles.skel} data-kind={kind} aria-hidden="true">
      {kind === 'home' && <span className={styles.skelBanner} />}
      <span className={styles.skelLine} />
      <div className={styles.skelGrid}>
        {Array.from({ length: kind === 'rows' ? 5 : 6 }, (_, i) => (
          <span key={i} className={styles.skelCard} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>
    </div>
  )
}
