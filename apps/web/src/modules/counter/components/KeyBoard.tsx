'use client'

/* eslint-disable @next/next/no-img-element */
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { KEY_NAMES, KEYS, PRESETS, presetOf, RINGS, TAG_INKS, type KeyName } from '@/modules/identity/keys'
import { createPersonAction, resetPasswordAction, setActiveAction, setKeysAction, updateTagAction } from '../actions'
import { INK_HEX, KeyArt } from './KeyArt'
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
}

type Toast = { text: string; tone?: 'error'; undo?: () => void }
const TAG_HEX: Record<string, string> = { sky: '#6fa5d4', cream: '#f4e5bf', vermilion: '#e3624f', tile: '#5d8fc4', saffron: '#ecbd5d', palm: '#8db596' }
const ordered = (keys: Iterable<KeyName>) => {
  const set = new Set(keys)
  return KEY_NAMES.filter((k) => set.has(k))
}
const label = (k: KeyName) => KEYS.find((x) => x.key === k)!.label

/** «تابلوی کلیدها»: every person is a tag on a hook; their keys hang on their ring. */
export function KeyBoard({ people: initial, loginUrl }: { people: PersonVM[]; loginUrl: string }) {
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
  const onBoard = people.filter((p) => p.active)
  const drawer = people.filter((p) => !p.active)
  const open = people.find((p) => p.id === openId) ?? null

  /** Hang a set of keys on someone's ring, with a receipt and an undo. */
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
      text: active ? `برچسب ${p.name} دوباره روی تابلو آویزان شد.` : `برچسب ${p.name} از تابلو برداشته شد؛ دیگر نمی‌تواند وارد شود.`,
      undo: active ? undefined : () => void setActive({ ...p, active: false }, true),
    })
  }

  return (
    <>
      <div className={styles.plank}>
        <ul className={styles.hooks}>
          {onBoard.map((p) => (
            <li key={p.id} className={styles.hook}>
              <button type="button" className={styles.personTag} data-ink={p.tagInk} onClick={() => setOpenId(p.id)} aria-haspopup="dialog">
                {p.isMe && <span className={styles.youBadge}>خودت</span>}
                {p.mustChangePassword && <span className={styles.firstBadge}>منتظر اولین ورود</span>}
                <span className={styles.personName}>{p.name}</span>
                <span className={styles.personTitle}>{p.title || (presetOf(p.keys) ? PRESETS.find((x) => x.preset === presetOf(p.keys))!.label : '')}</span>
                <span className={styles.bows} aria-label={`${p.keys.length.toLocaleString('fa-IR')} کلید`}>
                  {p.keys.map((k) => (
                    <span key={k} className={styles.bow} style={{ background: INK_HEX[KEYS.find((x) => x.key === k)!.ink] }} />
                  ))}
                </span>
              </button>
            </li>
          ))}
          <li className={styles.hook}>
            <button type="button" className={`${styles.personTag} ${styles.newTag}`} onClick={() => setCreating(true)} aria-haspopup="dialog">
              <span className={styles.newPlus} aria-hidden="true">
                +
              </span>
              <span className={styles.personName}>کلید تازه</span>
              <span className={styles.personTitle}>برای یک نفر جدید</span>
            </button>
          </li>
        </ul>
      </div>

      {drawer.length > 0 && (
        <details className={styles.drawer}>
          <summary>
            <img src="/brand/counter/drawer.webp" alt="" className={styles.drawerArt} onError={(e) => (e.currentTarget.style.display = 'none')} />
            کشوی کلیدهای قدیمی ({drawer.length.toLocaleString('fa-IR')})
          </summary>
          <ul className={styles.drawerList}>
            {drawer.map((p) => (
              <li key={p.id}>
                <span>
                  {p.name}
                  {p.title ? ` • ${p.title}` : ''}
                </span>
                <button type="button" className={styles.ghostBtn} style={{ color: 'var(--cream)', borderColor: 'var(--cream)' }} onClick={() => void setActive(p, true)}>
                  برگرداندن به تابلو
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}

      <RingSheet
        person={open}
        onClose={() => setOpenId(null)}
        onKeys={applyKeys}
        onDeactivate={(p) => void setActive(p, false)}
        onSaved={(id, p) => {
          patch(id, p)
          setToast({ text: 'برچسب به‌روز شد.' })
        }}
        onError={(text) => setToast({ text, tone: 'error' })}
      />
      <NewPersonSheet
        open={creating}
        loginUrl={loginUrl}
        onClose={(created) => {
          setCreating(false)
          if (created) router.refresh() // hang the new tag; nothing to reload after a cancel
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

/* ------------------------------------------------------------------ a person's ring */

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

function RingSheet({
  person,
  onClose,
  onKeys,
  onDeactivate,
  onSaved,
  onError,
}: {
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
  const [pending, start] = useTransition()

  useEffect(() => {
    if (!person) return
    setName(person.name)
    setTitle(person.title ?? '')
    setInk(person.tagInk)
    setConfirmOff(false)
    setTicket(null)
  }, [person?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!person) return <dialog className={styles.sheet} {...dialog} aria-label="دسته‌کلید" />
  const p = person
  const dirty = name.trim() !== p.name || title.trim() !== (p.title ?? '') || ink !== p.tagInk
  const current = presetOf(p.keys)

  return (
    <dialog className={styles.sheet} {...dialog} aria-labelledby="ring-title">
      <div className={styles.sheetIn}>
        <div className={styles.sheetTop}>
          <h2 id="ring-title" className={styles.sheetTitle}>
            دسته‌کلید {p.name}
          </h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="بستن">
            ×
          </button>
        </div>

        <div className={styles.rowFields}>
          <div className={styles.field}>
            <label htmlFor="ring-name">نام</label>
            <input id="ring-name" className={styles.input} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="ring-title-in">عنوان روی برچسب</label>
            <input id="ring-title-in" className={styles.input} value={title} placeholder="مثلاً باریستای صبح" onChange={(e) => setTitle(e.target.value)} />
          </div>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel} id="ring-ink">
            رنگ برچسب
          </span>
          <div className={styles.swatches} role="radiogroup" aria-labelledby="ring-ink">
            {TAG_INKS.map((t) => (
              <button key={t} type="button" role="radio" aria-checked={ink === t} aria-label={t} className={styles.swatch} style={{ background: TAG_HEX[t] }} onClick={() => setInk(t)} />
            ))}
          </div>
        </div>
        {dirty && (
          <button
            type="button"
            className={styles.solidBtn}
            disabled={pending}
            onClick={() =>
              start(async () => {
                const r = await updateTagAction(p.id, { name, title, tagInk: ink })
                if (r.ok) onSaved(p.id, { name: name.trim(), title: title.trim() || null, tagInk: ink })
                else onError(r.error)
              })
            }
          >
            ذخیرهٔ برچسب
          </button>
        )}

        <div className={styles.field}>
          <span className={styles.fieldLabel}>دسته‌کلیدهای آماده</span>
          <div className={styles.presets}>
            {PRESETS.map((pr) => (
              <button
                key={pr.preset}
                type="button"
                className={styles.preset}
                aria-pressed={current === pr.preset}
                onClick={() => void onKeys(p, [...pr.keys], `دسته‌کلید «${pr.label}» به ${p.name} داده شد.`)}
                disabled={p.isMe && !pr.keys.includes('staff')}
              >
                {pr.label}
              </button>
            ))}
          </div>
        </div>

        {RINGS.map((ring) => (
          <div key={ring.ring} className={styles.ringGroup}>
            <span className={styles.ringName}>{ring.label}</span>
            <div className={styles.keys}>
              {KEYS.filter((k) => k.ring === ring.ring).map((k) => {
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
                    title={locked ? 'کلید «کارکنان» را نمی‌شود از دسته‌کلید خودتان برداشت.' : undefined}
                    onClick={() =>
                      void onKeys(
                        p,
                        held ? p.keys.filter((x) => x !== k.key) : [...p.keys, k.key],
                        held ? `کلید «${label(k.key)}» از دستهٔ ${p.name} برداشته شد.` : `کلید «${label(k.key)}» به دستهٔ ${p.name} آویزان شد.`,
                      )
                    }
                  >
                    <KeyArt name={k.key} size={52} held={held} />
                    <strong>{k.label}</strong>
                    <small>{k.hint}</small>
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
            className={styles.ghostBtn}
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
              <button type="button" className={styles.dangerBtn} onClick={() => onDeactivate(p)}>
                مطمئنم، برچسب را بردار
              </button>
            ) : (
              <button type="button" className={styles.dangerBtn} onClick={() => setConfirmOff(true)}>
                برداشتن از تابلو
              </button>
            ))}
        </div>
      </div>
    </dialog>
  )
}

/* ------------------------------------------------------------------ a new key */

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
            {done ? 'کلید آماده است' : 'کلید تازه'}
          </h2>
          <button type="button" className={styles.close} onClick={close} aria-label="بستن">
            ×
          </button>
        </div>

        {done ? (
          <>
            <TempTicket username={done.username} password={done.password} loginUrl={loginUrl} />
            <button type="button" className={styles.solidBtn} onClick={close}>
              روی تابلو آویزانش کن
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
                if (r.ok) setDone({ username: r.username, password: r.tempPassword })
                else setError(r.error)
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
              <div className={styles.field}>
                <label htmlFor="new-name">نام</label>
                <input id="new-name" className={styles.input} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="off" />
              </div>
              <div className={styles.field}>
                <label htmlFor="new-user">نام کاربری (انگلیسی)</label>
                <input
                  id="new-user"
                  className={styles.input}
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
            <div className={styles.field}>
              <label htmlFor="new-title-in">عنوان روی برچسب (اختیاری)</label>
              <input id="new-title-in" className={styles.input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثلاً باریستای شیفت عصر" />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>دسته‌کلید شروع</span>
              <div className={styles.presets}>
                {PRESETS.map((pr) => (
                  <button key={pr.preset} type="button" className={styles.preset} aria-pressed={preset === pr.preset} onClick={() => setPreset(pr.preset)}>
                    {pr.label}
                  </button>
                ))}
              </div>
              <span className={styles.hint} style={{ textAlign: 'start' }}>
                بعداً هر کلیدی را می‌شود به دسته‌اش اضافه یا از آن برداشت.
              </span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel} id="new-ink">
                رنگ برچسب
              </span>
              <div className={styles.swatches} role="radiogroup" aria-labelledby="new-ink">
                {TAG_INKS.map((t) => (
                  <button key={t} type="button" role="radio" aria-checked={ink === t} aria-label={t} className={styles.swatch} style={{ background: TAG_HEX[t] }} onClick={() => setInk(t)} />
                ))}
              </div>
            </div>
            <button type="submit" className={styles.solidBtn} disabled={pending}>
              {pending ? 'در حال ساختن کلید…' : 'کلید را بساز'}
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
  const text = `کلید «پشت پیشخوان» کافه آبی\n${loginUrl}\nنام کاربری: ${username}\nرمز یک‌بارمصرف: ${password}`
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
