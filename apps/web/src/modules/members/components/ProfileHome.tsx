'use client'

import { PASS_WINDOW_S, type MemberView } from '@abi/contracts/members'
import { avatarSrc } from '@abi/contracts/games'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import browse from '@/modules/voices/components/browse.module.css'
import { jalaliDayMonth } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { Skel } from '@/ui/Skeleton'
import type { ActivityLine, LedgerLine, MemberCard, Pass } from '../card'
import { NAHANG, RANKS, memberNoLabel } from '../ranks'
import { CardFront } from './CardFront'
import { ProfileForm } from './ProfileForm'
import { Face, Section } from './ProfileParts'
import s from './profile.module.css'

const fa = (n: number) => n.toLocaleString('fa-IR')
const sinceMonth = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', timeZone: 'Asia/Tehran' })
const sinceYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })
const lineDay = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' })
const since = (iso: string) => `${sinceMonth.format(new Date(iso))} ${sinceYear.format(new Date(iso))}`
const REASON: Record<string, string> = { order: 'خرید', correction: 'اصلاح صندوق', gift: 'هدیه آبی' }

export const TABS = [
  { id: 'card', label: 'کارت' },
  { id: 'points', label: 'امتیاز' },
  { id: 'activity', label: 'فعالیت' },
  { id: 'settings', label: 'تنظیمات' },
] as const
export type TabId = (typeof TABS)[number]['id']
const isTab = (v: unknown): v is TabId => TABS.some((t) => t.id === v)
const REMEMBER = 'abi-me-tab'

const recall = (): TabId | null => {
  try {
    const v = localStorage.getItem(REMEMBER)
    return isTab(v) ? v : null
  } catch {
    return null
  }
}

/** The code on the card's back, fetched only while the back is showing and renewed as each minute turns. */
function usePass(on: boolean) {
  const [pass, setPass] = useState<Pass | null>(null)
  const [left, setLeft] = useState(PASS_WINDOW_S)
  const due = useRef(0)
  useEffect(() => {
    if (!on) return
    let dead = false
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
    void pull()
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((due.current - Date.now()) / 1000))
      setLeft(left)
      if (left <= 0 && due.current) {
        due.current = Date.now() + 5000 // until the answer lands
        void pull()
      }
    }, 1000)
    return () => {
      dead = true
      clearInterval(timer)
    }
  }, [on])
  return { pass, left }
}

function MemberCardBlock({ member, card }: { member: MemberView; card: MemberCard }) {
  const [flipped, setFlipped] = useState(false)
  const [asked, setAsked] = useState(card.printAsked)
  const [asking, setAsking] = useState(false)
  const { pass, left } = usePass(flipped)
  const turn = () => setFlipped((f) => !f)
  async function askPrint() {
    setAsking(true)
    try {
      const res = await fetch('/api/public/members/print', { method: 'POST' })
      if (res.ok) setAsked(true)
    } finally {
      setAsking(false)
    }
  }
  return (
    <div className={`${s.stackSm} ${s.cardHold}`}>
      <button type="button" className={s.flip} data-flipped={flipped || undefined} onClick={turn} aria-pressed={flipped} aria-label={flipped ? 'برگرداندن کارت به رو' : 'نشان دادن کد کارت'}>
        <span className={s.flipInner}>
          <span className={s.flipFace}>
            <CardFront tier={card.standing.tier} name={member.name} no={card.no} seat={card.standing.seat} seats={card.seats} hero sizes="(max-width: 560px) calc(100vw - 40px), 480px" />
          </span>
          <span className={s.flipBack}>
            {flipped && (
              <>
                <span className={s.qr} aria-hidden="true">
                  {pass ? <span dangerouslySetInnerHTML={{ __html: pass.qr }} /> : <Skel kind="block" className={s.qrSkel} />}
                </span>
                <span className={s.codeSide}>
                  <span className={s.meta}>کد صندوق</span>
                  <span className={`num ${s.code}`} dir="ltr" aria-live="polite">
                    {pass ? toFaDigits(pass.code) : '••••••'}
                  </span>
                  <span className={s.track} aria-hidden="true">
                    <i style={{ inlineSize: `${(left / PASS_WINDOW_S) * 100}%` }} />
                  </span>
                  <span className={s.meta}>هر دقیقه عوض می‌شود.</span>
                </span>
              </>
            )}
          </span>
        </span>
      </button>
      <div className={s.keys}>
        <button type="button" className="btn" onClick={turn}>
          {flipped ? 'روی کارت' : 'کد صندوق'}
        </button>
        <button type="button" className="btn btn--ghost" disabled={asked || asking} onClick={() => void askPrint()}>
          {asked ? 'درخواستت رسید' : 'کارت چاپی می‌خواهم'}
        </button>
      </div>
    </div>
  )
}

