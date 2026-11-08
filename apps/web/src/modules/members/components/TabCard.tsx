'use client'

import Image from 'next/image'
import { useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { MemberCard } from '../card'
import { NAHANG, RANKS, addDays } from '../ranks'
import { Count, Section, Soon, Track } from './ProfileParts'
import { Ladder } from './TabPoints'
import { fa, onDay, relDay } from './memberDates'
import s from './profile.module.css'

const REASON: Record<string, string> = { order: 'خرید', correction: 'اصلاح صندوق', gift: 'هدیه آبی' }

/** One line of what is next, in the guest's own terms: the next card, how far, how many visits. */
export function Goal({ card }: { card: MemberCard }) {
  const st = card.standing
  const target = st.next ? RANKS[st.next.tier]! : RANKS[NAHANG]!
  const seated = st.seat != null
  return (
    <section className={`${s.card} ${s.goal}`} aria-label="هدف بعدی">
      <span className={s.goalArt} data-tide-on="">
        <Image src={target.art} alt="" width={1200} height={800} sizes="(min-width: 1024px) 200px, 120px" />
      </span>
      <div className={s.goalWords}>
        {st.next ? (
          <>
            <span className="kicker">رتبه بعدی</span>
            <h2 className={`display ${s.goalTitle}`}>
              <Count value={st.next.left} /> امتیاز تا {target.name}
            </h2>
            <p className={s.meta}>{card.pace ? `حدود ${fa(card.pace.visits)} بار آمدن، با میانگین ${fa(card.pace.perVisit)} امتیاز هر بار` : 'بعد از دو بار آمدن می‌گوییم چند بار دیگر مانده.'}</p>
            <Track value={st.next.fraction} label={`راه تا ${target.name}`} />
          </>
        ) : seated ? (
          <>
            <span className="kicker">میز نهنگ</span>
            <h2 className={`display ${s.goalTitle}`}>
              صندلی {toFaDigits(st.seat!)} از {toFaDigits(card.seats)}
            </h2>
            <p className={s.meta}>میز اول هر ماه از نو چیده می‌شود.</p>
          </>
        ) : (
          <>
            <span className="kicker">میز نهنگ</span>
            <h2 className={`display ${s.goalTitle}`}>{fa(card.seats)} صندلی، اول هر ماه</h2>
            <p className={s.meta}>صندلی‌ها به پرامتیازترین کارت‌های عمق می‌رسد. {fa(st.held)} امتیاز در {fa(card.windowDays)} روز اخیر داری.</p>
          </>
        )}
      </div>
    </section>
  )
}

/** The first visit: what this card is for, in three steps, instead of a page of zeroes. */
export function Teach({ card }: { card: MemberCard }) {
  const steps = [
    { title: 'کد را سر صندوق نشان بده', line: 'همین شش رقم کنار کارتت، یا QR آن.' },
    { title: 'امتیاز بگیر', line: `هر ${fa(card.rules.tomansPerPoint)} تومان خرید، یک امتیاز.` },
    { title: 'کارتت بالا می‌رود', line: `با ${card.ladder[1]?.line.replace('از ', '') ?? ''}، کارتت مد می‌شود.` },
  ]
  return (
    <section className={s.card} aria-label="کارتت چطور کار می‌کند">
      <header className={s.cardHead}>
        <div>
          <span className="kicker">سه قدم تا اولین مهر</span>
          <h2 className={`display ${s.h2}`}>کارتت آماده است</h2>
        </div>
      </header>
      <ol className={s.teach}>
        {steps.map((t, i) => (
          <li key={t.title}>
            <i className={`display ${s.teachNo}`} aria-hidden="true">
              {toFaDigits(i + 1)}
            </i>
            <span className={s.rowText}>
              <b>{t.title}</b>
              <small>{t.line}</small>
            </span>
          </li>
        ))}
      </ol>
      <Ladder card={card} />
    </section>
  )
}

function PrintRow({ asked: was }: { asked: boolean }) {
  const [asked, setAsked] = useState(was)
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  async function ask() {
    setBusy(true)
    setBad(false)
    try {
      const res = await fetch('/api/public/members/print', { method: 'POST' })
      if (res.ok) setAsked(true)
      else setBad(true)
    } catch {
      setBad(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Section title="کارت چاپی">
      <p className={s.meta}>{asked ? 'درخواستت به صندوق رسید. آماده که شد، همان‌جا خبرت می‌کنند.' : 'اگر کارت را در دست می‌خواهی، به صندوق خبر می‌دهیم.'}</p>
      {bad && <p className="notice notice--error">نرسید. دوباره امتحان کن.</p>}
      <div className={s.keys}>
        <button type="button" className="btn btn--ghost" disabled={asked || busy} onClick={() => void ask()}>
          {asked ? 'درخواستت رسید' : 'کارت چاپی می‌خواهم'}
        </button>
      </div>
    </Section>
  )
}

export function TabCard({ card, rank, seenMore, onDropRead }: { card: MemberCard; rank: string; seenMore: () => void; onDropRead: (() => void) | null }) {
  const st = card.standing
  const fresh = st.total === 0 && !card.ledger.lines.length
  const last = card.ledger.lines[0]
  return (
    <div className={s.tabBody}>
      {onDropRead && (
        <div className={`notice ${s.kind}`}>
          <p>این مدت کمتر دیدیمت و کارتت {rank} شد. هر وقت برگردی، از همین‌جا با هم ادامه می‌دهیم.</p>
          <button type="button" className="btn btn--ghost" onClick={onDropRead}>
            باشه
          </button>
        </div>
      )}
      {st.drop && (
        <p className={`notice ${s.calm}`}>
          <i className={s.dot} aria-hidden="true" />
          تا {onDay(addDays(st.drop.on, -1))} بیا تا {rank} بمانی.
        </p>
      )}
      {fresh ? (
        <Teach card={card} />
      ) : (
        <>
          <Goal card={card} />
          <div className={s.twoUp}>
            <Section title={`${card.month.name} تو`}>
              <dl className={s.stats}>
                <div>
                  <dt>مهر</dt>
                  <dd className="display">
                    <Count value={card.month.stamps} />
                  </dd>
                </div>
                <div>
                  <dt>امتیاز</dt>
                  <dd className="display">
                    <Count value={card.month.points} />
                  </dd>
                </div>
                <div>
                  <dt>آخرین مهر</dt>
                  <dd className={s.statWord}>{last ? relDay(last.day, card.today) : 'هنوز نه'}</dd>
                </div>
              </dl>
            </Section>
            <Section
              title="مهرهای اخیر"
              side={
                <button type="button" className={`link-ink ${s.linkKey}`} onClick={seenMore}>
                  همه تاریخچه
                </button>
              }
            >
              <ol className={s.rows}>
                {card.ledger.lines.slice(0, 3).map((l) => (
                  <li key={l.id} className={s.recent}>
                    <span className={s.rowText}>
                      <b>{REASON[l.reason] ?? ''}</b>
                      <small>{relDay(l.day, card.today)}</small>
                    </span>
                    <b className="num" dir="ltr">
                      {l.points > 0 ? '+' : ''}
                      {fa(l.points)}
                    </b>
                  </li>
                ))}
              </ol>
            </Section>
          </div>
        </>
      )}
      <div className={s.twoUp}>
        <PrintRow asked={card.printAsked} />
        <Section title="کیف مزیت‌ها">
          <div className={s.soonList}>
            <Soon title={`مزیت‌های ${rank}`} line="آبی به‌زودی می‌نویسد." />
            <Soon title="باشگاه‌های آبی" line="هنوز چیزی این‌جا نیست." />
          </div>
        </Section>
      </div>
    </div>
  )
}
