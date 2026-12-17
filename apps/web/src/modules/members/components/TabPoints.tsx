'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { Skel } from '@/ui/Skeleton'
import type { LedgerLine, MemberCard } from '../card'
import { Count, Section } from './ProfileParts'
import { fa, relDay } from './memberDates'
import s from './profile.module.css'

const REASON: Record<string, string> = { order: 'خرید', correction: 'اصلاح صندوق', gift: 'هدیه آبی' }

/** The five cards in a row, and which one is yours. */
function Ladder({ card }: { card: MemberCard }) {
  return (
    <ol className={s.ladderRow}>
      {card.ladder.map((r) => (
        <li key={r.name} data-state={r.state} aria-current={r.state === 'now' ? 'step' : undefined}>
          <span className={s.rungArt} data-tide-on="">
            <Image src={r.art} alt="" width={1200} height={800} sizes="(min-width: 1024px) 150px, 20vw" />
          </span>
          <b>{r.name}</b>
          <small>{r.line}</small>
        </li>
      ))}
    </ol>
  )
}

function History({ first, months, today }: { first: MemberCard['ledger']; months: MemberCard['months']; today: string }) {
  const [lines, setLines] = useState<LedgerLine[]>(first.lines)
  const [more, setMore] = useState(first.more)
  const [page, setPage] = useState(1)
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  useEffect(() => {
    setLines(first.lines)
    setMore(first.more)
    setPage(1)
  }, [first])
  async function next() {
    setBusy(true)
    setBad(false)
    try {
      const res = await fetch(`/api/public/members/ledger?page=${page + 1}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('ledger')
      const b = (await res.json()) as MemberCard['ledger']
      setLines((l) => [...l, ...b.lines])
      setMore(b.more)
      setPage((p) => p + 1)
    } catch {
      setBad(true)
    } finally {
      setBusy(false)
    }
  }
  const groups = useMemo(() => {
    const out: { key: string; lines: LedgerLine[] }[] = []
    for (const l of lines) {
      const j = toJalali(l.day)
      const key = `${j.jy}-${j.jm}`
      if (out[out.length - 1]?.key !== key) out.push({ key, lines: [] })
      out[out.length - 1]!.lines.push(l)
    }
    return out
  }, [lines])
  if (!lines.length) return <p className={s.empty}>هنوز مهری نخورده. دفعه بعد کدت را به صندوق نشان بده.</p>
  return (
    <div className={s.stackSm}>
      {groups.map((g) => {
        const m = months.find((x) => x.key === g.key)
        const [, jm] = g.key.split('-').map(Number)
        return (
          <section key={g.key} aria-label={m?.name ?? JALALI_MONTHS[jm! - 1]}>
            <h3 className={s.monthRow}>
              <span>
                {m?.name ?? JALALI_MONTHS[jm! - 1]} {m && toFaDigits(m.year)}
              </span>
              {m && <span className={s.monthSum}>{fa(m.points)} صدف</span>}
            </h3>
            <ul className={s.rows}>
              {g.lines.map((l) => (
                <li key={l.id} className={s.ledger} data-line="">
                  <span className={s.rowText}>
                    <b>{REASON[l.reason] ?? ''}</b>
                    {l.note && <span className={s.lineNote}>«{l.note}»</span>}
                    <small>
                      {relDay(l.day, today)}
                      {l.amount ? ` • ${fa(l.amount)} تومان` : ''}
                    </small>
                  </span>
                  <b className="num" dir="ltr">
                    {l.points > 0 ? '+' : ''}
                    {fa(l.points)}
                  </b>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {busy && <Skel kind="line" className={s.lineWait} />}
      {bad && <p className="notice notice--error">بقیه‌اش نیامد. دوباره امتحان کن.</p>}
      {more && (
        <button type="button" className={`btn btn--ghost ${s.moreKey}`} disabled={busy} onClick={() => void next()}>
          {busy ? 'در حال آوردن…' : 'مهرهای قدیمی‌تر'}
        </button>
      )}
    </div>
  )
}

export function TabPoints({ card }: { card: MemberCard }) {
  const st = card.standing
  return (
    <div className={s.tabBody}>
      <section className={`${s.card} ${s.balance}`} aria-label="صدف">
        <p className={s.balanceNum}>
          <b className="display">
            <Count value={st.held} />
          </b>
          <span>صدف در {fa(card.windowDays)} روز اخیر</span>
        </p>
        <p className={s.meta}>
          هر {fa(card.rules.tomansPerPoint)} تومان خرید یک صدف است، تا {fa(card.rules.dailyStamps)} مهر در روز. رتبه‌ات با صدف‌های همین {fa(card.windowDays)} روز حساب می‌شود.
        </p>
      </section>
      <Section title="تاریخچه">
        <History first={card.ledger} months={card.months} today={card.today} />
      </Section>
      <Section title="پله‌های کارت">
        <Ladder card={card} />
      </Section>
    </div>
  )
}
