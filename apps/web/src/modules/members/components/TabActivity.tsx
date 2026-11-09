'use client'

import type { MemberCard, TimelineItem } from '../card'
import { Section } from './ProfileParts'
import { relDay } from './memberDates'
import s from './profile.module.css'

const G: Record<TimelineItem['kind'], string> = {
  stamp: 'M4 13h12M6 13c0-3 1.5-3.5 1.5-6a2.5 2.5 0 0 1 5 0c0 2.5 1.5 3 1.5 6M4 16h12',
  voice: 'M10 3a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 5 0v-4A2.5 2.5 0 0 0 10 3zM5 9.5a5 5 0 0 0 10 0M10 14.5V17',
  game: 'M4 7h12v8H4zM7.5 9.5v3M6 11h3M12.5 10.5h.01M14 12h.01',
  rank: 'M10 3l2.2 4.5 4.8.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9L3 8.2l4.8-.7z',
}

/** Everything that happened on this card, newest first, in one list. */
export function TabActivity({ card }: { card: MemberCard }) {
  return (
    <div className={s.tabBody}>
      <Section title="فعالیت من">
        {card.timeline.length ? (
          <ol className={s.timeline}>
            {card.timeline.map((t) => (
              <li key={t.id} data-kind={t.kind}>
                <span className={s.mark} aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18">
                    <path d={G[t.kind]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className={s.rowText}>
                  <b>{t.title}</b>
                  {t.note && <small>{t.note}</small>}
                </span>
                <small className={s.when}>{relDay(t.day, card.today)}</small>
              </li>
            ))}
          </ol>
        ) : (
          <p className={s.empty}>هنوز چیزی این‌جا نیست. اولین مهر، صدا یا بازی که بیاید، این‌جا می‌نشیند.</p>
        )}
      </Section>
      <p className={s.meta}>نظرسنجی‌های آبی بی‌نام‌اند، برای همین این‌جا نمی‌آیند.</p>
    </div>
  )
}
