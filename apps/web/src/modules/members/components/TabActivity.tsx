'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { ActivityLine, MemberCard } from '../card'
import { Count, Section, Soon } from './ProfileParts'
import { dayOf, fa, relDay, weeksOf } from './memberDates'
import s from './profile.module.css'

/** Thirteen weeks in a row, Saturday on top, the oldest at the start: a dot for every day with a bill. */
function Rhythm({ card }: { card: MemberCard }) {
  const weeks = useMemo(() => weeksOf(card.today), [card.today])
  const days = useMemo(() => new Set(card.rhythm), [card.rhythm])
  return (
    <div className={s.rhythm} role="img" aria-label={`در ۱۳ هفته اخیر ${toFaDigits(card.rhythm.length)} روز به آبی آمده‌ای`}>
      {weeks.map((w) => (
        <span key={w[0]} className={s.week}>
          {w.map((d) => (
            <i key={d} data-on={days.has(d) || undefined} data-today={d === card.today || undefined} data-later={d > card.today || undefined} />
          ))}
        </span>
      ))}
    </div>
  )
}

function Tiles({ title, items, today, href, empty, cta }: { title: string; items: ActivityLine[]; today: string; href: string; empty: string; cta: string }) {
  return (
    <Section title={title}>
      {items.length ? (
        <ul className={s.tiles}>
          {items.map((i) => (
            <li key={i.id}>
              <Link href={href} className={`lift-card ${s.tile}`}>
                <b>{i.title}</b>
                <small>{relDay(dayOf(i.at), today)}</small>
                {i.note && <span className="eyebrow-chip">{i.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className={s.emptyBox}>
          <p className={s.empty}>{empty}</p>
          <Link href={href} className="btn btn--ghost">
            {cta}
          </Link>
        </div>
      )}
    </Section>
  )
}

export function TabActivity({ card }: { card: MemberCard }) {
  return (
    <div className={s.tabBody}>
      <Section title="آمدن‌هایت">
        <div className={s.pulseGrid}>
          <dl className={s.stats}>
            <div>
              <dt>این ماه</dt>
              <dd className="display">
                <Count value={card.visits.month} />
              </dd>
              <dd data-note="">بار</dd>
            </div>
            <div>
              <dt>پشت‌سرهم</dt>
              <dd className="display">
                <Count value={card.visits.streak} />
              </dd>
              <dd data-note="">هفته</dd>
            </div>
            <div>
              <dt>امسال</dt>
              <dd className="display">
                <Count value={card.visits.year} />
              </dd>
              <dd data-note="">بار</dd>
            </div>
          </dl>
          <div className={s.rhythmBox}>
            <Rhythm card={card} />
            <p className={s.meta}>{fa(card.rhythm.length)} روز در ۱۳ هفته اخیر</p>
          </div>
        </div>
      </Section>
      <Tiles title="صداهای من" items={card.voices} today={card.today} href="/voices" empty="هنوز با این کارت صدایی نگذاشته‌ای." cta="یک صدا بگذار" />
      <Tiles title="بازی‌ها" items={card.games} today={card.today} href="/games" empty="هنوز با این کارت بازی نکرده‌ای." cta="بازی‌های آبی" />
      <div className={s.soonRow}>
        <Soon title="نوشیدنی‌های محبوبت" line="وقتی سفارش‌ها اسم نوشیدنی داشته باشند." />
        <Soon title="آبی‌رپد" line="سال تو در آبی، در چند کارت." />
      </div>
      <p className={s.meta}>نظرسنجی‌های آبی بی‌نام‌اند، برای همین این‌جا فهرست نمی‌شوند.</p>
    </div>
  )
}
