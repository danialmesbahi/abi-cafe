'use client'

/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { closeIcon } from '@/modules/menu/components/popFold'
import pop from '@/modules/menu/components/popups.module.css'
import { CardFront } from '../components/CardFront'
import { RANKS, memberNoLabel } from '../ranks'
import { ACTIVITY, FAVOURITES, GUEST, LADDER, LEDGER, PERKS, VISITS } from './sample'
import s from './lab.module.css'

export const fa = (n: number) => n.toLocaleString('fa-IR')
export const noLabel = `عضو ${toFaDigits(memberNoLabel(GUEST.no))}`
export const rankName = RANKS[GUEST.tier]!.name

/* The one set of pieces all four layouts arrange: only the arrangement differs between them. */

/** A white site card with a Lalezar title. */
export function Section({ title, side, children }: { title: string; side?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={s.card}>
      <header className={s.cardHead}>
        <h2 className={`display ${s.h2}`}>{title}</h2>
        {side}
      </header>
      {children}
    </section>
  )
}

/** The shared sheet: the menu's own window (bottom on a phone, centred on a desktop). */
export function LabSheet({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className={pop.pop}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      {open && (
        <div className={s.sheet}>
          <header className={s.sheetHead}>
            <h2 className={`display ${s.h2}`}>{title}</h2>
            <button type="button" className={`btn btn--ghost btn--round ${pop.close}`} onClick={onClose} aria-label="بستن">
              {closeIcon}
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  )
}

export function Face({ size = 64 }: { size?: number }) {
  return (
    <span className={s.face} style={{ '--face': `${size}px` } as React.CSSProperties}>
      <img src={GUEST.face} alt="" width={size} height={size} />
    </span>
  )
}

export function RankChip() {
  return (
    <span className="eyebrow-chip">
      <i className={s.dot} aria-hidden="true" />
      {rankName}
    </span>
  )
}

/** Photo or drink, name, number, since, rank. */
export function Identity({ compact = false }: { compact?: boolean }) {
  return (
    <div className={s.identity}>
      <Face size={compact ? 56 : 72} />
      <div className={s.identityText}>
        <h1 className={`display ${compact ? s.nameSmall : s.name}`}>{GUEST.name}</h1>
        <p className={s.meta}>
          {noLabel} • از {GUEST.since}
        </p>
      </div>
      <RankChip />
    </div>
  )
}

/** The member card, turned over by a tap to the code for the till. */
export function Flip({ qr, hero = false, flipped, onFlip }: { qr: string; hero?: boolean; flipped: boolean; onFlip: () => void }) {
  return (
    <button type="button" className={s.flip} data-flipped={flipped || undefined} onClick={onFlip} aria-pressed={flipped} aria-label={flipped ? 'برگرداندن کارت به رو' : 'نشان دادن کد کارت'}>
      <span className={s.flipInner}>
        <span className={s.flipFace}>
          <CardFront tier={GUEST.tier} name={GUEST.name} no={GUEST.no} seat={null} seats={GUEST.seats} hero={hero} sizes="(max-width: 560px) calc(100vw - 40px), 480px" />
        </span>
        <span className={s.flipBack}>
          <span className={s.qr} aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} />
          <span className={s.codeSide}>
            <span className={s.meta}>کد صندوق</span>
            <span className={`num ${s.code}`} dir="ltr">
              {GUEST.code}
            </span>
            <span className={s.track} aria-hidden="true">
              <i style={{ inlineSize: '64%' }} />
            </span>
            <span className={s.meta}>هر دقیقه عوض می‌شود.</span>
          </span>
        </span>
      </span>
    </button>
  )
}

export function CardKeys({ flipped, onFlip }: { flipped: boolean; onFlip: () => void }) {
  const [asked, setAsked] = useState(false)
  return (
    <div className={s.keys}>
      <button type="button" className="btn" onClick={onFlip}>
        {flipped ? 'روی کارت' : 'کد صندوق'}
      </button>
      <button type="button" className="btn btn--ghost" disabled={asked} onClick={() => setAsked(true)}>
        {asked ? 'درخواستت رسید' : 'کارت چاپی می‌خواهم'}
      </button>
    </div>
  )
}

/** A card and its keys, holding their own turn. */
export function MemberCard({ qr, hero = false, keys = true }: { qr: string; hero?: boolean; keys?: boolean }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div className={s.stackSm}>
      <Flip qr={qr} hero={hero} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      {keys && <CardKeys flipped={flipped} onFlip={() => setFlipped((f) => !f)} />}
    </div>
  )
}

export function Progress() {
  return (
    <div className={s.stackXs}>
      <span className={s.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(GUEST.fraction * 100)} aria-label={`راه تا ${GUEST.nextName}`}>
        <i style={{ inlineSize: `${GUEST.fraction * 100}%` }} />
      </span>
      <p className={s.meta}>
        {fa(GUEST.left)} امتیاز تا «{GUEST.nextName}»
      </p>
    </div>
  )
}

export function Total() {
  return (
    <p className={s.total}>
      <b className={`display ${s.totalNum}`}>{fa(GUEST.total)}</b>
      <span>امتیاز</span>
    </p>
  )
}

export function MonthNow() {
  return (
    <dl className={s.cells}>
      <div>
        <dt>مهر {GUEST.month.name}</dt>
        <dd>{fa(GUEST.month.stamps)}</dd>
      </div>
      <div>
        <dt>امتیاز {GUEST.month.name}</dt>
        <dd>{fa(GUEST.month.points)}</dd>
      </div>
      <div>
        <dt>{fa(GUEST.windowDays)} روز اخیر</dt>
        <dd>{fa(GUEST.held)}</dd>
      </div>
    </dl>
  )
}

