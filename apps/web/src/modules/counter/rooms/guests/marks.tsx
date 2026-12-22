import { STATE_BY_KEY, type GuestState } from '@/modules/members/crm'
import { Fact, Facts } from '@/ui/Facts'
import styles from './guests.module.css'

/** A guest's state: its colour as a dot, always with its word (never colour alone). */
export function StateMark({ state, bare }: { state: GuestState; bare?: boolean }) {
  const s = STATE_BY_KEY[state]
  return (
    <span className={styles.mark} data-state={state} data-bare={bare || undefined} title={bare ? undefined : s.hint}>
      {s.label}
    </span>
  )
}

/** A guest's labels in a list: the first few, and how many more there are. */
export function TagWords({ tags, most = 8 }: { tags: string[]; most?: number }) {
  if (!tags.length) return null
  const more = tags.length - most
  return (
    <Facts label="برچسب‌ها" className={styles.tagWords}>
      {tags.slice(0, most).map((t) => (
        <Fact key={t} className={styles.tagWord}>
          {t}
        </Fact>
      ))}
      {more > 0 && <Fact className={styles.tagWord}>+{more.toLocaleString('fa-IR')}</Fact>}
    </Facts>
  )
}
