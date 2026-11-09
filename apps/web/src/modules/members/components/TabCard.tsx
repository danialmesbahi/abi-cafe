'use client'

import Link from 'next/link'
import { toFaDigits } from '@/lib/persian'
import type { MemberCard } from '../card'
import { RANKS, type PathStep } from '../ranks'
import { Section, Track } from './ProfileParts'
import { fa, onDay } from './memberDates'
import s from './profile.module.css'

const UNIT: Partial<Record<PathStep['kind'], string>> = { weeks: 'هفته', games: 'بازی' }
const LEVEL = { low: 'کم', medium: 'متوسط', high: 'زیاد' }

/** One calm line about keeping the rank: never red, always with a date when there is one. */
function Risk({ card, rank }: { card: MemberCard; rank: string }) {
  const r = card.risk
  if (!r) return null
  const down = card.standing.tier > 0 ? RANKS[card.standing.tier - 1]!.name : ''
  const words = r.by ? `اگر تا ${onDay(r.by)} سر نزنی، به ${down} برمی‌گردی.` : r.level === 'low' ? `این ماه ${rank} برای تو امن است.` : `این ماه ${rank} می‌ماند، چون این اواخر آمده‌ای.`
  return (
    <p className={s.risk}>
      <span>{words}</span>
      <span className="eyebrow-chip">
        <i className={s.dot} data-level={r.level} aria-hidden="true" />
        احتمال افت: {LEVEL[r.level]}
      </span>
    </p>
  )
}

function stepTitle(step: PathStep, card: MemberCard) {
  if (step.kind !== 'points') return step.label!
  const st = card.standing
  if (step.done) return `${fa(step.target)} امتیاز ${RANKS[st.next!.tier]!.name}`
  return `${fa(st.next!.left)} امتیاز دیگر تا ${RANKS[st.next!.tier]!.name}`
}

function stepLine(step: PathStep, card: MemberCard) {
  if (step.done) return 'انجام شد.'
  if (step.kind === 'points') return card.pace ? `حدود ${fa(card.pace.visits)} بار دیگر که بیایی.` : 'هر بار خرید، کدت را به صندوق نشان بده.'
  if (step.soon) return 'به‌زودی می‌شود این را انجام داد؛ فعلا لازم نیست.'
  if (step.target > 1) return `${fa(step.value)} از ${fa(step.target)} ${UNIT[step.kind] ?? ''}`
  return ''
}

/** The road to the next rank: what to do now on top, every step in plain words. */
function Path({ card, onSettings }: { card: MemberCard; onSettings: () => void }) {
  const { path } = card
  const to = path.to != null ? RANKS[path.to]!.name : null
  const nowAt = path.steps.findIndex((x) => !x.done && !x.soon)
  return (
    <Section title={to ? `راه تا ${to}` : 'بالاترین پله'} side={to ? <span className="eyebrow-chip">{toFaDigits(path.percent)}٪</span> : undefined}>
      {!to && <p className={s.meta}>به بالاترین پله رسیده‌ای. میز نهنگ اول هر ماه از نو چیده می‌شود.</p>}
      <ol className={s.path}>
        {path.steps.map((step, i) => {
          const line = stepLine(step, card)
          return (
            <li key={step.kind} data-done={step.done || undefined} data-soon={step.soon || undefined} data-now={i === nowAt || undefined}>
              <span className={s.mark} aria-hidden="true">
                {step.done ? (
                  <svg viewBox="0 0 16 16" width="16" height="16">
                    <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  toFaDigits(i + 1)
                )}
              </span>
              <div className={s.stepBody}>
                {i === nowAt && <span className={s.nowTag}>قدم بعدی</span>}
                <b>{stepTitle(step, card)}</b>
                {line && <small>{line}</small>}
              </div>
              <div className={s.stepEnd}>
                {step.soon ? <span className="eyebrow-chip">به‌زودی</span> : step.reward && <span className="eyebrow-chip">{step.reward}</span>}
                {!step.done && step.kind === 'voice' && (
                  <Link href="/voices/record" className="btn btn--ghost btn--small">
                    بگذار
                  </Link>
                )}
                {!step.done && step.kind === 'games' && (
                  <Link href="/games" className="btn btn--ghost btn--small">
                    برو
                  </Link>
                )}
                {!step.done && step.kind === 'profile' && (
                  <button type="button" className="btn btn--ghost btn--small" onClick={onSettings}>
                    انتخاب
                  </button>
                )}
              </div>
              {!step.done && !step.soon && step.target > 1 && (
                <div className={s.stepTrack}>
                  <Track value={step.value / step.target} />
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <p className={s.meta}>{to ? `برای رسیدن به ${to} هم امتیاز لازم است و هم این کارها. درصد بالا هر دو را با هم حساب می‌کند.` : ''}</p>
    </Section>
  )
}

/** The first visit: what this card is for, in three steps. */
function Teach({ card }: { card: MemberCard }) {
  const steps = [
    { title: 'کدت را سر صندوق نشان بده', line: 'دکمه آبی زیر کارتت.' },
    { title: 'امتیاز بگیر', line: `هر ${fa(card.rules.tomansPerPoint)} تومان خرید، یک امتیاز.` },
    { title: 'کارتت بالا می‌رود', line: 'از موج تا نهنگ.' },
  ]
  return (
    <Section title="کارتت چطور کار می‌کند">
      <ol className={s.teach}>
        {steps.map((t, i) => (
          <li key={t.title}>
            <i className={s.mark} aria-hidden="true">
              {toFaDigits(i + 1)}
            </i>
            <span className={s.rowText}>
              <b>{t.title}</b>
              <small>{t.line}</small>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function TabCard({ card, rank, onSettings, onDropRead }: { card: MemberCard; rank: string; onSettings: () => void; onDropRead: (() => void) | null }) {
  const fresh = card.standing.total === 0 && !card.ledger.lines.length
  return (
    <div className={s.tabBody}>
      {onDropRead && (
        <div className={`notice ${s.kind}`}>
          <p>این مدت کمتر دیدیمت و کارتت {rank} شد. هر وقت برگردی، از همین‌جا ادامه می‌دهیم.</p>
          <button type="button" className="btn btn--ghost" onClick={onDropRead}>
            باشه
          </button>
        </div>
      )}
      {fresh && <Teach card={card} />}
      <Risk card={card} rank={rank} />
      <Path card={card} onSettings={onSettings} />
    </div>
  )
}