function Perks({ rank }: { rank: string }) {
  const rows = [
    { title: 'جای مزیت اول', line: `مزیت‌های رتبه ${rank} را آبی به‌زودی می‌نویسد.` },
    { title: 'جای مزیت دوم', line: 'هنوز چیزی این‌جا نیست.' },
    { title: 'باشگاه‌های آبی', line: 'هنوز چیزی این‌جا نیست.' },
  ]
  return (
    <ul className={s.rows}>
      {rows.map((p) => (
        <li key={p.title} className={s.perk}>
          <span className={s.rowText}>
            <b>{p.title}</b>
            <small>{p.line}</small>
          </span>
          <span className="eyebrow-chip">به‌زودی</span>
        </li>
      ))}
    </ul>
  )
}

function PointsNow({ card }: { card: MemberCard }) {
  const st = card.standing
  return (
    <div className={s.stack}>
      {st.total ? (
        <p className={s.total}>
          <b className={`display ${s.totalNum}`}>{fa(st.total)}</b>
          <span>امتیاز</span>
        </p>
      ) : (
        <p className={s.meta}>هنوز امتیازی نگرفته‌ای. دفعه بعد کد کارتت را به صندوق نشان بده.</p>
      )}
      {st.next && (
        <div className={s.stackXs}>
          <span className={s.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(st.next.fraction * 100)} aria-label={`راه تا ${RANKS[st.next.tier]!.name}`}>
            <i style={{ inlineSize: `${st.next.fraction * 100}%` }} />
          </span>
          <p className={s.meta}>
            {fa(st.next.left)} امتیاز تا «{RANKS[st.next.tier]!.name}»
          </p>
        </div>
      )}
      {!st.next && st.tier < NAHANG && <p className={s.meta}>«نهنگ» {fa(card.seats)} صندلی دارد و اول هر ماه چیده می‌شود.</p>}
      <dl className={s.cells}>
        <div>
          <dt>مهر {card.month.name}</dt>
          <dd>{fa(card.month.stamps)}</dd>
        </div>
        <div>
          <dt>امتیاز {card.month.name}</dt>
          <dd>{fa(card.month.points)}</dd>
        </div>
        <div>
          <dt>{fa(card.windowDays)} روز اخیر</dt>
          <dd>{fa(st.held)}</dd>
        </div>
      </dl>
      {st.drop && <p className="notice">اگر تا {toFaDigits(jalaliDayMonth(st.drop.on))} سری به آبی نزنی، کارتت یک پله پایین می‌آید.</p>}
    </div>
  )
}

function Ladder({ card }: { card: MemberCard }) {
  return (
    <ol className={s.rows}>
      {card.ladder.map((r) => (
        <li key={r.name} className={s.ladder} data-state={r.state}>
          <span className={s.thumb} data-tide-on="">
            <Image src={r.art} alt="" width={1200} height={800} sizes="72px" />
          </span>
          <span className={s.rowText}>
            <b>{r.name}</b>
            <small>{r.line}</small>
          </span>
          {r.state === 'now' && <span className="eyebrow-chip">الان اینجایی</span>}
          {r.state === 'done' && <i className={s.dot} role="img" aria-label="گذشته" />}
        </li>
      ))}
    </ol>
  )
}

function History({ first }: { first: MemberCard['ledger'] }) {
  const [lines, setLines] = useState<LedgerLine[]>(first.lines)
  const [more, setMore] = useState(first.more)
  const [page, setPage] = useState(1)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    setLines(first.lines)
    setMore(first.more)
    setPage(1)
  }, [first])
  async function next() {
    setBusy(true)
    try {
      const res = await fetch(`/api/public/members/ledger?page=${page + 1}`, { cache: 'no-store' })
      if (!res.ok) return
      const b = (await res.json()) as MemberCard['ledger']
      setLines((l) => [...l, ...b.lines])
      setMore(b.more)
      setPage((p) => p + 1)
    } finally {
      setBusy(false)
    }
  }
  if (!lines.length) return <p className={s.meta}>هنوز مهری نخورده.</p>
  return (
    <div className={s.stackSm}>
      <ol className={s.rows}>
        {lines.map((l) => (
          <li key={l.id} className={s.ledgerRow}>
            <span className={s.day}>{lineDay.format(new Date(l.at))}</span>
            <span className={s.why}>
              {REASON[l.reason] ?? ''}
              {l.reason === 'order' && l.amount ? ` ${fa(l.amount)} تومان` : ''}
            </span>
            <b className="num" dir="ltr">
              {l.points > 0 ? '+' : ''}
              {fa(l.points)}
            </b>
          </li>
        ))}
      </ol>
      {more && (
        <button type="button" className={`btn btn--ghost ${s.more}`} disabled={busy} onClick={() => void next()}>
          {busy ? 'در حال آوردن…' : 'بیشتر'}
        </button>
      )}
    </div>
  )
}

