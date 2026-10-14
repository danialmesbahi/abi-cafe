'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { formatDuration } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { MOOD_LABELS, MOOD_TAPE, THEME_LABELS } from '@/modules/voices/constants'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { decideVoiceAction, dropVoicePhotoAction, eraseVoiceAction, voiceWordsAction } from './actions'
import type { BoothVoice, VoiceStatus } from './data'
import styles from './booth.module.css'

type Pile = 'waiting' | 'wall' | 'aside'
const pileOf = (s: VoiceStatus): Pile => (s === 'pending' ? 'waiting' : s === 'approved' || s === 'featured' ? 'wall' : 'aside')

const STAMPS: { status: VoiceStatus; label: string; ink: string; needsConsent?: boolean; said: string }[] = [
  { status: 'approved', label: 'روی دیوار', ink: 'var(--siniz)', needsConsent: true, said: 'روی دیوار صداها رفت.' },
  { status: 'featured', label: 'برگزیده', ink: 'var(--red-ink)', needsConsent: true, said: 'برگزیده شد و اول دیوار نشست.' },
  { status: 'hidden', label: 'فقط ما بشنویم', ink: 'var(--fg-muted)', said: 'پیش خودمان ماند.' },
  { status: 'rejected', label: 'رد', ink: 'var(--fg-soft)', said: 'کنار گذاشته شد.' },
]
const STATUS_WORD: Record<VoiceStatus, string> = { pending: 'منتظر', approved: 'روی دیوار', featured: 'برگزیده', hidden: 'فقط ما', rejected: 'رد شده' }
const when = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' }).format(new Date(iso))

/**
 * «اتاقک شنیدن»: voices left on the café's red telephone arrive as message slips. One slip
 * at a time: listen, then press a rubber stamp. The slip takes the stamp and the next one
 * slides in. What is on the wall and what was set aside wait in their own piles.
 */
