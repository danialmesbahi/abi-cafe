'use client'

/* eslint-disable @next/next/no-img-element */
import { PASS_WINDOW_S, type MemberView } from '@abi/contracts/members'
import { avatarSrc } from '@abi/contracts/games'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { jalaliDayMonth } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { Skel } from '@/ui/Skeleton'
import { NAHANG, RANKS } from '../ranks'
import type { LedgerLine, MemberCard, Pass } from '../card'
import { CardFront } from './CardFront'
import styles from './card.module.css'
import home from './cardHome.module.css'

const fa = (n: number) => n.toLocaleString('fa-IR')
const faMoney = fa
const sinceMonth = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', timeZone: 'Asia/Tehran' })
const sinceYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })
const lineDay = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' })
const REASON: Record<string, string> = { order: 'خرید', correction: 'اصلاح', gift: 'هدیه' }

/** The code on the card's back, fetched only while the back is showing and renewed as each minute turns. */
function usePass(on: boolean) {
  const [pass, setPass] = useState<Pass | null>(null)
  const [left, setLeft] = useState(PASS_WINDOW_S)
  const due = useRef(0)
  useEffect(() => {
    if (!on) return
    let dead = false
    let timer = 0
    async function pull() {
      try {
        const res = await fetch('/api/public/members/pass', { cache: 'no-store' })
        if (!res.ok || dead) return
        const p = (await res.json()) as Pass
        due.current = Date.now() + p.secondsLeft * 1000
        setPass(p)
        setLeft(p.secondsLeft)
      } catch {
        due.current = Date.now() + 5000
      }
    }
    const tick = () => {
      const s = Math.max(0, Math.ceil((due.current - Date.now()) / 1000))
      setLeft(s)
      if (s <= 0 && due.current) {
        due.current = Date.now() + 5000 // until the answer lands
        void pull()
      }
    }
    void pull()
    timer = window.setInterval(tick, 1000)
    return () => {
      dead = true
      clearInterval(timer)
    }
  }, [on])
  return { pass, left }
}

/**
 * The guest's own card: the metal of their rank, front and centre. A tap turns it over to the
 * code the cashier reads; under it, the points, the way to the next rank and the last stamps.
 */
