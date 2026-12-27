'use client'

import { useEffect, useMemo, useState } from 'react'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { Icon, type IconName } from '@/ui/Icon'
import { Skel } from '@/ui/Skeleton'
import { Button } from '@/ui/Button'
import { Notice } from '@/ui/Notice'
import { Empty } from '@/ui/Empty'
import type { LedgerLine, MemberCard, TimelineItem } from '../card'
import { fa, relDay } from './memberDates'
import s from './profile.module.css'

/** each kind of line on the card's timeline, by its mark */
const KIND_ICON: Record<TimelineItem['kind'], IconName> = { stamp: 'stamp', voice: 'mic', game: 'gamepad', rank: 'star' }

const REASON: Record<string, string> = {
  order: 'خرید',
  correction: 'اصلاح صندوق',
  gift: 'هدیه آبی',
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
      const res = await fetch(`/api/public/members/ledger?page=${page + 1}`, {
        cache: 'no-store',
      })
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
  if (!lines.length) return <Empty line className={s.empty}>هنوز مهری نخورده. دفعه بعد کدت را به صندوق نشان بده.</Empty>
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
      {bad && <Notice tone="error">بقیه‌اش نیامد. دوباره امتحان کن.</Notice>}
      {more && (
        <Button variant="ghost" className={s.moreKey} disabled={busy} onClick={() => void next()}>
          {busy ? 'در حال آوردن…' : 'مهرهای قدیمی‌تر'}
        </Button>
      )}
    </div>
  )
}

/**
 * «دفتر کارت»: every stamp by month (older ones a page at a time), then everything else the card
 * has done: voices, games and its leagues. Each thing is said once.
 */
export function CardBook({ card }: { card: MemberCard }) {
  const rest = card.timeline.filter((t) => t.kind !== 'stamp')
  return (
    <div className={s.stack}>
      <section aria-label="مهرها" className={s.stackSm}>
        <h3 className={s.perkHead}>مهرها</h3>
        <History first={card.ledger} months={card.months} today={card.today} />
      </section>
      <section aria-label="صداها، بازی‌ها و لیگ‌ها" className={s.stackSm}>
        <h3 className={s.perkHead}>صداها، بازی‌ها و لیگ‌ها</h3>
        {rest.length ? (
          <ol className={s.timeline}>
            {rest.map((t) => (
              <li key={t.id} data-kind={t.kind}>
                <span className={s.mark}>
                  <Icon name={KIND_ICON[t.kind]} size={18} stroke={1.9} />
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
          <Empty line className={s.empty}>اولین صدایی که بگذاری یا بازی‌ای که با کارتت بکنی، این‌جا می‌نشیند.</Empty>
        )}
        <p className={s.meta}>این‌جا فقط صداها و بازی‌ها می‌آیند. پاسخ نظرسنجی‌ها هم با کارتت ثبت می‌شود.</p>
      </section>
    </div>
  )
}
