'use client'

import type { MemberCard } from '../card'
import { Glyph } from './glyphs'
import { Section } from './ProfileParts'
import { relDay } from './memberDates'
import s from './profile.module.css'

/** Everything that happened on this card, newest first, in one list. */
export function TabActivity({ card }: { card: MemberCard }) {
  return (
    <div className={s.tabBody}>
      <Section title="فعالیت من">
        {card.timeline.length ? (
          <ol className={s.timeline}>
            {card.timeline.map((t) => (
              <li key={t.id} data-kind={t.kind}>
                <span className={s.mark}>
                  <Glyph name={t.kind} />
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