function Rows({ title, items, empty }: { title: string; items: ActivityLine[]; empty: React.ReactNode }) {
  return (
    <div className={s.group}>
      <h3 className={s.h3}>{title}</h3>
      {items.length ? (
        <ul className={s.rows}>
          {items.map((i) => (
            <li key={i.id} className={s.simple}>
              <span className={s.rowText}>
                <b>{i.title}</b>
                <small>
                  {lineDay.format(new Date(i.at))}
                  {i.note && ` • ${i.note}`}
                </small>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.meta}>{empty}</p>
      )}
    </div>
  )
}

function MyCafe({ card }: { card: MemberCard }) {
  return (
    <div className={s.stack}>
      <dl className={s.cells}>
        <div>
          <dt>این ماه</dt>
          <dd>{fa(card.visits.month)} بار</dd>
        </div>
        <div>
          <dt>پشت‌سرهم</dt>
          <dd>{fa(card.visits.streak)} هفته</dd>
        </div>
        <div>
          <dt>امسال</dt>
          <dd>{fa(card.visits.year)} بار</dd>
        </div>
      </dl>
      <div className={s.perk}>
        <span className={s.rowText}>
          <b>نوشیدنی‌های محبوبت</b>
          <small>وقتی سفارش‌ها اسم نوشیدنی داشته باشند این‌جا می‌آید.</small>
        </span>
        <span className="eyebrow-chip">به‌زودی</span>
      </div>
      <div className={s.recap}>
        <span className="kicker">به‌زودی</span>
        <p className={`display ${s.recapName}`}>آبی‌رپد</p>
        <p className={s.meta}>سال تو در آبی، در چند کارت.</p>
      </div>
    </div>
  )
}

function Settings({ member, card, onSaved, onOut }: { member: MemberView; card: MemberCard; onSaved: (m: MemberView) => void; onOut: () => void }) {
  const [marketing, setMarketing] = useState(card.marketing)
  const [note, setNote] = useState('')
  const [tearing, setTearing] = useState(false)
  const [busy, setBusy] = useState(false)
  async function toggle(on: boolean) {
    setMarketing(on)
    setNote('')
    const res = await fetch('/api/public/members/me', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ marketing: on }) }).catch(() => null)
    if (res?.ok) setNote('ذخیره شد.')
    else {
      setMarketing(!on)
      setNote('نشد. دوباره امتحان کن.')
    }
  }
  async function leave(how: 'out' | 'tear') {
    setBusy(true)
    try {
      const res = how === 'out' ? await fetch('/api/public/members/logout', { method: 'POST' }) : await fetch('/api/public/members/me', { method: 'DELETE' })
      if (res.ok) onOut()
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className={s.stack}>
      <Section title="اسم و چهره">
        <ProfileForm member={member} first={false} onDone={onSaved} />
      </Section>
      <Section title="حساب">
        <div className={s.stack}>
          <div className="field">
            <span className="label">شماره موبایل</span>
            <p className={`num ${s.phone}`} dir="ltr">
              {toFaDigits(card.phone)}
            </p>
          </div>
          <label className="check">
            <input type="checkbox" checked={marketing} onChange={(e) => void toggle(e.target.checked)} />
            <span>پیامک خبرهای آبی را می‌خواهم</span>
          </label>
          <p className={s.status} role="status">
            {note}
          </p>
          <p>
            <Link href="/privacy" className="link-ink">
              حریم خصوصی آبی
            </Link>
          </p>
          <div className={s.keys}>
            <button type="button" className="btn btn--ghost" disabled={busy} onClick={() => void leave('out')}>
              خروج از این گوشی
            </button>
          </div>
          {tearing ? (
            <div className="notice notice--error" role="group" aria-label="پاک کردن حساب">
              <p>کارت، شماره، عکس و امتیازهایت پاک می‌شود و برنمی‌گردد. صداهایت می‌مانند، بی‌نام.</p>
              <div className={s.keys}>
                <button type="button" className="btn btn--red" disabled={busy} onClick={() => void leave('tear')}>
                  پاکش کن
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setTearing(false)}>
                  نه، بماند
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className={`link-ink ${s.linkKey}`} onClick={() => setTearing(true)}>
              پاک کردن حساب
            </button>
          )}
        </div>
      </Section>
    </div>
  )
}

/**
 * «کارت من»: who you are, then four tabs. The card and the till's code come first; the tab is in
 * the address (`?tab=points`) and remembered for next time.
 */
