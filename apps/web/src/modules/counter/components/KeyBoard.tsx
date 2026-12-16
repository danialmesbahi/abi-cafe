'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { KEY_NAMES, KEYS, PRESETS, presetOf, TAG_INKS, type KeyName } from '@/modules/identity/keys'
import { createPersonAction, resetPasswordAction, setActiveAction, setKeysAction, updateTagAction } from '../actions'
import { RING_ORDER } from '../roomList'
import { PersonButton } from '../people/PersonSheet'
import { PhotoZoom } from '../people/PhotoZoom'
import pp from '../people/people.module.css'
import { KeyChip, TAG_FACE } from './KeyArt'
import styles from './counter.module.css'

export interface PersonVM {
  id: number
  name: string
  username: string | null
  title: string | null
  tagInk: string
  keys: KeyName[]
  active: boolean
  mustChangePassword: boolean
  isMe: boolean
  /** their own photo (a small square), when they have put one up */
  photo?: string | null
  /** the same photo, whole: opens large from the person's sheet */
  photoLarge?: string | null
}

type Toast = { text: string; tone?: 'error'; undo?: () => void }
const TAG_NAME: Record<string, string> = { sky: 'آبی آسمانی', cream: 'کرم', vermilion: 'سفالی', tile: 'آبی کاشی', saffron: 'زعفرانی', palm: 'سینیزی' }
const ordered = (keys: Iterable<KeyName>) => {
  const set = new Set(keys)
  return KEY_NAMES.filter((k) => set.has(k))
}
const label = (k: KeyName) => KEYS.find((x) => x.key === k)!.label
const roleOf = (p: PersonVM) => p.title || (presetOf(p.keys) ? PRESETS.find((x) => x.preset === presetOf(p.keys))!.label : '')

function Face({ p, size }: { p: Pick<PersonVM, 'name' | 'photo' | 'tagInk'>; size: number }) {
  return p.photo ? (
    <img className={styles.memberFace} src={p.photo} alt="" width={size} height={size} style={{ width: size, height: size }} />
  ) : (
    <span className={styles.memberFace} style={{ width: size, height: size, background: TAG_FACE[p.tagInk] ?? TAG_FACE.sky }} aria-hidden="true">
      {p.name.trim().charAt(0)}
    </span>
  )
}

/**
 * «کارکنان و دسترسی‌ها»: everyone who works at the café, as a card with their face, their role
 * and the marks of the sections they may open. Tap someone to change what they can do.
 */
