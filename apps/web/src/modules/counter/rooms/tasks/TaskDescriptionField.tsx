import { useId } from 'react'
import { NOTE_DETAIL_MAX } from '@/modules/team/limits'
import { Textarea } from '@/ui/Field'
import styles from './tasks.module.css'

export function TaskDescriptionField({ value, onChange, autoFocus }: {
  value: string
  onChange: (value: string) => void
  autoFocus?: boolean
}) {
  const id = useId()
  return (
    <div className={`${styles.field} ${styles.description}`}>
      <div className={styles.descriptionHead}>
        <label htmlFor={id} className={styles.label}>توضیح</label>
        <small id={`${id}-hint`}>اختیاری</small>
      </div>
      <Textarea bare
        id={id}
        aria-describedby={`${id}-hint`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={NOTE_DETAIL_MAX}
        rows={2}
        autoFocus={autoFocus}
      />
    </div>
  )
}