export function ProfileHome({ member, initial, startTab, onSaved, onOut }: { member: MemberView; initial: MemberCard | null; startTab: TabId | null; onSaved: (m: MemberView) => void; onOut: () => void }) {
  const [card, setCard] = useState(initial)
  const [tab, setTab] = useState<TabId>(startTab ?? 'card')
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({})

  const read = useCallback(() => {
    fetch('/api/public/members/me', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((b: { card?: MemberCard } | null) => b?.card && setCard(b.card))
      .catch(() => undefined)
  }, [])

  // the last tab comes back only when the address doesn't name one
  useEffect(() => {
    if (startTab) return
    const last = recall()
    if (last) setTab(last)
  }, [startTab])

  // a stamp lands while the phone is in the guest's pocket: read the card again when they come back
  useEffect(() => {
    if (!initial) read()
    const seen = () => {
      if (document.visibilityState === 'visible') read()
    }
    document.addEventListener('visibilitychange', seen)
    return () => document.removeEventListener('visibilitychange', seen)
  }, [initial, read])

  function go(next: TabId, focus = false) {
    setTab(next)
    try {
      localStorage.setItem(REMEMBER, next)
    } catch {
      /* a private window: it just isn't remembered */
    }
    const url = new URL(window.location.href)
    url.searchParams.set('tab', next)
    window.history.replaceState(window.history.state, '', url)
    if (focus) tabRefs.current[next]?.focus()
  }

  function keys(e: React.KeyboardEvent) {
    const i = TABS.findIndex((t) => t.id === tab)
    // right to left: the next tab is on the left
    const to = e.key === 'ArrowLeft' ? (i + 1) % TABS.length : e.key === 'ArrowRight' ? (i - 1 + TABS.length) % TABS.length : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : -1
    if (to < 0) return
    e.preventDefault()
    go(TABS[to]!.id, true)
  }

  const rank = RANKS[card?.standing.tier ?? 0]!.name
  return (
    <div className={`wrap ${s.page}`}>
      <div className={s.card}>
        <div className={s.identity}>
          <Face src={member.photo ?? avatarSrc(member.avatar)} photo={Boolean(member.photo)} size={56} />
          <div className={s.identityText}>
            <h1 className={`display ${s.nameSmall}`}>{member.name}</h1>
            <p className={s.meta}>
              {card?.no != null && <>عضو {toFaDigits(memberNoLabel(card.no))} • </>}از {since(member.since)}
            </p>
          </div>
          {card && (
            <span className="eyebrow-chip">
              <i className={s.dot} aria-hidden="true" />
              {rank}
            </span>
          )}
        </div>
      </div>

      <div className={`${browse.sort} ${s.tabs}`} role="tablist" aria-label="بخش‌های پروفایل" onKeyDown={keys}>
        {TABS.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[t.id] = el
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => go(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className={s.panel} data-two={tab === 'card' || tab === 'points' || tab === 'activity' || undefined} data-narrow={tab === 'settings' || undefined}>
        {!card ? (
          <Skel kind="block" className={s.waiting} />
        ) : (
          <>
            {tab === 'card' && (
              <>
                <MemberCardBlock member={member} card={card} />
                <Section title="کیف مزیت‌ها">
                  <Perks rank={rank} />
                </Section>
              </>
            )}
            {tab === 'points' && (
              <>
                <div className={s.column}>
                  <Section title="امتیاز">
                    <PointsNow card={card} />
                  </Section>
                  <Section title="پله‌های کارت">
                    <Ladder card={card} />
                  </Section>
                </div>
                <Section title="تاریخچه">
                  <History first={card.ledger} />
                </Section>
              </>
            )}
            {tab === 'activity' && (
              <>
                <Section title="کافه من">
                  <MyCafe card={card} />
                </Section>
                <Section title="فعالیت من">
                  <div className={s.stack}>
                    <Rows
                      title="صداهای من"
                      items={card.voices}
                      empty={
                        <>
                          هنوز با این کارت صدایی نگذاشته‌ای.{' '}
                          <Link href="/voices/record" className="link-ink">
                            یک صدا بگذار
                          </Link>
                        </>
                      }
                    />
                    <Rows
                      title="بازی‌ها"
                      items={card.games}
                      empty={
                        <>
                          هنوز با این کارت بازی نکرده‌ای.{' '}
                          <Link href="/games" className="link-ink">
                            بازی‌های آبی
                          </Link>
                        </>
                      }
                    />
                    <Rows title="نظرسنجی‌ها" items={[]} empty="نظرسنجی‌های آبی بی‌نام‌اند، برای همین این‌جا فهرست نمی‌شوند." />
                  </div>
                </Section>
              </>
            )}
            {tab === 'settings' && <Settings member={member} card={card} onSaved={onSaved} onOut={onOut} />}
          </>
        )}
      </div>
    </div>
  )
}