export function KeyBoard({ people: initial, loginUrl, hidden = [] }: { people: PersonVM[]; loginUrl: string; hidden?: KeyName[] }) {
  const router = useRouter()
  const [people, setPeople] = useState(initial)
  const [openId, setOpenId] = useState<number | null>(null)
  const [creating, setCreating] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => setPeople(initial), [initial])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), toast.undo ? 6000 : 4000)
    return () => clearTimeout(t)
  }, [toast])

  const patch = (id: number, p: Partial<PersonVM>) => setPeople((all) => all.map((x) => (x.id === id ? { ...x, ...p } : x)))
  const working = people.filter((p) => p.active)
  const away = people.filter((p) => !p.active)
  const open = people.find((p) => p.id === openId) ?? null

  /** Give someone a set of access, with a receipt and an undo. */
  const applyKeys = async (p: PersonVM, next: KeyName[], text: string) => {
    const before = p.keys
    patch(p.id, { keys: ordered(next) })
    const r = await setKeysAction(p.id, next)
    if (!r.ok) {
      patch(p.id, { keys: before })
      setToast({ text: r.error, tone: 'error' })
      return
    }
    patch(p.id, { keys: ordered(r.keys) })
    setToast({
      text,
      undo: async () => {
        patch(p.id, { keys: before })
        const back = await setKeysAction(p.id, before)
        if (!back.ok) setToast({ text: back.error, tone: 'error' })
        else setToast({ text: 'برگشت به حالت قبل.' })
      },
    })
  }

  const setActive = async (p: PersonVM, active: boolean) => {
    patch(p.id, { active })
    if (!active) setOpenId(null)
    const r = await setActiveAction(p.id, active)
    if (!r.ok) {
      patch(p.id, { active: !active })
      setToast({ text: r.error, tone: 'error' })
      return
    }
    setToast({
      text: active ? `${p.name} دوباره در کافه است.` : `${p.name} کنار گذاشته شد؛ دیگر نمی‌تواند وارد شود.`,
      undo: active ? undefined : () => void setActive({ ...p, active: false }, true),
    })
  }

  return (
    <>
      <ul className={styles.crew}>
        {working.map((p) => (
          <li key={p.id}>
            <button type="button" className={styles.member} onClick={() => setOpenId(p.id)} aria-haspopup="dialog">
              <Face p={p} size={52} />
              <span className={styles.memberWho}>
                <span className={styles.memberName}>
                  {p.name}
                  {p.isMe && <span className={styles.memberBadge}>خودت</span>}
                </span>
                <span className={styles.memberRole}>
                  {roleOf(p) || 'بدون عنوان'}
                </span>
              </span>
              {p.mustChangePassword && <span className={styles.memberWait}>منتظر اولین ورود</span>}
              <span className={styles.memberMarks} aria-label={`${p.keys.length.toLocaleString('fa-IR')} دسترسی`}>
                {p.keys.slice(0, 7).map((k) => (
                  <KeyChip key={k} name={k} className={styles.memberMark} />
                ))}
                {p.keys.length > 7 && <span className={styles.memberMore}>+{(p.keys.length - 7).toLocaleString('fa-IR')}</span>}
              </span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" className={`${styles.member} ${styles.memberNew}`} onClick={() => setCreating(true)} aria-haspopup="dialog" aria-label="حساب تازه برای یک نفر جدید">
            <span className={styles.memberPlus} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span className={styles.memberWho}>
              <span className={styles.memberName}>نفر تازه</span>
              <span className={styles.memberRole}>ساختن حساب برای یک همکار</span>
            </span>
          </button>
        </li>
      </ul>

      {away.length > 0 && (
        <details className={styles.away}>
          <summary>کنار گذاشته‌شده‌ها ({away.length.toLocaleString('fa-IR')})</summary>
          <ul>
            {away.map((p) => (
              <li key={p.id}>
                <PersonButton person={{ id: p.id, name: p.name, title: p.title, ink: TAG_FACE[p.tagInk] ?? TAG_FACE.sky, photo: p.photo }} className={styles.awayWho}>
                  <Face p={p} size={36} />
                  <span>
                    {p.name}
                    {p.title ? ` • ${p.title}` : ''}
                  </span>
                </PersonButton>
                <button type="button" className="btn btn--ghost-light" onClick={() => void setActive(p, true)}>
                  برگرداندن
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}

      <PersonSheet
        hidden={hidden}
        person={open}
        onClose={() => setOpenId(null)}
        onKeys={applyKeys}
        onDeactivate={(p) => void setActive(p, false)}
        onSaved={(id, p) => {
          patch(id, p)
          setToast({ text: 'به‌روز شد.' })
        }}
        onError={(text) => setToast({ text, tone: 'error' })}
      />
      <NewPersonSheet
        open={creating}
        loginUrl={loginUrl}
        onClose={(created) => {
          setCreating(false)
          if (created) router.refresh() // show the new card; nothing to reload after a cancel
        }}
      />

      {toast && (
        <div className={styles.toast} role="status" data-tone={toast.tone}>
          <span>{toast.text}</span>
          {toast.undo && (
            <button type="button" className={styles.undo} onClick={() => (toast.undo!(), setToast(null))}>
              برگردان
            </button>
          )}
        </div>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ one person */

function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  const props = {
    ref,
    onCancel: (e: React.SyntheticEvent) => {
      e.preventDefault()
      onClose()
    },
    onClick: (e: React.MouseEvent) => {
      if (e.target === ref.current) onClose()
    },
  }
  return props
}

function Swatches({ ink, onPick, labelledBy }: { ink: string; onPick: (t: string) => void; labelledBy: string }) {
  return (
    <div className={styles.swatches} role="radiogroup" aria-labelledby={labelledBy}>
      {TAG_INKS.map((t) => (
        <button key={t} type="button" role="radio" aria-checked={ink === t} aria-label={TAG_NAME[t]} className={styles.swatch} style={{ background: TAG_FACE[t] }} onClick={() => onPick(t)} />
      ))}
    </div>
  )
}

function PersonSheet({
  hidden,
  person,
  onClose,
  onKeys,
  onDeactivate,
  onSaved,
  onError,
}: {
  /** keys whose rooms are switched off in «موتورخانه»: not offered while off */
  hidden: KeyName[]
  person: PersonVM | null
  onClose: () => void
  onKeys: (p: PersonVM, keys: KeyName[], text: string) => Promise<void>
  onDeactivate: (p: PersonVM) => void
  onSaved: (id: number, p: Partial<PersonVM>) => void
  onError: (text: string) => void
}) {
  const dialog = useDialog(Boolean(person), onClose)
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [ink, setInk] = useState('sky')
  const [confirmOff, setConfirmOff] = useState(false)
  const [ticket, setTicket] = useState<string | null>(null)
  const [zoom, setZoom] = useState(false)
  const [pending, start] = useTransition()

  useEffect(() => {
    if (!person) return
    setName(person.name)
    setTitle(person.title ?? '')
    setInk(person.tagInk)
    setConfirmOff(false)
    setTicket(null)
    setZoom(false)
  }, [person?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!person) return <dialog className={styles.sheet} {...dialog} aria-label="دسترسی‌ها" />
  const p = person
  const dirty = name.trim() !== p.name || title.trim() !== (p.title ?? '') || ink !== p.tagInk
  const current = presetOf(p.keys)

  return (
    <>
      <dialog className={styles.sheet} {...dialog} aria-labelledby="person-title">
        <div className={styles.sheetIn}>
          <div className={styles.sheetTop}>
            {p.photo ? (
              <button type="button" className={`${pp.faceKey} ${styles.sheetFace}`} onClick={() => setZoom(true)} aria-haspopup="dialog" aria-label={`دیدن عکس ${p.name} در اندازه بزرگ`}>
                <Face p={{ ...p, tagInk: ink }} size={52} />
              </button>
            ) : (
              <Face p={{ ...p, tagInk: ink }} size={52} />
            )}
            <h2 id="person-title" className={styles.sheetTitle}>
              دسترسی‌های {p.name}
            </h2>
            <button type="button" className={`btn btn--ghost btn--round ${styles.sheetClose}`} onClick={onClose} aria-label="بستن">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className={styles.rowFields}>
            <div className="field">
              <label htmlFor="person-name">نام</label>
              <input id="person-name" className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="person-role">عنوان</label>
              <input id="person-role" className="input" value={title} placeholder="مثلاً باریستا" onChange={(e) => setTitle(e.target.value)} />
            </div>
          </div>
          <div className="field">
            <span className="label" id="person-ink">
              رنگ (وقتی عکس ندارد)
            </span>
            <Swatches ink={ink} onPick={setInk} labelledBy="person-ink" />
          </div>
          {dirty && (
            <button
              type="button"
              className="btn"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  const r = await updateTagAction(p.id, { name, title, tagInk: ink })
                  if (r.ok) onSaved(p.id, { name: name.trim(), title: title.trim() || null, tagInk: ink })
                  else onError(r.error)
                })
              }
            >
              ذخیره
            </button>
          )}

          <div className="field">
            <span className="label">دسترسی‌های آماده</span>
            <div className={styles.presets}>
              {PRESETS.map((pr) => (
                <button
                  key={pr.preset}
                  type="button"
                  className={styles.preset}
                  aria-pressed={current === pr.preset}
                  onClick={() => void onKeys(p, [...pr.keys], `دسترسی‌های «${pr.label}» به ${p.name} داده شد.`)}
                  disabled={p.isMe && !pr.keys.includes('staff')}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>

          {RING_ORDER.map((ring) => (
            <div key={ring.ring} className={styles.ringGroup}>
              <span className={styles.ringName}>{ring.label}</span>
              <div className={styles.keys}>
                {KEYS.filter((k) => k.ring === ring.ring && !hidden.includes(k.key)).map((k) => {
                  const held = p.keys.includes(k.key)
                  const locked = p.isMe && k.key === 'staff'
                  return (
                    <button
                      key={k.key}
                      type="button"
                      role="switch"
                      aria-checked={held}
                      className={styles.keySwitch}
                      disabled={locked}
                      title={locked ? 'دسترسی «کارکنان» را نمی‌شود از خودتان گرفت.' : undefined}
                      onClick={() =>
                        void onKeys(
                          p,
                          held ? p.keys.filter((x) => x !== k.key) : [...p.keys, k.key],
                          held ? `دسترسی «${label(k.key)}» از ${p.name} گرفته شد.` : `دسترسی «${label(k.key)}» به ${p.name} داده شد.`,
                        )
                      }
                    >
                      <KeyChip name={k.key} className={styles.switchMark} />
                      <strong>{k.label}</strong>
                      <small>{k.hint}</small>
                      <span className={styles.switchKnob} aria-hidden="true" />
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          {ticket && <TempTicket username={p.username ?? ''} password={ticket} loginUrl={typeof location !== 'undefined' ? `${location.origin}/counter/login` : '/counter/login'} />}

          <div className={styles.sheetActions}>
            <button
              type="button"
              className="btn btn--ghost"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  const r = await resetPasswordAction(p.id)
                  if (r.ok) setTicket(r.tempPassword)
                  else onError(r.error)
                })
              }
            >
              رمز یک‌بارمصرف تازه
            </button>
            {!p.isMe &&
              (confirmOff ? (
                <button type="button" className="btn btn--clay" onClick={() => onDeactivate(p)}>
                  مطمئنم، کنار بگذار
                </button>
              ) : (
                <button type="button" className="btn btn--clay" onClick={() => setConfirmOff(true)}>
                  کنار گذاشتن
                </button>
              ))}
          </div>
        </div>
      </dialog>
      <PhotoZoom open={zoom} onClose={() => setZoom(false)} src={p.photoLarge ?? p.photo ?? null} placeholder={p.photo} name={p.name} />
    </>
  )
}

/* ------------------------------------------------------------------ someone new */

function NewPersonSheet({ open, onClose, loginUrl }: { open: boolean; onClose: (created: boolean) => void; loginUrl: string }) {
  const [done, setDone] = useState<{ username: string; password: string } | null>(null)
  const close = () => onClose(Boolean(done))
  const dialog = useDialog(open, close)
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [title, setTitle] = useState('')
  const [preset, setPreset] = useState<(typeof PRESETS)[number]['preset']>('barista')
  const [ink, setInk] = useState<string>('sky')
  const [error, setError] = useState<string | null>(null)
  const [pending, start] = useTransition()

  useEffect(() => {
    if (open) return
    setName('')
    setUsername('')
    setTitle('')
    setPreset('barista')
    setInk('sky')
    setError(null)
    setDone(null)
  }, [open])

  return (
    <dialog className={styles.sheet} {...dialog} aria-labelledby="new-title">
      <div className={styles.sheetIn}>
        <div className={styles.sheetTop}>
          <h2 id="new-title" className={styles.sheetTitle}>
            {done ? 'حساب آماده است' : 'نفر تازه'}
          </h2>
          <button type="button" className={`btn btn--ghost btn--round ${styles.sheetClose}`} onClick={close} aria-label="بستن">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {done ? (
          <>
            <TempTicket username={done.username} password={done.password} loginUrl={loginUrl} />
            <button type="button" className="btn" onClick={close}>
              تمام
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setError(null)
              start(async () => {
                const pr = PRESETS.find((x) => x.preset === preset)!
                const r = await createPersonAction({ name, username, title, keys: [...pr.keys], tagInk: ink })
                if (r.ok) {
                  setDone({ username: r.username, password: r.tempPassword })
                } else setError(r.error)
              })
            }}
            style={{ display: 'grid', gap: 14 }}
          >
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
            <div className={styles.rowFields}>
              <div className="field">
                <label htmlFor="new-name">نام</label>
                <input id="new-name" className="input" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="off" />
              </div>
              <div className="field">
                <label htmlFor="new-user">نام کاربری (انگلیسی)</label>
                <input
                  id="new-user"
                  className="input"
                  dir="ltr"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ''))}
                  required
                  minLength={3}
                  maxLength={24}
                  autoCapitalize="none"
                  autoComplete="off"
                  placeholder="sara"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="new-role">عنوان (اختیاری)</label>
              <input id="new-role" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثلاً باریستا" />
            </div>
            <div className="field">
              <span className="label">دسترسی‌های شروع</span>
              <div className={styles.presets}>
                {PRESETS.map((pr) => (
                  <button key={pr.preset} type="button" className={styles.preset} aria-pressed={preset === pr.preset} onClick={() => setPreset(pr.preset)}>
                    {pr.label}
                  </button>
                ))}
              </div>
              <span className={styles.hint} style={{ textAlign: 'start' }}>
                بعداً هر دسترسی را می‌شود داد یا گرفت.
              </span>
            </div>
            <div className="field">
              <span className="label" id="new-ink">
                رنگ (وقتی عکس ندارد)
              </span>
              <Swatches ink={ink} onPick={setInk} labelledBy="new-ink" />
            </div>
            <button type="submit" className="btn" disabled={pending}>
              {pending ? 'در حال ساختن…' : 'ساختن حساب'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}

/* ------------------------------------------------------------------ the one-time card */

function TempTicket({ username, password, loginUrl }: { username: string; password: string; loginUrl: string }) {
  const [copied, setCopied] = useState(false)
  const text = `ورود به «پشت پیشخوان» کافه آبی\n${loginUrl}\nنام کاربری: ${username}\nرمز یک‌بارمصرف: ${password}`
  return (
    <div className={styles.ticket}>
      <span className={styles.ticketUser} dir="ltr">
        {username}
      </span>
      <span className={styles.ticketPw}>{password}</span>
      <span className={styles.ticketNote}>این رمز فقط همین یک بار دیده می‌شود؛ با اولین ورود، رمز تازه‌ای ساخته می‌شود.</span>
      <div className={styles.presets} style={{ justifyContent: 'center', marginTop: 6 }}>
        <button
          type="button"
          className={styles.preset}
          onClick={() =>
            void navigator.clipboard?.writeText(text).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            })
          }
        >
          {copied ? 'رونوشت شد' : 'رونوشت'}
        </button>
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button type="button" className={styles.preset} onClick={() => void navigator.share({ text }).catch(() => {})}>
            فرستادن
          </button>
        )}
      </div>
    </div>
  )
}