export function Booth({ voices: initial, canErase }: { voices: BoothVoice[]; canErase: boolean }) {
  const [voices, setVoices] = useState(initial)
  const [pile, setPile] = useState<Pile>(initial.some((v) => v.status === 'pending') ? 'waiting' : 'wall')
  const [stamped, setStamped] = useState<{ id: number; status: VoiceStatus } | null>(null)
  const [open, setOpen] = useState<BoothVoice | null>(null)
  const [, start] = useTransition()
  const toast = useToast()
  const audio = useAudio()

  const waiting = voices.filter((v) => v.status === 'pending')
  const current = waiting[0] ?? null
  const counts = { waiting: waiting.length, wall: voices.filter((v) => pileOf(v.status) === 'wall').length, aside: voices.filter((v) => pileOf(v.status) === 'aside').length }

  function decide(v: BoothVoice, status: VoiceStatus, fromSlip = false) {
    const stamp = STAMPS.find((s) => s.status === status)
    if (stamp?.needsConsent && !v.consent) return toast.fail('فرستنده اجازه‌ی انتشار نداده؛ این صدا فقط می‌تواند پیش خودمان بماند.')
    audio.stop()
    const was = v.status
    const apply = () => setVoices((all) => all.map((x) => (x.id === v.id ? { ...x, status } : x)))
    if (fromSlip && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStamped({ id: v.id, status })
      setTimeout(() => (setStamped(null), apply()), 900)
    } else apply()
    setOpen((o) => (o && o.id === v.id ? { ...o, status } : o))
    start(async () => {
      const r = await decideVoiceAction(v.id, status)
      if (!r.ok) {
        setVoices((all) => all.map((x) => (x.id === v.id ? { ...x, status: was } : x)))
        toast.fail(r.error)
        return
      }
      toast.say(`${v.title || (v.name ? `صدای ${v.name}` : 'این صدا')} ${stamp?.said ?? 'برگشت به صف.'}`, () => {
        setVoices((all) => all.map((x) => (x.id === v.id ? { ...x, status: was } : x)))
        start(async () => void (await decideVoiceAction(v.id, was)))
      })
    })
  }

  function dropPhoto(v: BoothVoice) {
    const was = v.photo
    setVoices((all) => all.map((x) => (x.id === v.id ? { ...x, photo: null } : x)))
    setOpen((o) => (o && o.id === v.id ? { ...o, photo: null } : o))
    start(async () => {
      const r = await dropVoicePhotoAction(v.id)
      if (!r.ok) {
        setVoices((all) => all.map((x) => (x.id === v.id ? { ...x, photo: was } : x)))
        return toast.fail(r.error)
      }
      toast.say('عکس برداشته شد؛ صدا سر جایش ماند.')
    })
  }

  function saveWords(v: BoothVoice, caption: string, notes: string) {
    setVoices((all) => all.map((x) => (x.id === v.id ? { ...x, caption, notes } : x)))
    start(async () => {
      const r = await voiceWordsAction(v.id, { caption, notes })
      if (!r.ok) return toast.fail(r.error)
      toast.say('یادداشت نوشته شد.')
    })
  }

  useEffect(() => {
    if (pile !== 'waiting' || !current) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, dialog')) return
      if (e.key === ' ') (e.preventDefault(), audio.toggle(current))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const listed = voices.filter((v) => pileOf(v.status) === pile)

  return (
    <>
      <div className={styles.piles} role="tablist" aria-label="صداها">
        {(
          [
            ['waiting', 'منتظر شنیدن'],
            ['wall', 'روی دیوار'],
            ['aside', 'کنار گذاشته'],
          ] as [Pile, string][]
        ).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={pile === id} className={styles.pile} data-alert={id === 'waiting' && counts.waiting > 0 ? true : undefined} onClick={() => setPile(id)}>
            {label}
            <span>{faNum(counts[id])}</span>
          </button>
        ))}
      </div>

      {pile === 'waiting' &&
        (current ? (
          <div className={styles.desk}>
            <Slip key={current.id} v={current} audio={audio} stamped={stamped?.id === current.id ? stamped.status : null} big onWords={saveWords} onDropPhoto={dropPhoto} />
            <p className={styles.queue}>
              {faNum(1)} از {faNum(waiting.length)}
              {waiting.length > 1 && ' • بعدی زیرش منتظر است'}
            </p>
            <div className={styles.stamps} role="group" aria-label="تصمیم">
              {STAMPS.map((s) => (
                <button
                  key={s.status}
                  type="button"
                  className={styles.stampBtn}
                  style={{ '--ink': s.ink } as React.CSSProperties}
                  disabled={Boolean(stamped) || (s.needsConsent && !current.consent)}
                  title={s.needsConsent && !current.consent ? 'فرستنده اجازه‌ی انتشار نداده' : undefined}
                  onClick={() => decide(current, s.status, true)}
                >
                  <span className={styles.stampFace}>{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.quiet}>
            <svg viewBox="0 0 120 90" width="140" aria-hidden="true">
              <path d="M20 58c0-18 18-30 40-30s40 12 40 30v8H20z" fill="var(--red)" />
              <path d="M30 40c-10-14 6-30 30-30s40 16 30 30" fill="none" stroke="var(--red)" strokeWidth="9" strokeLinecap="round" />
              <circle cx="60" cy="56" r="13" fill="var(--cream-soft)" />
              <circle cx="60" cy="56" r="4" fill="var(--abi-900)" />
            </svg>
            <p>تلفن قرمز ساکت است. صدای تازه‌ای منتظر نیست.</p>
          </div>
        ))}

      {pile !== 'waiting' &&
        (listed.length ? (
          <ul className={styles.list}>
            {listed.map((v) => (
              <li key={v.id}>
                <Slip v={v} audio={audio} onOpen={() => setOpen(v)} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={kit.empty}>{pile === 'wall' ? 'هنوز صدایی روی دیوار نیست.' : 'چیزی کنار گذاشته نشده.'}</p>
        ))}

      <Sheet open={Boolean(open)} onClose={() => (audio.stop(), setOpen(null))} title={open ? open.title || (open.name ? `صدای ${open.name}` : 'صدایی از آبی') : ''}>
        {open && (
          <>
            <Slip v={open} audio={audio} onWords={saveWords} onDropPhoto={dropPhoto} />
            <div className={styles.stamps} role="group" aria-label="تصمیم">
              {STAMPS.map((s) => (
                <button key={s.status} type="button" className={styles.stampBtn} aria-pressed={open.status === s.status} style={{ '--ink': s.ink } as React.CSSProperties} disabled={s.needsConsent && !open.consent} onClick={() => decide(open, s.status)}>
                  <span className={styles.stampFace}>{s.label}</span>
                </button>
              ))}
              <button type="button" className={styles.backBtn} onClick={() => decide(open, 'pending')}>
                برگردان به صف
              </button>
            </div>
            {canErase && <EraseButton v={open} onErased={() => (setVoices((all) => all.filter((x) => x.id !== open.id)), setOpen(null), toast.say('صدا برای همیشه پاک شد.'))} onError={toast.fail} />}
          </>
        )}
      </Sheet>
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ one message slip */

function Slip({
  v,
  audio,
  big,
  stamped,
  onOpen,
  onWords,
  onDropPhoto,
}: {
  v: BoothVoice
  audio: ReturnType<typeof useAudio>
  big?: boolean
  stamped?: VoiceStatus | null
  onOpen?: () => void
  onWords?: (v: BoothVoice, caption: string, notes: string) => void
  onDropPhoto?: (v: BoothVoice) => void
}) {
  const playing = audio.id === v.id && audio.playing
  // the voice's tape colour, as on the site's wall; the wave is drawn a shade deeper so it reads on paper
  const ink = MOOD_TAPE[v.mood as keyof typeof MOOD_TAPE] ?? 'var(--abi-400)'
  const wave = `color-mix(in oklab, ${ink} 70%, var(--abi-900))`
  const stamp = STAMPS.find((s) => s.status === (stamped ?? (big ? null : v.status)))
  const [caption, setCaption] = useState(v.caption)
  const [notes, setNotes] = useState(v.notes)
  const dirty = caption !== v.caption || notes !== v.notes
  return (
    <article className={styles.slip} data-big={big || undefined} data-stamped={stamped || undefined} style={{ '--mood': ink } as React.CSSProperties}>
      <header className={styles.slipHead}>
        <span className={styles.slipKicker}>پیام از تلفن قرمز</span>
        <time className={styles.slipWhen} dateTime={v.at}>
          {when(v.at)}
        </time>
      </header>
      <div className={styles.slipBody}>
        <button type="button" className={styles.play} onClick={() => audio.toggle(v)} aria-pressed={playing} aria-label={playing ? 'توقف' : 'پخش'}>
          {playing ? (
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          )}
        </button>
        <div className={styles.slipText}>
          <h3 className={styles.slipTitle}>{v.title || (v.name ? `صدای ${v.name}` : 'صدای بی‌نام')}</h3>
          <p className={styles.slipMeta}>
            <span className={styles.mood}>{MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS] ?? v.mood}</span> • {THEME_LABELS[v.theme as keyof typeof THEME_LABELS] ?? v.theme} • <span className="num">{formatDuration(v.durationMs)}</span>
            {v.name && v.title && <> • {v.name}</>}
          </p>
        </div>
      </div>
      <div className={styles.wave} dir="ltr" onPointerDown={(e) => audio.id === v.id && audio.seek((e.clientX - e.currentTarget.getBoundingClientRect().left) / e.currentTarget.clientWidth)}>
        <Waveform peaks={v.peaks} progress={audio.id === v.id ? audio.progress : 0} color={wave} rest={`color-mix(in oklab, ${wave} 24%, transparent)`} height={big ? 90 : 52} />
      </div>
      {v.photo && (
        <figure className={styles.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.photo} alt="عکسی که مهمان کنار صدایش گذاشته" loading="lazy" />
          <figcaption>
            عکس مهمان؛ روی دیوار به رنگ حالش چاپ می‌شود.
            {onDropPhoto && (
              <button type="button" className={styles.openBtn} onClick={() => onDropPhoto(v)}>
                برداشتن عکس
              </button>
            )}
          </figcaption>
        </figure>
      )}
      <p className={styles.consent} data-ok={v.consent || undefined}>
        {v.consent ? '✓ فرستنده اجازه‌ی انتشار داده' : 'فرستنده فقط برای کافه فرستاده (انتشار ممکن نیست)'}
      </p>
      {onWords && (
        <details className={styles.words} open={Boolean(v.caption || v.notes) || undefined}>
          <summary>یادداشت‌ها</summary>
          <label className={kit.field}>
            <span className={kit.label}>یک جمله کنار صدا (عمومی)</span>
            <input className={kit.input} value={caption} maxLength={240} onChange={(e) => setCaption(e.target.value)} placeholder="مثلاً: صدایی از یک عصر بارانی" />
          </label>
          <label className={kit.field}>
            <span className={kit.label}>یادداشت داخلی (فقط کارکنان)</span>
            <textarea className={kit.textarea} value={notes} rows={2} onChange={(e) => setNotes(e.target.value)} />
          </label>
          {dirty && (
            <button type="button" className={kit.btn} onClick={() => onWords(v, caption, notes)}>
              نوشتن یادداشت
            </button>
          )}
        </details>
      )}
      {!big && (
        <p className={styles.status}>
          {STATUS_WORD[v.status]}
          {onOpen && (
            <button type="button" className={styles.openBtn} onClick={onOpen}>
              باز کردن
            </button>
          )}
        </p>
      )}
      {stamp && (
        <span className={styles.impression} style={{ '--ink': stamp.ink } as React.CSSProperties} aria-hidden={!stamped || undefined}>
          {stamp.label}
        </span>
      )}
    </article>
  )
}

function EraseButton({ v, onErased, onError }: { v: BoothVoice; onErased: () => void; onError: (t: string) => void }) {
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  return (
    <div className={kit.sheetActions}>
      <button
        type="button"
        className={kit.btnDanger}
        disabled={busy}
        onClick={() =>
          sure
            ? start(async () => {
                const r = await eraseVoiceAction(v.id)
                if (!r.ok) return onError(r.error)
                onErased()
              })
            : setSure(true)
        }
      >
        {sure ? 'بله، فایل صدا برای همیشه پاک شود' : 'پاک کردن برای همیشه'}
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ one audio channel for the booth */

function useAudio() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [id, setId] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => () => ref.current?.pause(), [])
  const el = () => {
    if (!ref.current) {
      const a = new Audio()
      a.preload = 'metadata'
      a.addEventListener('timeupdate', () => a.duration && setProgress(a.currentTime / a.duration))
      a.addEventListener('ended', () => (setPlaying(false), setProgress(1)))
      a.addEventListener('pause', () => setPlaying(false))
      a.addEventListener('play', () => setPlaying(true))
      ref.current = a
    }
    return ref.current
  }
  return {
    id,
    playing,
    progress,
    toggle(v: BoothVoice) {
      const a = el()
      if (id === v.id) return a.paused ? void a.play() : a.pause()
      a.src = v.url
      setId(v.id)
      setProgress(0)
      void a.play().catch(() => setPlaying(false))
    },
    seek(x: number) {
      const a = el()
      if (a.duration) a.currentTime = Math.max(0, Math.min(1, x)) * a.duration
    },
    stop() {
      ref.current?.pause()
      setId(null)
      setProgress(0)
    },
  }
}
