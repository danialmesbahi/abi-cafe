'use client'

import { avatarSrc } from '@abi/contracts/games'
import type { MemberView } from '@abi/contracts/members'
import { useCallback, useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Skel } from '@/ui/Skeleton'
import type { MemberCard } from '../card'
import { RANKS, memberNoLabel } from '../ranks'
import { Ceremony } from './Ceremony'
import { PassPanel, type Moment } from './PassPanel'
import { Face, useProfileToast } from './ProfileParts'
import { TabActivity } from './TabActivity'
import { TabCard } from './TabCard'
import { TabPoints } from './TabPoints'
import { TabSettings } from './TabSettings'
import { fa } from './memberDates'
import s from './profile.module.css'

const sinceMonth = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', timeZone: 'Asia/Tehran' })
const sinceYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })
const since = (iso: string) => `${sinceMonth.format(new Date(iso))} ${sinceYear.format(new Date(iso))}`

const G = (d: string) => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const TABS = [
  { id: 'card', label: 'کارت', icon: G('M2.5 5.5h15v9h-15z M2.5 9h15') },
  { id: 'points', label: 'امتیاز', icon: G('M3 16V11h4v5 M8 16V7h4v9 M13 16V4h4v12') },
  { id: 'activity', label: 'فعالیت', icon: G('M2.5 10.5h3.2l2-5.5 4 10 2-4.5h3.8') },
  { id: 'settings', label: 'تنظیمات', icon: G('M4 6h7 M15 6h1 M4 14h1 M9 14h7 M13 6a2 2 0 1 0 0 .01 M7 14a2 2 0 1 0 0 .01') },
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

function useWide() {
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const m = matchMedia('(min-width: 1024px)')
    const read = () => setWide(m.matches)
    read()
    m.addEventListener('change', read)
    return () => m.removeEventListener('change', read)
  }, [])
  return wide
}

type Last = { id: number; points: number; undone: boolean } | null

/** While the code is up, asks every few seconds whether a new line has reached the ledger. */
function usePulse(on: boolean, onNew: (l: NonNullable<Last>) => void) {
  const seen = useRef<number | undefined>(undefined)
  const said = useRef(onNew)
  said.current = onNew
  useEffect(() => {
    if (!on) return
    let dead = false
    let timer = 0
    const began = Date.now()
    const again = () => {
      if (!dead) timer = window.setTimeout(tick, Date.now() - began < 300_000 ? 3500 : 12_000)
    }
    async function tick() {
      if (document.visibilityState === 'visible') {
        try {
          const res = await fetch('/api/public/members/pulse', { cache: 'no-store' })
          if (res.ok && !dead) {
            const { last } = (await res.json()) as { last: Last }
            const id = last?.id ?? 0
            if (seen.current === undefined) seen.current = id
            else if (id !== seen.current && last) {
              seen.current = id
              said.current(last)
            }
          }
        } catch {
          /* the next tick asks again */
        }
      }
      again()
    }
    void tick()
    return () => {
      dead = true
      clearTimeout(timer)
    }
  }, [on])
}

/**
 * «کارت من»: who you are, the card and the code for the till, then four tabs. On a phone that is
 * one column with the tabs held under the header; from 1024px the card and the code stay put in a
 * side panel and the tabs use the rest of the width. The tab is in the address and remembered.
 */