export function Warn() {
  return <p className="notice">{GUEST.warn}</p>
}

export function PointsNow() {
  return (
    <div className={s.stack}>
      <Total />
      <Progress />
      <MonthNow />
      <Warn />
    </div>
  )
}

export function Ladder() {
  return (
    <ol className={s.rows}>
      {LADDER.map((r) => (
        <li key={r.name} className={s.ladder} data-state={r.state}>
          <span className={s.thumb} data-tide-on="">
            <Image src={r.art} alt="" width={1200} height={800} sizes="72px" />
          </span>
          <span className={s.rowText}>
            <b>{r.name}</b>
            <small>{r.line}</small>
          </span>
          {r.state === 'now' && <span className="eyebrow-chip">الان اینجایی</span>}
          {r.state === 'done' && <i className={s.dot} aria-label="گذشته" />}
        </li>
      ))}
    </ol>
  )
}

export function History({ limit }: { limit?: number }) {
  return (
    <ol className={s.rows}>
      {LEDGER.slice(0, limit).map((l, i) => (
        <li key={i} className={s.ledgerRow}>
          <span className={s.day}>{l.day}</span>
          <span className={s.why}>{l.why}</span>
          <b className="num" dir="ltr">
            {l.pts > 0 ? '+' : ''}
            {fa(l.pts)}
          </b>
        </li>
      ))}
    </ol>
  )
}

export function Perks() {
  return (
    <ul className={s.rows}>
      {PERKS.map((p) => (
        <li key={p.title} className={s.perk}>
          <i className={s.dot} aria-hidden="true" />
          <span className={s.rowText}>
            <b>{p.title}</b>
            <small>{p.line}</small>
          </span>
          <span className="eyebrow-chip">نمونه</span>
        </li>
      ))}
    </ul>
  )
}

export function Favourites() {
  return (
    <div className={s.stackXs}>
      <ul className={s.favs}>
        {FAVOURITES.map((f) => (
          <li key={f.name}>
            <span data-tide-on="ink" className={s.fav}>
              <img src={f.img} alt="" width={72} height={72} loading="lazy" />
            </span>
            <b>{f.name}</b>
            <small>{f.times}</small>
          </li>
        ))}
      </ul>
      <p className={s.meta}>نمونه است؛ وقتی سفارش‌ها اسم نوشیدنی داشته باشند واقعی می‌شود.</p>
    </div>
  )
}

export function Recap() {
  return (
    <div className={s.recap}>
      <span className="kicker">آخر سال می‌رسد</span>
      <p className={`display ${s.recapName}`}>آبی‌رپد ۱۴۰۵</p>
      <p className={s.meta}>سال تو در آبی، در چند کارت.</p>
    </div>
  )
}

export function MyCafe() {
  return (
    <div className={s.stack}>
      <dl className={s.cells}>
        <div>
          <dt>این ماه</dt>
          <dd>{fa(VISITS.month)} بار</dd>
        </div>
        <div>
          <dt>پشت‌سرهم</dt>
          <dd>{fa(VISITS.streak)} هفته</dd>
        </div>
        <div>
          <dt>امسال</dt>
          <dd>{fa(VISITS.year)} بار</dd>
        </div>
      </dl>
      <Favourites />
      <Recap />
    </div>
  )
}

function Rows({ title, items }: { title: string; items: { title: string; meta: string }[] }) {
  return (
    <div className={s.group}>
      <h3 className={s.h3}>{title}</h3>
      <ul className={s.rows}>
        {items.map((i) => (
          <li key={i.title + i.meta} className={s.simple}>
            <span className={s.rowText}>
              <b>{i.title}</b>
              <small>{i.meta}</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Activity() {
  return (
    <div className={s.stack}>
      <Rows title="صداهای من" items={ACTIVITY.voices} />
      <Rows title="بازی‌ها" items={ACTIVITY.games} />
      <Rows title="نظرسنجی‌ها" items={ACTIVITY.surveys} />
    </div>
  )
}

export function Settings() {
  const [tearing, setTearing] = useState(false)
  return (
    <form className={s.stack} onSubmit={(e) => e.preventDefault()}>
      <div className={s.identity}>
        <Face size={56} />
        <button type="button" className="btn btn--ghost">
          عوض کردن عکس یا نوشیدنی
        </button>
      </div>
      <div className="field">
        <label htmlFor="lab-name">اسم روی کارت</label>
        <input id="lab-name" className="input" defaultValue={GUEST.name} maxLength={18} />
      </div>
      <div className="field">
        <span className="label">شماره موبایل</span>
        <p className={`num ${s.phone}`} dir="ltr">
          {GUEST.phone}
        </p>
      </div>
      <label className="check">
        <input type="checkbox" defaultChecked />
        <span>وقتی کارتم مهر خورد خبرم کن</span>
      </label>
      <label className="check">
        <input type="checkbox" />
        <span>پیامک خبرهای آبی را می‌خواهم</span>
      </label>
      <p>
        <Link href="/privacy" className="link-ink">
          حریم خصوصی آبی
        </Link>
      </p>
      <div className={s.keys}>
        <button type="submit" className="btn">
          ذخیره
        </button>
        <button type="button" className="btn btn--ghost">
          خروج از این گوشی
        </button>
      </div>
      {tearing ? (
        <div className="notice notice--error">
          <p>کارت، شماره، عکس و امتیازهایت پاک می‌شود. صداهایت می‌مانند، بی‌نام.</p>
          <div className={s.keys}>
            <button type="button" className="btn btn--red">
              پاره‌اش کن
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
    </form>
  )
}
