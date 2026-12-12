'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { KeyName } from '@/modules/identity/keys'
import { Pending } from '@/ui/Pending'
import { RING_ORDER, type Room } from '../roomList'
import { useBadges } from './FrameGate'
import { KeyChip } from './KeyArt'
import { nowInTehran, onHover, SLIM_COOKIE, type Now } from './now'
import styles from './counter.module.css'

export interface Me {
  name: string
  title?: string | null
  ink: string
  /** the person's own photo (a small square), when they have put one up */
  photo?: string | null
}

const here = (path: string, href: string) => (href === '/counter' ? path === '/counter' : path === href || path.startsWith(href + '/'))

const DOORS_ICON = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="7" height="7" rx="2" />
    <rect x="13" y="4" width="7" height="7" rx="2" />
    <rect x="4" y="13" width="7" height="7" rx="2" />
    <rect x="13" y="13" width="7" height="7" rx="2" />
  </svg>
)

/** Your face behind the counter: your photo, or your initial on your tag's colour. */
export function Avatar({ me, size = 36 }: { me: Me; size?: number }) {
  const [failed, setFailed] = useState<string | null>(null)
  return me.photo && me.photo !== failed ? (
    <img className={styles.dot} src={me.photo} ref={img => { if (img?.complete && !img.naturalWidth) setFailed(me.photo ?? null) }} onError={() => setFailed(me.photo ?? null)} alt="" width={size} height={size} style={{ width: size, height: size }} />
  ) : (
    <span className={styles.dot} style={{ background: me.ink, width: size, height: size }} aria-hidden="true">
      {me.name.trim().charAt(0)}
    </span>
  )
}

/** The café's own «آبی» mark and the name of the place. */
function Brand({ path }: { path: string }) {
  return (
    <Link href="/counter" className={styles.brand} aria-current={path === '/counter' ? 'page' : undefined}>
      <img src="/brand/logo-mark-paper.svg" alt="" width={30} height={32} className={styles.brandMark} />
      <span className={styles.brandText}>
        <b>پشت پیشخوان</b>
        <small>کافه آبی</small>
      </span>
      <Pending />
    </Link>
  )
}

