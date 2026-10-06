'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from 'react'
import { GAMES, avatarSrc, type GameName, type HallGuest } from '@abi/contracts/games'
import { DoozTable } from './DoozTable'
import type { GuestPass } from './GamesApp'
import { GameGlyph } from './glyphs'
import { gamesUrl, useHall, type Closed } from './useHall'
import styles from './games.module.css'

const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })
const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran' })
function until(iso: string) {
  const d = new Date(iso)
  return `بلیتت تا ${clock.format(d)}${dayKey.format(d) !== dayKey.format(new Date()) ? ' فردا' : ''}`
}

const CLOSED: Record<Closed['reason'], (n: string) => string> = {
  declined: (n) => `${n} الان نمی‌تواند بازی کند.`,
  expired: (n) => `${n} جواب نداد.`,
  busy: (n) => `${n} الان سر یک بازی دیگر است.`,
  gone: (n) => (n ? `${n} از جمع رفت.` : 'میز باز نشد. یک بار دیگر دعوت کن.'),
  cancelled: () => '',
}

/**
 * The hall: you, everyone else in the café holding a pass, and the games. Tap someone free,
 * pick a game, and they get your invite at once; when they say yes you both sit at a table.
 */
export function HallView({ pass, url, onRename, onOver }: { pass: GuestPass; url: string | null; onRename: () => void; onOver: () => void }) {
  const address = useMemo(() => (typeof window === 'undefined' ? '' : gamesUrl(url)), [url])
  const [dial, setDial] = useState(0)
  const hall = useHall(address, dial)
  const me = String(pass.id)
  const others = hall.guests.filter((g) => g.id !== me).sort((a, b) => (a.status === b.status ? a.name.localeCompare(b.name, 'fa') : a.status === 'free' ? -1 : 1))
  const byId = (id: string) => hall.guests.find((g) => g.id === id)
  const [picking, setPicking] = useState<HallGuest | null>(null)

  // the pass ran out while the page was open
  useEffect(() => {
    if (hall.line === 'expired') onOver()
    const left = new Date(pass.expiresAt).getTime() - Date.now()
    const t = setTimeout(onOver, Math.max(0, Math.min(left, 2 ** 31 - 1)))
    return () => clearTimeout(t)
  }, [hall.line, pass.expiresAt, onOver])

  // a closed invite says why, briefly
  useEffect(() => {
    if (!hall.closed) return
    const t = setTimeout(hall.clearClosed, 4500)
    return () => clearTimeout(t)
  }, [hall.closed, hall.clearClosed])

  if (hall.table?.game === 'dooz') {
    return <DoozTable room={hall.table.room} me={me} onLeave={hall.leaveTable} />
  }

  const closedLine = hall.closed ? CLOSED[hall.closed.reason](byId(hall.closed.who)?.name ?? (hall.closed.who ? 'دوستت' : '')) : ''
  const waitingFor = hall.outgoing ? byId(hall.outgoing.to) : undefined

  return (
    <div className={styles.page}>
      <header className={styles.me}>
        <img src={avatarSrc(pass.avatar)} alt="" width={72} height={72} className={styles.meAvatar} />
        <div className={styles.meWords}>
          <p className={styles.meHi}>سلام {pass.name}</p>
          <p className={styles.meLine}>
            <LineDot line={hall.line} /> {until(pass.expiresAt)}
          </p>
        </div>
        <button type="button" className={`btn btn--ghost btn--round ${styles.meEdit}`} onClick={onRename} aria-label="عوض کردن اسم و نوشیدنی">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16z" />
            <path d="M13.5 6.5l4 4" />
          </svg>
        </button>
      </header>

      {hall.line === 'replaced' && (
        <div className={styles.notice} role="status">
          <p>این بلیت روی صفحه‌ی دیگری باز شد.</p>
          <button type="button" className="btn" onClick={() => setDial((d) => d + 1)}>
            همین‌جا بازی کن
          </button>
        </div>
      )}

      <section aria-labelledby="hall-here" className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 id="hall-here" className={styles.h2}>
            الان در کافه
          </h2>
          <p className={styles.sectionLine}>{others.length ? `${others.length.toLocaleString('fa-IR')} نفر غیر از تو • روی یکی بزن و دعوتش کن` : ''}</p>
        </div>
        {hall.line === 'connecting' && hall.guests.length === 0 ? (
          <p className={styles.empty}>در حال وصل شدن به جمع…</p>
        ) : others.length === 0 ? (
          <p className={styles.empty}>هنوز کسی جز تو اینجا نیست. دوستت هم از صندوق بلیت بگیرد، اینجا پیدایش می‌کنی.</p>
        ) : (
          <ul className={styles.guests}>
            {others.map((g) => (
              <li key={g.id}>
                <button type="button" className={`lift-card ${styles.guest}`} data-status={g.status} disabled={g.status !== 'free' || hall.line !== 'online'} onClick={() => setPicking(g)}>
                  <img src={avatarSrc(g.avatar)} alt="" width={64} height={64} />
                  <span className={styles.guestName}>{g.name}</span>
                  <span className={styles.guestStatus}>{g.status === 'free' ? 'آزاد' : 'در بازی'}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="hall-games" className={styles.section}>
        <h2 id="hall-games" className={styles.h2}>
          بازی‌ها
        </h2>
        <ul className={styles.shelf}>
          {GAMES.map((g) => (
            <li key={g.game} className={styles.shelfGame} data-ready={g.ready || undefined}>
              <GameGlyph game={g.game} />
              <span>
                <b>{g.label}</b>
                <small>{g.ready ? `${g.players.toLocaleString('fa-IR')} نفره` : 'به‌زودی'}</small>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <PickGame
        guest={picking}
        waiting={hall.outgoing && waitingFor ? { name: waitingFor.name, at: hall.outgoing.at, ms: hall.outgoing.ms } : null}
        onPick={(game) => picking && hall.invite(picking.id, game)}
        onCancel={() => {
          hall.cancel()
          setPicking(null)
        }}
        onClose={() => {
          if (hall.outgoing) hall.cancel()
          setPicking(null)
        }}
      />

      <div className={styles.invites} aria-live="polite">
        {hall.incoming.map((inv) => {
          const from = byId(inv.from)
          const game = GAMES.find((g) => g.game === inv.game)
          return (
            <div key={inv.id} className={`signboard ${styles.invite}`} role="alertdialog" aria-label={`${from?.name ?? 'کسی'} تو را به ${game?.label} دعوت کرد`}>
              <img src={avatarSrc(from?.avatar ?? '')} alt="" width={56} height={56} />
              <p className={styles.inviteWords}>
                <b>{from?.name ?? 'کسی'}</b> دعوتت کرد به <b>{game?.label}</b>
              </p>
              <div className={styles.inviteKeys}>
                <button type="button" className="btn" onClick={() => hall.answer(inv.id, true)}>
                  بزن بریم
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => hall.answer(inv.id, false)}>
                  الان نه
                </button>
              </div>
              <Countdown at={inv.at} ms={inv.ms} />
            </div>
          )
        })}
        {closedLine && !hall.incoming.length && (
          <p className={styles.closed} role="status">
            {closedLine}
          </p>
        )}
      </div>
    </div>
  )
}

function LineDot({ line }: { line: string }) {
  const label = line === 'online' ? 'وصلی' : line === 'connecting' ? 'در حال وصل شدن' : 'وصل نیستی'
  return (
    <span className={styles.dot} data-line={line} role="img" aria-label={label} title={label}>
      <i />
    </span>
  )
}

/** A thin line that empties while an invite waits. */
function Countdown({ at, ms }: { at: number; ms: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const left = Math.max(0, ms - (Date.now() - at))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void (el.style.transform = `scaleX(${left / ms})`)
    el.animate([{ transform: `scaleX(${left / ms})` }, { transform: 'scaleX(0)' }], { duration: left, fill: 'forwards' })
  }, [at, ms])
  return (
    <span className={styles.countdown} aria-hidden="true">
      <span ref={ref} />
    </span>
  )
}

/** Pick a game for someone, then wait for their answer. */
function PickGame({
  guest,
  waiting,
  onPick,
  onCancel,
  onClose,
}: {
  guest: HallGuest | null
  waiting: { name: string; at: number; ms: number } | null
  onPick: (g: GameName) => void
  onCancel: () => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (guest && !d.open) d.showModal()
    if (!guest && d.open) d.close()
  }, [guest])
  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      onCancel={(e) => (e.preventDefault(), onClose())}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="pick-title"
    >
      {guest && (
        <div className={styles.sheetIn}>
          <div className={styles.sheetTop}>
            <img src={avatarSrc(guest.avatar)} alt="" width={52} height={52} />
            <h2 id="pick-title" className={styles.sheetTitle}>
              {waiting ? `منتظر جواب ${guest.name}…` : `با ${guest.name} چه بازی کنیم؟`}
            </h2>
            <button type="button" className={`btn btn--ghost btn--round ${styles.sheetClose}`} onClick={onClose} aria-label="بستن">
              ×
            </button>
          </div>
          {waiting ? (
            <div className={styles.waiting}>
              <p>دعوتت رسید. تا جواب بدهد همین‌جا بمان.</p>
              <Countdown at={waiting.at} ms={waiting.ms} />
              <button type="button" className="btn btn--ghost" onClick={onCancel}>
                پس بگیر
              </button>
            </div>
          ) : (
            <ul className={styles.pick}>
              {GAMES.map((g) => (
                <li key={g.game}>
                  <button type="button" className={`lift-card ${styles.pickGame}`} disabled={!g.ready} onClick={() => onPick(g.game)}>
                    <GameGlyph game={g.game} />
                    <b>{g.label}</b>
                    <small>{g.ready ? `${g.players.toLocaleString('fa-IR')} نفره` : 'به‌زودی'}</small>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </dialog>
  )
}
