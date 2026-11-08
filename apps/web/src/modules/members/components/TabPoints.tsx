'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { Skel } from '@/ui/Skeleton'
import type { LedgerLine, MemberCard } from '../card'
import { NAHANG, RANKS } from '../ranks'
import { Count, Section } from './ProfileParts'
import { clock, fa, onDay, relDay } from './memberDates'
import s from './profile.module.css'

const REASON: Record<string, string> = { order: 'خرید', correction: 'اصلاح صندوق', gift: 'هدیه آبی' }

/** The five cards in a row, the first at the start, with a marker where this guest stands on them. */
export function Ladder({ card }: { card: MemberCard }) {
  const st = card.standing
  // each rung sits at the middle of its fifth of the row
  const at = st.tier >= NAHANG ? (NAHANG + 0.5) / RANKS.length : (st.tier + 0.5 + (st.next?.fraction ?? 0)) / RANKS.length
  return (
    <div className={s.ladderBox}>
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
      <div className={s.rail} aria-hidden="true">
        <i style={{ inlineSize: `${Math.min(100, at * 100)}%` }} />
        <span className={s.you} style={{ insetInlineStart: `${Math.min(100, at * 100)}%` }}>
          تو
        </span>
      </div>
    </div>
  )
}

function keepLine(card: MemberCard, rank: string) {
  const k = card.keep
  if (k.kind === 'floor') return `${rank} پله اول است و از دست نمی‌رود.`
  if (k.kind === 'seat') return `صندلی‌ات تا ${onDay(k.until)} نگه داشته شده. اول ماه بعد میز از نو چیده می‌شود.`
  if (k.kind === 'safe') return `این ماه خیالت راحت: ${fa(k.over)} امتیاز بالاتر از خط ${rank} هستی.`
  if (k.kind === 'seen') return `این ماه خیالت راحت، چون این اواخر آمده‌ای. بعد از ${onDay(k.until)} دوباره نگاهش می‌کنیم.`
  return `تا ${onDay(k.by)} بیا تا ${rank} بمانی.`
}

function History({ first, months, today }: { first: MemberCard['ledger']; months: MemberCard['months']; today: string }) {
  const [lines, setLines] = useState<LedgerLine[]>(first.lines)
  const [more, setMore] = useState(first.more)
  const [page, setPage] = useState(1)
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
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
  if (!lines.length) return <p className={s.empty}>هنوز مهری نخورده. دفعه بعد کد کارتت را به صندوق نشان بده.</p>
  return (
    <div className={s.stackSm}>
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">روز</th>
            <th scope="col" data-wide="">
              ساعت
            </th>
            <th scope="col">بابت</th>
            <th scope="col" data-wide="">
              مبلغ
            </th>
            <th scope="col" data-wide="">
              صندوق
            </th>
            <th scope="col" className={s.tablePts}>
              امتیاز
            </th>
            <td data-narrow="" />
          </tr>
        </thead>
        {groups.map((g) => {
          const m = months.find((x) => x.key === g.key)
          const [, jm] = g.key.split('-').map(Number)
          return (
            <tbody key={g.key}>
              <tr className={s.monthRow}>
                <th scope="rowgroup" colSpan={7}>
                  <span className={s.monthName}>
                    {m?.name ?? JALALI_MONTHS[jm! - 1]} {m && toFaDigits(m.year)}
                  </span>
                  {m && (
                    <span className={s.monthSum}>
                      {fa(m.points)} امتیاز، {fa(m.stamps)} مهر
                    </span>
                  )}
                </th>
              </tr>
              {g.lines.map((l) => {
                const shown = open === l.id
                return [
                  <tr key={l.id} data-line="" data-open={shown || undefined}>
                    <td>{relDay(l.day, today)}</td>
                    <td data-wide="">{clock(l.at)}</td>
                    <td>{REASON[l.reason] ?? ''}</td>
                    <td data-wide="">{l.amount ? `${fa(l.amount)} تومان` : '—'}</td>
                    <td data-wide="">{l.staff || '—'}</td>
                    <td className={s.tablePts}>
                      <b className="num" dir="ltr">
                        {l.points > 0 ? '+' : ''}
                        {fa(l.points)}
                      </b>
                    </td>
                    <td data-narrow="">
                      <button type="button" className={s.more} aria-expanded={shown} aria-label={`جزئیات ${relDay(l.day, today)}`} onClick={() => setOpen(shown ? null : l.id)}>
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </td>
                  </tr>,
                  shown && (
                    <tr key={`${l.id}-d`} className={s.detailRow}>
                      <td colSpan={7}>
                        <dl className={s.detail}>
                          <div>
                            <dt>مبلغ</dt>
                            <dd>{l.amount ? `${fa(l.amount)} تومان` : '—'}</dd>
                          </div>
                          <div>
                            <dt>صندوق</dt>
                            <dd>{l.staff || '—'}</dd>
                          </div>
                          <div>
                            <dt>ساعت</dt>
                            <dd>{clock(l.at)}</dd>
                          </div>
                        </dl>
                      </td>
                    </tr>
                  ),
                ]
              })}
            </tbody>
          )
        })}
      </table>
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

export function TabPoints({ card, rank }: { card: MemberCard; rank: string }) {
  const st = card.standing
  const best = card.months.reduce<MemberCard['months'][number] | null>((b, m) => (!b || m.points > b.points ? m : b), null)
  return (
    <div className={s.tabBody}>
      <section className={s.card} aria-label="امتیاز">
        <dl className={s.stats} data-four="">
          <div>
            <dt>{fa(card.windowDays)} روز اخیر</dt>
            <dd className="display">
              <Count value={st.held} />
            </dd>
            <dd data-note="">رتبه با این حساب می‌شود</dd>
          </div>
          <div>
            <dt>همه امتیازها</dt>
            <dd className="display">
              <Count value={st.total} />
            </dd>
            <dd data-note="">از روز اول</dd>
          </div>
          <div>
            <dt>میانگین هر بار</dt>
            <dd className="display">{card.pace ? <Count value={card.pace.perVisit} /> : '—'}</dd>
            <dd data-note="">{card.pace ? 'امتیاز' : 'بعد از دو بار آمدن'}</dd>
          </div>
          <div>
            <dt>بهترین ماه</dt>
            <dd className="display">{best ? <Count value={best.points} /> : '—'}</dd>
            <dd data-note="">{best ? best.name : 'هنوز نه'}</dd>
          </div>
        </dl>
      </section>

      <Section title="پله‌های کارت">
        <Ladder card={card} />
        <div className={s.keep}>
          <div>
            <h3 className={s.h3}>این ماه چه چیزی {rank} را نگه می‌دارد</h3>
            <p className={s.meta}>{keepLine(card, rank)}</p>
          </div>
          <ul className={s.rules}>
            <li>هر {fa(card.rules.tomansPerPoint)} تومان خرید، یک امتیاز</li>
            <li>تا {fa(card.rules.dailyStamps)} مهر در روز</li>
            <li>رتبه از امتیاز {fa(card.rules.windowDays)} روز اخیر حساب می‌شود</li>
          </ul>
        </div>
      </Section>

      <Section title="تاریخچه">
        <History first={card.ledger} months={card.months} today={card.today} />
      </Section>
    </div>
  )
}