/** A small window at the foot of the panel: the sky over the café at this hour, the time, the day. */
function NowWindow({ initial }: { initial: Now }) {
  const [now, setNow] = useState(initial)
  useEffect(() => {
    const t = setInterval(() => setNow(nowInTehran()), 20_000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className={styles.now} data-part={now.part} title={`${now.time} • ${now.date}`}>
      {/* folded, the hour stays: it slides out under the picture */}
      <span className={styles.nowPic} aria-hidden="true">
        <span className={styles.nowSky}>
          <i className={styles.nowOrb} />
          <svg className={styles.nowSea} viewBox="0 0 120 20" preserveAspectRatio="none">
            <path d="M0 9c10-5 20-5 30 0s20 5 30 0 20-5 30 0 20 5 30 0V20H0z" />
          </svg>
        </span>
        <span className={styles.nowMini}>
          <span>{now.time}</span>
        </span>
      </span>
      <span className={styles.nowText}>
        <time className={styles.nowTime}>{now.time}</time>
        <span className={styles.nowDate}>{now.date}</span>
      </span>
    </div>
  )
}

/**
 * The side panel (laptops and monitors): the café's mark, every section you can open, the hour,
 * and you. It folds to a slim strip of marks (remembered on this device) to give the work room.
 * The list scrolls without a bar: its edges fade, and small arrows say there is more above or below.
 */
export function SideRail({ rooms, me, now, slim: slimAtFirst }: { rooms: Room[]; me: Me; now: Now; slim: boolean }) {
  const badges = useBadges()
  const path = usePathname()
  const aside = useRef<HTMLElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [slim, setSlim] = useState(slimAtFirst)
  const [edges, setEdges] = useState({ above: false, below: false })
  const [tip, setTip] = useState<{ text: string; top: number } | null>(null)

  const measure = useCallback(() => {
    const el = list.current
    if (!el) return
    setEdges({ above: el.scrollTop > 4, below: el.scrollTop + el.clientHeight < el.scrollHeight - 4 })
  }, [])
  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (list.current) ro.observe(list.current)
    return () => ro.disconnect()
  }, [measure, slim])

  const fold = () => {
    const next = !slim
    setTip(null)
    document.cookie = `${SLIM_COOKIE}=${next ? '1' : '0'}; path=/counter; max-age=31536000; samesite=lax`
    // the panel slides to its new width (CSS); the marks stay put, the words fade
    setSlim(next)
    aside.current?.closest('[data-shell]')?.toggleAttribute('data-slim', next)
  }

  // folded: a room's name floats beside its mark while you point at it (or reach it with Tab)
  const show = (e: React.MouseEvent | React.FocusEvent, text: string) => {
    if (!slim || !aside.current) return
    const box = aside.current.getBoundingClientRect()
    const scale = box.height / aside.current.offsetHeight || 1
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setTip({ text, top: (r.top + r.height / 2 - box.top) / scale })
  }
  const hide = () => setTip(null)
  const tipProps = (text: string) => ({
    onMouseEnter: (e: React.MouseEvent) => show(e, text),
    onMouseLeave: hide,
    onFocus: (e: React.FocusEvent) => show(e, text),
    onBlur: hide,
  })

  return (
    <aside ref={aside} className={styles.side}>
      <div className={styles.sideHead}>
        <Brand path={path} />
      </div>
      <button type="button" className={`btn btn--ghost-light btn--round ${styles.slimBtn}`} onClick={fold} aria-pressed={slim} aria-label="جمع کردن منو" {...tipProps(slim ? 'باز کردن منو' : 'جمع کردن منو')}>
        {/* the panel (on the right) and an arrow the way it will go: into the edge to fold, out to open */}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
          <path d="M15 4.5v15" />
          <path className={styles.slimArrow} d="M8 9.5 10.5 12 8 14.5" />
        </svg>
      </button>
      <nav className={styles.rail} aria-label="پشت پیشخوان">
        <div className={styles.railFrame} data-above={edges.above || undefined} data-below={edges.below || undefined}>
          <button type="button" className={styles.moreUp} tabIndex={-1} aria-hidden="true" onClick={() => list.current?.scrollBy({ top: -180, behavior: 'smooth' })}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 14l5-5 5 5" />
            </svg>
          </button>
          <div ref={list} className={styles.railList} onScroll={measure}>
            <Link href="/counter" className={styles.railItem} aria-current={here(path, '/counter') ? 'page' : undefined} {...tipProps('خانه')} {...onHover}>
              <span className={styles.railHome}>{DOORS_ICON}</span>
              <span className={styles.railName}>خانه</span>
              <Pending />
            </Link>
            {RING_ORDER.map(({ ring, label }) => {
              const inRing = rooms.filter((r) => r.ring === ring)
              if (!inRing.length) return null
              return (
                <div key={ring} className={styles.railRing} role="group" aria-label={label}>
                  <span className={styles.railRingName} aria-hidden="true">
                    {label}
                  </span>
                  {inRing.map((r) => (
                    <Link key={r.key} href={r.href} className={styles.railItem} aria-current={here(path, r.href) ? 'page' : undefined} {...tipProps(r.short)} {...onHover}>
                      <span className={styles.railMark}>
                        <KeyChip name={r.key} className={styles.railBow} />
                        {(badges as Partial<Record<string, number>>)[r.key] ? <i className={styles.railDot} aria-hidden="true" /> : null}
                      </span>
                      <span className={styles.railName}>{r.short}</span>
                      {(badges as Partial<Record<string, number>>)[r.key] ? (
                        <span className={styles.badge}>
                          {toFaDigits((badges as Partial<Record<string, number>>)[r.key]!)}
                          <span className="sr-only"> منتظر</span>
                        </span>
                      ) : null}
                      <Pending />
                    </Link>
                  ))}
                </div>
              )
            })}
          </div>
          <button type="button" className={styles.more} tabIndex={-1} aria-hidden="true" onClick={() => list.current?.scrollBy({ top: 180, behavior: 'smooth' })}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 10l5 5 5-5" />
            </svg>
          </button>
        </div>
        <NowWindow initial={now} />
        <Link href="/counter/me" className={styles.meChip} aria-current={path.startsWith('/counter/me') ? 'page' : undefined} {...tipProps(me.name)}>
          <Avatar me={me} size={38} />
          <span className={styles.meText}>
            <span>
              <span className="sr-only">من، </span>
              {me.name}
            </span>
            {me.title && <small>{me.title}</small>}
          </span>
          <svg className={styles.meGo} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 7l-5 5 5 5" />
          </svg>
          <Pending />
        </Link>
      </nav>
      {tip && (
        <span className={styles.tip} style={{ top: tip.top }} aria-hidden="true">
          {tip.text}
        </span>
      )}
    </aside>
  )
}