export function ProfileHome({ member, initial, startTab, welcome, onSaved, onOut }: { member: MemberView; initial: MemberCard | null; startTab: TabId | null; welcome: boolean; onSaved: (m: MemberView) => void; onOut: () => void }) {
  const [card, setCard] = useState(initial)
  const [failed, setFailed] = useState(false)
  const [tab, setTab] = useState<TabId>(startTab ?? 'card')
  const [moment, setMoment] = useState<Moment | null>(null)
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({})
  const cardRef = useRef(card)
  cardRef.current = card
  const wide = useWide()
  const toast = useProfileToast()
  const { say } = toast

  const read = useCallback(async () => {
    try {
      const r = await fetch('/api/public/members/me', { cache: 'no-store' })
      const b = r.ok ? ((await r.json()) as { card?: MemberCard }) : null
      if (b?.card) {
        setCard(b.card)
        setFailed(false)
        return b.card
      }
      if (!cardRef.current) setFailed(true)
    } catch {
      if (!cardRef.current) setFailed(true)
    }
    return null
  }, [])

  // the last tab comes back only when the address doesn't name one
  useEffect(() => {
    if (startTab) return
    const last = recall()
    if (last) setTab(last)
  }, [startTab])

  useEffect(() => {
    if (welcome) say(`خوش برگشتی، ${member.name}`)
    // only when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // a stamp lands while the phone is in the guest's pocket: read the card again when they come back
  useEffect(() => {
    if (!initial) void read()
    const seen = () => {
      if (document.visibilityState === 'visible') void read()
    }
    document.addEventListener('visibilitychange', seen)
    return () => document.removeEventListener('visibilitychange', seen)
  }, [initial, read])

  usePulse(Boolean(card) && (wide || tab === 'card'), (l) => {
    const before = cardRef.current?.standing.next?.fraction ?? 0
    void read().then((fresh) => {
      if (!fresh) return
      if (l.undone) return say('یک مهر برگشت خورد.')
      setMoment({ id: l.id, points: l.points, from: before })
      navigator.vibrate?.([18, 40, 30])
    })
  })

  // the stamp's moment passes by itself
  useEffect(() => {
    if (!moment) return
    const t = window.setTimeout(() => setMoment(null), 3800)
    return () => clearTimeout(t)
  }, [moment])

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

  function seen() {
    setCard((c) => (c ? { ...c, seen: c.standing.tier } : c))
    void fetch('/api/public/members/seen', { method: 'POST', keepalive: true }).catch(() => undefined)
  }

  const tier = card?.standing.tier ?? 0
  const rank = RANKS[tier]!.name
  const riteDue = card != null && tier > card.seen && !moment
  const dropped = card != null && tier < card.seen

  return (
    <div className={`wrap ${s.page}`}>
      <aside className={s.side}>
        <header className={s.identity}>
          <Face src={member.photo ?? avatarSrc(member.avatar)} photo={Boolean(member.photo)} size={60} />
          <div className={s.identityText}>
            <h1 className={`display ${s.name}`}>{member.name}</h1>
            <p className={s.meta}>
              {card?.no != null && <>عضو {toFaDigits(memberNoLabel(card.no))}، </>}از {since(member.since)}
            </p>
          </div>
          {card && (
            <span className="eyebrow-chip">
              <i className={s.dot} aria-hidden="true" />
              {rank}
            </span>
          )}
        </header>
        <div className={s.passSpot} data-here={tab === 'card' || undefined}>
          {card ? <PassPanel member={member} card={card} on={wide || tab === 'card'} moment={moment} /> : !failed && <Skel kind="block" className={s.passWait} />}
        </div>
      </aside>

      <div className={s.main}>
        <div className={`signboard ${s.tabsBar}`}>
          <div className={s.tabs} role="tablist" aria-label="بخش‌های پروفایل" onKeyDown={keys}>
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
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className={s.panel} key={tab}>
          {!card ? (
            failed ? (
              <div className={s.emptyBox}>
                <p className={s.empty}>کارتت نیامد. اینترنتت را ببین و دوباره امتحان کن.</p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setFailed(false)
                    void read()
                  }}
                >
                  دوباره
                </button>
              </div>
            ) : (
              <Skel kind="block" className={s.waiting} />
            )
          ) : (
            <>
              {tab === 'card' && <TabCard card={card} rank={rank} seenMore={() => go('points')} onDropRead={dropped ? seen : null} />}
              {tab === 'points' && <TabPoints card={card} rank={rank} />}
              {tab === 'activity' && <TabActivity card={card} />}
              {tab === 'settings' && <TabSettings member={member} card={card} toast={toast} onSaved={onSaved} onOut={onOut} onRenewed={() => void read()} />}
            </>
          )}
        </div>
      </div>

      <p className="sr-only" role="status">
        {moment ? `${fa(moment.points)} امتیاز به کارتت اضافه شد.` : ''}
      </p>
      {toast.view}
      {riteDue && <Ceremony member={member} card={card} onClose={seen} />}
    </div>
  )
}
