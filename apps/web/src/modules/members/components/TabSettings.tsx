'use client'

import { NAME_MAX } from '@abi/contracts/games'
import type { CharacterSlug, MemberView } from '@abi/contracts/members'
import Link from 'next/link'
import { useCallback, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { MemberCard } from '../card'
import { Digits } from './Hero'
import { FaceGrid, sendProfile } from './ProfileForm'
import { PhotoCrop } from './PhotoCrop'
import { Section } from './ProfileParts'
import s from './profile.module.css'

type Toast = { say: (text: string, undo?: () => void) => void; fail: (text: string) => void }

/** Asking the till for a card to hold: it goes on a list behind the counter, with the code to print. */
function PrintRow({ asked: was }: { asked: boolean }) {
  const [asked, setAsked] = useState(was)
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  async function ask() {
    setBusy(true)
    setBad(false)
    try {
      const res = await fetch('/api/public/members/print', { method: 'POST' })
      if (res.ok) setAsked(true)
      else setBad(true)
    } catch {
      setBad(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      {bad && <p className="notice notice--error">نرسید. دوباره امتحان کن.</p>}
      <div className={s.keys}>
        <button type="button" className="btn btn--ghost" disabled={asked || busy} onClick={() => void ask()}>
          {asked ? 'درخواستت رسید' : 'کارت چاپی می‌خواهم'}
        </button>
      </div>
    </>
  )
}

/**
 * The name on the card, as a plain field that always shows it: change it and «ذخیره اسم» appears
 * with «انصراف»; Enter keeps it, Esc puts the old one back. Nothing to open first.
 */
function NameRow({ name, onSave }: { name: string; onSave: (n: string) => Promise<string | null> }) {
  const [draft, setDraft] = useState(name)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  // the name changed elsewhere (undo, another tab): the field follows while nothing is being typed
  const [was, setWas] = useState(name)
  if (name !== was) {
    setWas(name)
    setDraft(name)
  }
  const changed = draft.trim() !== name

  function reset() {
    setDraft(name)
    setError(null)
  }
  async function keep(e: React.FormEvent) {
    e.preventDefault()
    const n = draft.trim()
    if (n === name) return reset()
    if (n.length < 2) return setError('یک اسم دو حرفی یا بیشتر.')
    setBusy(true)
    const bad = await onSave(n)
    setBusy(false)
    setError(bad)
  }

  return (
    <form className={s.nameForm} onSubmit={keep} noValidate>
      <div className="field">
        <label htmlFor="card-name">اسم روی کارت</label>
        <div className="searchfield">
          <input
            id="card-name"
            maxLength={NAME_MAX}
            autoComplete="nickname"
            enterKeyHint="done"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value)
              setError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && changed) {
                e.preventDefault()
                reset()
              }
            }}
            aria-describedby="card-name-help card-name-error"
          />
        </div>
        <small id="card-name-help" className={s.meta}>
          تا {toFaDigits(NAME_MAX)} حرف.
        </small>
      </div>
      <div id="card-name-error" role="alert">
        {error && <p className="notice notice--error">{error}</p>}
      </div>
      {changed && (
        <div className={s.keys}>
          <button type="submit" className="btn btn--small" disabled={busy}>
            {busy ? 'در حال ذخیره…' : 'ذخیره اسم'}
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={reset}>
            انصراف
          </button>
        </div>
      )}
    </form>
  )
}