/**
 * Phones and tablets. At the top, a slim bar: the café's mark goes home, your face is «من»; it
 * steps aside while you scroll down. At the thumb, one round key (its icon only) spreads every
 * section you can open in a sheet, one tap from any of them. It sinks out of the way while you scroll down.
 */
export function TopBar({ rooms, me }: { rooms: Room[]; me: Me }) {
  const badges = useBadges()
  const path = usePathname()
  const sheet = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(false)
  const waiting = Object.values(badges).reduce((a, b) => a + (b ?? 0), 0)

  // a new room arrived: the sheet folds away
  useEffect(() => {
    sheet.current?.close()
    setAway(false)
  }, [path])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setAway(y > last && y > 80)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // the sheet rises from the key and sinks back into it (CSS); the dialog closes once it has
  const shut = () => {
    const d = sheet.current
    if (!d?.open || d.dataset.closing) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return d.close()
    d.dataset.closing = '1'
    setOpen(false)
    setTimeout(() => {
      delete d.dataset.closing
      d.close()
    }, 200)
  }
  const toggle = () => {
    const d = sheet.current
    if (!d) return
    if (d.open) shut()
    else {
      d.showModal()
      setOpen(true)
    }
  }

  const tiles: { key: string; short: string; href: string; ring: string }[] = [{ key: 'doors', short: 'خانه', href: '/counter', ring: '' }, ...rooms]
  const inlineSections = path === '/counter/shifts' || path === '/counter/attendance'
  const sectionsKey = (
    <button type="button" className={styles.quick} data-inline={inlineSections || undefined}
      data-away={(!inlineSections && away && !open) || undefined}
      aria-haspopup="dialog" aria-expanded={open} aria-label="بخش‌ها" onClick={toggle}>
      <svg className={styles.quickIcon} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
      </svg>
      {waiting > 0 && (
        <span className={styles.ringDot}>
          {toFaDigits(waiting)}
          <span className="sr-only"> منتظر</span>
        </span>
      )}
    </button>
  )
  return (
    <>
      <header className={styles.top} data-away={(away && !open) || undefined}>
        <Brand path={path} />
        <nav className={styles.topNav} aria-label="پشت پیشخوان">
          <Link href="/counter/me" className={styles.topMe} aria-current={path.startsWith('/counter/me') ? 'page' : undefined}>
            <Avatar me={me} size={36} />
            <span className="sr-only">من، {me.name}</span>
            <Pending />
          </Link>
          {inlineSections && sectionsKey}
        </nav>
      </header>

      {!inlineSections && sectionsKey}

      <dialog
        ref={sheet}
        className={styles.ringSheet}
        aria-label="بخش‌ها"
        onClose={() => setOpen(false)}
        onCancel={(e) => {
          e.preventDefault()
          shut()
        }}
        onClick={(e) => e.target === e.currentTarget && shut()}
      >
        <div className={styles.ringSheetIn}>
          <span className={styles.ringHandle} aria-hidden="true" />
          <div className={styles.ringSheetTop}>
            <h2 className={styles.ringSheetTitle}>بخش‌ها</h2>
            <button type="button" className={styles.ringClose} onClick={shut} aria-label="بستن">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          {[{ ring: '', label: '' }, ...RING_ORDER].map(({ ring, label }) => {
            const inRing = tiles.filter((r) => r.ring === ring)
            if (!inRing.length) return null
            return (
              <section key={ring || 'home'} className={styles.ringGroupSheet} aria-label={label || 'خانه'}>
                {label && <h3>{label}</h3>}
                <div className={styles.ringKeys}>
                  {inRing.map((r, i) => (
                    <Link
                      key={r.key}
                      href={r.href}
                      className={styles.ringKeyLink}
                      {...onHover}
                      aria-current={here(path, r.href) ? 'page' : undefined}
                      style={{ '--i': i } as React.CSSProperties}
                      // another page: the sheet stays until that page arrives
                      onClick={() => here(path, r.href) && shut()}
                    >
                      {r.key === 'doors' ? <span className={styles.sheetHome}>{DOORS_ICON}</span> : <KeyChip name={r.key as KeyName} className={styles.sheetChip} />}
                      <span className={styles.ringKeyName}>{r.short}</span>
                      {badges[r.key as KeyName] ? <span className={styles.badge}>{toFaDigits(badges[r.key as KeyName]!)}</span> : null}
                      <Pending />
                    </Link>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </dialog>
    </>
  )
}