export function CardHome({ member, initial, onEdit, onOut }: { member: MemberView; initial: MemberCard | null; onEdit: () => void; onOut: () => void }) {
  const [card, setCard] = useState(initial)
  const [flipped, setFlipped] = useState(false)
  const [tearing, setTearing] = useState(false)
  const [busy, setBusy] = useState(false)
  const { pass, left } = usePass(flipped)

  // a stamp lands while the phone is in the guest's pocket: read the card again when they come back
  useEffect(() => {
    const read = () =>
      fetch('/api/public/members/me', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((b: { card?: MemberCard } | null) => b?.card && setCard(b.card))
        .catch(() => undefined)
    if (!initial) void read()
    const seen = () => document.visibilityState === 'visible' && void read()
    document.addEventListener('visibilitychange', seen)
    return () => document.removeEventListener('visibilitychange', seen)
  }, [initial])

  async function leave(how: 'out' | 'tear') {
    setBusy(true)
    try {
      const res = how === 'out' ? await fetch('/api/public/members/logout', { method: 'POST' }) : await fetch('/api/public/members/me', { method: 'DELETE' })
      if (res.ok) onOut()
    } finally {
      setBusy(false)
    }
  }

  const s = card?.standing
  return (
    <div className={home.page}>
      <h1 className="sr-only">کارت آبی {member.name}</h1>
      <button type="button" className={home.flip} data-flipped={flipped || undefined} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={flipped ? 'برگرداندن کارت به رو' : 'نشان دادن کد کارت'}>
        <span className={home.inner}>
          <span className={home.face}>
            <CardFront tier={s?.tier ?? 0} name={member.name} no={card?.no ?? null} seat={s?.seat ?? null} seats={card?.seats ?? 0} hero sizes="(max-width: 560px) calc(100vw - 32px), 528px" />
          </span>
          <span className={home.back}>
            {flipped && (
              <>
                <span className={home.qr} aria-hidden="true">
                  {pass ? <span dangerouslySetInnerHTML={{ __html: pass.qr }} /> : <Skel kind="block" className={home.qrSkel} />}
                </span>
                <span className={home.codeSide}>
                  <span className={home.codeLabel}>کد کارت</span>
                  <span className={home.code} dir="ltr" aria-live="polite">
                    {pass ? toFaDigits(pass.code) : '••••••'}
                  </span>
                  <span className={home.timer} aria-hidden="true">
                    <i style={{ inlineSize: `${(left / PASS_WINDOW_S) * 100}%` }} />
                  </span>
                  <span className={home.codeHint}>به صندوق نشانش بده. هر دقیقه عوض می‌شود.</span>
                </span>
              </>
            )}
          </span>
        </span>
      </button>
      <p className={home.tapHint}>{flipped ? 'برای برگشتن ضربه بزن' : 'برای دیدن کد کارت ضربه بزن'}</p>

      <section className={home.points} aria-label="امتیاز">
        {s ? (
          <>
            {s.total ? (
              <p className={home.total}>
                <b className={`display ${home.totalNum}`}>{fa(s.total)}</b> امتیاز
              </p>
            ) : (
              <p className={home.total}>هنوز امتیازی نگرفته‌ای.</p>
            )}
            {s.next && (
              <div className={home.way}>
                <span className={home.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.next.fraction * 100)} aria-label={`راه تا ${RANKS[s.next.tier]!.name}`}>
                  <i style={{ inlineSize: `${s.next.fraction * 100}%` }} />
                </span>
                <span className={home.left}>
                  {fa(s.next.left)} امتیاز تا «{RANKS[s.next.tier]!.name}»
                </span>
              </div>
            )}
            {!s.next && s.tier < NAHANG && <p className={home.left}>«نهنگ» فقط {fa(card!.seats)} صندلی دارد و اول هر ماه چیده می‌شود.</p>}
            {s.drop && <p className={home.warn}>اگر تا {toFaDigits(jalaliDayMonth(s.drop.on))} سری به آبی نزنی، کارتت یک پله پایین می‌آید.</p>}
          </>
        ) : (
          <Skel kind="block" className={home.pointsSkel} />
        )}
      </section>

      {card && (
        <section className={home.ledger} aria-labelledby="ledger-h">
          <h2 id="ledger-h" className="display">
            مهرهای اخیر
          </h2>
          {card.lines.length ? (
            <ol>
              {card.lines.map((l: LedgerLine) => (
                <li key={l.id}>
                  <span className={home.lineDay}>{lineDay.format(new Date(l.at))}</span>
                  <span className={home.lineWhy}>
                    {REASON[l.reason] ?? ''}
                    {l.amount ? ` ${faMoney(l.amount)} تومان` : ''}
                  </span>
                  <b className={home.linePts} data-minus={l.points < 0 || undefined} dir="ltr">
                    {l.points > 0 ? '+' : ''}
                    {fa(l.points)}
                  </b>
                </li>
              ))}
            </ol>
          ) : (
            <p className={home.noLines}>هنوز مهری نخورده. دفعه بعد کد کارتت را به صندوق نشان بده.</p>
          )}
        </section>
      )}

      <section className={styles.perks} aria-labelledby="perks-h">
        <h2 id="perks-h" className="display">
          کارت به چه کار می‌آید
        </h2>
        <ul>
          <li>
            <Link href="/voices" className="link-ink">
              صداها
            </Link>
            : اسم و چهره‌ات زیر صدایی که می‌گذاری.
          </li>
          <li>
            <Link href="/games" className="link-ink">
              بازی‌های آبی
            </Link>
            : سر میز با اسم خودت.
          </li>
        </ul>
      </section>

      <div className={styles.cardKeys}>
        <div className={home.owner}>
          <img src={member.photo ?? avatarSrc(member.avatar)} alt="" width={48} height={48} loading="lazy" data-photo={member.photo ? '' : undefined} />
          <span>
            <b>{member.name}</b>
            <small>
              از {sinceMonth.format(new Date(member.since))} {sinceYear.format(new Date(member.since))}
            </small>
          </span>
        </div>
        <button className="btn" type="button" onClick={onEdit}>
          عوض کردن اسم و چهره
        </button>
        <button className="btn btn--ghost" type="button" disabled={busy} onClick={() => void leave('out')}>
          خروج از این گوشی
        </button>
        {tearing ? (
          <div className={styles.tear} role="group" aria-label="پاره کردن کارت">
            <p>کارت، شماره، عکس و امتیازهایت پاک می‌شود. صداهایت می‌مانند، بی‌نام.</p>
            <button className="btn btn--red" type="button" disabled={busy} onClick={() => void leave('tear')}>
              پاره‌اش کن
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => setTearing(false)}>
              نه، بماند
            </button>
          </div>
        ) : (
          <button className={`link-ink ${styles.tearLink}`} type="button" onClick={() => setTearing(true)}>
            پاره کردن کارت
          </button>
        )}
      </div>
    </div>
  )
}