export function TabSettings({ member, card, toast, onSaved, onOut, onRenewed }: { member: MemberView; card: MemberCard; toast: Toast; onSaved: (m: MemberView) => void; onOut: () => void; onRenewed: () => void }) {
  const [marketing, setMarketing] = useState(card.marketing)
  const [cropping, setCropping] = useState<File | null>(null)
  const [tearing, setTearing] = useState(false)
  const [renewing, setRenewing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [outBad, setOutBad] = useState(false)
  const stopCrop = useCallback(() => setCropping(null), [])
  const badCrop = useCallback(() => {
    setCropping(null)
    toast.fail('این عکس باز نشد. یک عکس دیگر امتحان کن.')
  }, [toast])

  /** Saves at once and offers the way back: the old photo is fetched first so «برگردون» can restore it. */
  async function commit(change: { name?: string; avatar?: string; photo?: Blob | null }, said: string): Promise<string | null> {
    const was = member
    let oldPhoto: Blob | null = null
    if (change.photo !== undefined && was.photo) oldPhoto = await fetch(was.photo).then((r) => (r.ok ? r.blob() : null)).catch(() => null)
    try {
      const next = await sendProfile({ name: change.name ?? was.name, avatar: change.avatar ?? was.avatar, ...(change.photo !== undefined ? { photo: change.photo } : {}) })
      onSaved(next)
      toast.say(said, () => {
        const back = { name: was.name, avatar: was.avatar, ...(change.photo !== undefined ? { photo: oldPhoto } : {}) }
        sendProfile(back)
          .then(onSaved)
          .catch((e: Error) => toast.fail(e.message))
      })
      return null
    } catch (e) {
      return (e as Error).message
    }
  }
  const quietly = (p: Promise<string | null>) => void p.then((bad) => bad && toast.fail(bad))

  async function toggle(on: boolean) {
    setMarketing(on)
    const res = await fetch('/api/public/members/me', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ marketing: on }) }).catch(() => null)
    if (res?.ok) toast.say('ذخیره شد.')
    else {
      setMarketing(!on)
      toast.fail('نشد. دوباره امتحان کن.')
    }
  }
  async function renew() {
    setBusy(true)
    const res = await fetch('/api/public/members/renew', { method: 'POST' }).catch(() => null)
    setBusy(false)
    if (!res?.ok) return toast.fail('نشد. دوباره امتحان کن.')
    setRenewing(false)
    onRenewed()
    toast.say('کد تازه ساخته شد. کد قبلی دیگر کار نمی‌کند.')
  }
  async function leave(how: 'out' | 'tear') {
    setBusy(true)
    setOutBad(false)
    try {
      const res = how === 'out' ? await fetch('/api/public/members/logout', { method: 'POST' }) : await fetch('/api/public/members/me', { method: 'DELETE' })
      if (res.ok) onOut()
      else setOutBad(true)
    } catch {
      setOutBad(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className={`${s.tabBody} ${s.settings}`}>
      <Section title="روی کارت" icon="face" lead="اسم و چهره‌ای که روی کارتت و در بازی‌ها دیده می‌شود.">
        <NameRow name={member.name} onSave={(name) => commit({ name }, 'اسمت عوض شد.')} />
        <div className={s.hair} />
        <p className={s.label}>چهره کارت</p>
        <FaceGrid
          avatar={member.avatar}
          hasPhoto={Boolean(member.photo)}
          photoUrl={member.photo}
          onAvatar={(a: CharacterSlug) => quietly(commit({ avatar: a, ...(member.photo ? { photo: null } : {}) }, 'چهره‌ات عوض شد.'))}
          onFile={setCropping}
          onNoPhoto={() => quietly(commit({ photo: null }, 'عکس برداشته شد.'))}
        />
        {cropping && (
          <PhotoCrop
            file={cropping}
            onCancel={stopCrop}
            onBad={badCrop}
            onDone={(blob) => {
              setCropping(null)
              quietly(commit({ photo: blob }, 'عکست گذاشته شد.'))
            }}
          />
        )}
      </Section>
      <div className={s.settingsSide}>
        <Section title="کد کارت" icon="card" lead="صندوق با همین کد کارتت را پیدا می‌کند و صدف می‌زند.">
          <Digits code={card.pass.code} />
          <p className={s.meta}>کد کارتت ثابت است و روی کارت چاپی هم همین می‌آید.</p>
          <PrintRow asked={card.printAsked} />
          <div className={s.hair} />
          {renewing ? (
            <div className="notice" role="group" aria-label="کد تازه">
              <p>کد فعلی همین حالا از کار می‌افتد و اگر کارت چاپی داری باید دوباره چاپ شود.</p>
              <div className={s.keys}>
                <button type="button" className="btn" disabled={busy} onClick={() => void renew()}>
                  بله، کد تازه بساز
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setRenewing(false)}>
                  نه، بماند
                </button>
              </div>
            </div>
          ) : (
            <div className={s.quiet}>
              <p className={s.meta}>کارتت گم شد یا کسی کدت را دارد؟</p>
              <button type="button" className="btn btn--ghost btn--small" onClick={() => setRenewing(true)}>
                کد تازه بساز
              </button>
            </div>
          )}
        </Section>
        <Section title="حساب" icon="phone" lead="شماره‌ای که با آن وارد می‌شوی، پیامک‌ها و خروج.">
          <div className={s.phoneRow}>
            <span className={s.label}>
              شماره موبایل
            </span>
            <b className={`num ${s.phone}`} dir="ltr">
              {toFaDigits(card.phone)}
            </b>
          </div>
          <label className="check">
            <input type="checkbox" checked={marketing} onChange={(e) => void toggle(e.target.checked)} />
            <span>پیامک خبرهای آبی را می‌خواهم</span>
          </label>
          <button type="button" className={`btn btn--ghost ${s.outKey}`} disabled={busy} onClick={() => void leave('out')}>
            خروج از این گوشی
          </button>
          <div className={s.hair} />
          {tearing ? (
            <div className="notice notice--error" role="group" aria-label="پاک کردن حساب">
              <p>کارت، شماره، عکس و صدف‌هایت پاک می‌شود و برنمی‌گردد. صداهایت می‌مانند، بی‌نام.</p>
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
            <div className={s.quiet}>
              <p className={s.meta}>کارت و صدف‌ها برای همیشه پاک می‌شود.</p>
              <button type="button" className={`btn btn--ghost btn--small ${s.redKey}`} onClick={() => setTearing(true)}>
                پاک کردن حساب
              </button>
            </div>
          )}
          {outBad && <p className="notice notice--error">نشد. دوباره امتحان کن.</p>}
        </Section>
        <p className={s.meta}>
          چه چیزی از کارتت نگه می‌داریم؟{' '}
          <Link href="/privacy#card" className="link-ink">
            حریم خصوصی آبی
          </Link>
        </p>
      </div>
    </div>
  )
}
