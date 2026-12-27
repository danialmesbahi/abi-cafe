'use client'

import type { MemberView } from '@abi/contracts/members'
import { useCallback, useEffect, useRef, useState } from 'react'
import { setChoice } from '@/lib/theme'
import { Skel } from '@/ui/Skeleton'
import type { MemberCard } from '../card'
import { CardBook } from './CardBook'
import { CardHome } from './CardHome'
import { Ceremony } from './Ceremony'
import { Hero, pointsShare, type Moment } from './Hero'
import { Leagues } from './Leagues'
import { ProfileSheet, useProfileToast } from './ProfileParts'
import { SiteSettings } from './SiteSettings'
import { TabSettings } from './TabSettings'
import { fa } from './memberDates'
import type { Openable } from './openable'
import h from './home.module.css'
import s from './profile.module.css'

type Sheet = 'leagues' | 'book' | 'site'
const sheetOf = (o: Openable | null): Sheet | null => (o === 'leagues' || o === 'site' ? o : o === 'book' || o === 'points' || o === 'activity' ? 'book' : null)

type Last = { id: number; points: number; undone: boolean } | null

/** While the page is open, asks every few seconds whether a new line has reached the ledger. */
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
 * «کارت من»: one page, no tabs. The card and its صدف on top with the key for the till; under it
 * only what this guest needs now (a gift waiting, the date that keeps the league, missions, perks),
 * then the five leagues and the card's book as sheets, and the settings as a page of their own.
 * From 1024px the card stays put beside the rest.
 */
export function ProfileHome({ member, initial, start, welcome, onSaved, onOut }: { member: MemberView; initial: MemberCard | null; start: Openable | null; welcome: boolean; onSaved: (m: MemberView) => void; onOut: () => void }) {
  const [card, setCard] = useState(initial)
  // the site's look, kept on the card from «تنظیمات سایت», follows it to any phone it is opened on
  useEffect(() => setChoice(member.theme), [member.theme])
  const [failed, setFailed] = useState(false)
  const [settings, setSettings] = useState(start === 'settings')
  const [sheet, setSheet] = useState<Sheet | null>(sheetOf(start))
  const [moment, setMoment] = useState<Moment | null>(null)
  const cardRef = useRef(card)
  cardRef.current = card
  // the settings were opened from the card (so the phone's back key goes back to it)
  const pushed = useRef(false)
  const backKey = useRef<HTMLButtonElement>(null)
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

  // the phone's own back key leaves the settings the way it came
  useEffect(() => {
    const back = () => {
      pushed.current = false
      setSettings(new URL(window.location.href).searchParams.get('tab') === 'settings')
    }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  usePulse(Boolean(card), (l) => {
    const before = cardRef.current ? pointsShare(cardRef.current) : 0
    void read().then((fresh) => {
      if (!fresh) return
      if (l.undone) return say('یک مهر برگشت خورد.')
      setSheet(null)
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

  function openSettings() {
    setSheet(null)
    setSettings(true)
    const url = new URL(window.location.href)
    url.searchParams.set('tab', 'settings')
    window.history.pushState(window.history.state, '', url)
    pushed.current = true
    window.scrollTo({ top: 0 })
    requestAnimationFrame(() => backKey.current?.focus())
  }

  function closeSettings() {
    if (pushed.current) return window.history.back()
    setSettings(false)
    const url = new URL(window.location.href)
    url.searchParams.delete('tab')
    window.history.replaceState(window.history.state, '', url)
  }

  // signing out of this phone, from the card's own page (the settings have it too)
  const [leaving, setLeaving] = useState(false)
  async function signOut() {
    setLeaving(true)
    const res = await fetch('/api/public/members/logout', { method: 'POST' }).catch(() => null)
    setLeaving(false)
    if (res?.ok) onOut()
    else toast.fail('خروج نشد. دوباره امتحان کن.')
  }

  function seen() {
    setCard((c) => (c ? { ...c, seen: c.standing.tier } : c))
    void fetch('/api/public/members/seen', { method: 'POST', keepalive: true }).catch(() => undefined)
  }

  const tier = card?.standing.tier ?? 0
  const riteDue = card != null && tier > card.seen && !moment
  const dropped = card != null && tier < card.seen

  return (
    <div className={`wrap ${h.page}`}>
      <h1 className="sr-only">{member.name}</h1>
      <div className={h.side} data-away={settings || undefined}>
        {card ? <Hero member={member} card={card} moment={moment} explain={!settings && card.ledger.lines.length > 0} /> : !failed && <Skel kind="block" className={s.passWait} />}
      </div>

      <div className={h.main}>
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
        ) : settings ? (
          <section className={h.settings} aria-labelledby="settings-title">
            <header className={h.settingsHead}>
              <button ref={backKey} type="button" className={`btn btn--ghost btn--small ${h.backKey}`} onClick={closeSettings}>
                {/* back points to the start of the line: right, in Persian */}
                <span className={h.backArrow} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                برگشت به کارت
              </button>
              <div className={h.settingsTitle}>
                <h2 id="settings-title" className="display">
                  تنظیمات کارت
                </h2>
                <p>
                  اسم و چهره، کد کارت و حساب. ظاهر روز و شب سایت جداست و در «تنظیمات سایت» است.
                </p>
              </div>
            </header>
            <TabSettings member={member} card={card} toast={toast} onSaved={onSaved} onOut={onOut} onRenewed={() => void read()} />
          </section>
        ) : (
          <CardHome card={card} onDropRead={dropped ? seen : null} onLeagues={() => setSheet('leagues')} onBook={() => setSheet('book')} onSettings={openSettings} onSite={() => setSheet('site')} onSignOut={() => void signOut()} leaving={leaving} />
        )}
      </div>

      {card && (
        <ProfileSheet open={sheet === 'leagues'} title="پنج لیگ آبی" onClose={() => setSheet(null)}>
          <Leagues rules={card.club.rules} perks={card.club.perks} missions={card.club.missions} at={card.standing.tier} held={card.standing.held} />
        </ProfileSheet>
      )}
      {card && (
        <ProfileSheet open={sheet === 'book'} title="دفتر کارت" onClose={() => setSheet(null)}>
          <CardBook card={card} />
        </ProfileSheet>
      )}

      <SiteSettings
        open={sheet === 'site'}
        onClose={() => setSheet(null)}
        onPick={(theme) => {
          onSaved({ ...member, theme })
          void fetch('/api/public/members/me', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ theme }) }).catch(() => null)
        }}
      />

      <p className="sr-only" role="status">
        {moment ? `${fa(moment.points)} صدف به کارتت اضافه شد.` : ''}
      </p>
      {toast.view}
      {riteDue && <Ceremony member={member} card={card} onClose={seen} />}
    </div>
  )
}
