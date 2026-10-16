'use client'

import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { formatDuration } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { MOOD_LABELS, MOOD_TAPE, THEME_LABELS } from '@/modules/voices/constants'
import { faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { decideVoiceAction, dropVoicePhotoAction, eraseVoiceAction, voiceWordsAction } from './actions'
import type { BoothVoice, VoiceStatus } from './data'
import { findVoices, onShelf, SHELVES, shelfCounts, type Shelf } from './find'
import styles from './booth.module.css'

const KEYS: { status: VoiceStatus; label: string; needsConsent?: boolean; said: string }[] = [
  { status: 'approved', label: 'روی دیوار', needsConsent: true, said: 'روی دیوار صداها رفت.' },
  { status: 'featured', label: 'برگزیده', needsConsent: true, said: 'برگزیده شد و اول دیوار نشست.' },
  { status: 'hidden', label: 'فقط ما', said: 'از سایت برداشته شد و پیش خودمان ماند.' },
  { status: 'rejected', label: 'رد', said: 'رد شد و از سایت برداشته شد.' },
]
const STATUS_WORD: Record<VoiceStatus, string> = { pending: 'منتظر', approved: 'روی دیوار', featured: 'برگزیده', hidden: 'فقط ما', rejected: 'رد شده' }
const day = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', timeZone: 'Asia/Tehran' })
const moment = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' })
/** The list's days: «امروز», «دیروز», then the date, newest first (the list already comes newest first). */
function byDay(voices: BoothVoice[]) {
  const now = Date.now()
  const today = day.format(now)
  const yesterday = day.format(now - 864e5)
  const groups: { key: string; label: string; voices: BoothVoice[] }[] = []
  for (const v of voices) {
    const key = day.format(new Date(v.at))
    const last = groups[groups.length - 1]
    if (last?.key === key) last.voices.push(v)
    else groups.push({ key, label: key === today ? 'امروز' : key === yesterday ? 'دیروز' : key, voices: [v] })
  }
  return groups
}
const nameOf = (v: BoothVoice) => v.title || (v.name ? `صدای ${v.name}` : 'صدای بی‌نام')
const inkOf = (v: BoothVoice) => MOOD_TAPE[v.mood as keyof typeof MOOD_TAPE] ?? 'var(--abi-400)'

/**
 * «صداها»: the voices left on the café's red telephone, as rows in the side panel's language.
 * One field finds any voice (Persian, English or Finglish; title, sender, notes, feeling,
 * subject), the shelves beside it say how many each holds, and a row opens in place with its
 * wave and four decision keys under the thumb. What waits is always first; a decision that takes
 * a voice off its shelf opens the next one. Laid out like «امروز»: on a wide screen the field and
 * the shelves are one column that stays put while only the list beside it scrolls.
 */
export function Booth({ voices: initial, canErase }: { voices: BoothVoice[]; canErase: boolean }) {
  const [voices, setVoices] = useState(initial)
  const [shelf, setShelf] = useState<Shelf>(initial.some((v) => v.status === 'pending') ? 'waiting' : 'wall')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<number | null>(() => initial.find((v) => v.status === 'pending')?.id ?? null)
  const [, start] = useTransition()
  const toast = useToast()
  const audio = useAudio()
  const field = useRef<HTMLInputElement>(null)

  const listed = useMemo(() => findVoices(voices, shelf, query), [voices, shelf, query])
  const counts = useMemo(() => shelfCounts(voices, query), [voices, query])
  const open = voices.find((v) => v.id === openId) ?? null
  // a search that finds nothing here but something on another shelf says where
  const elsewhere = query.trim() && !listed.length ? SHELVES.filter((s) => s.id !== shelf && counts[s.id] > 0 && !(shelf === 'wall' && s.id === 'featured')) : []

  const patch = (id: number, p: Partial<BoothVoice>) => setVoices((all) => all.map((x) => (x.id === id ? { ...x, ...p } : x)))

  function decide(v: BoothVoice, status: VoiceStatus) {
    const key = KEYS.find((k) => k.status === status)
    if (key?.needsConsent && !v.consent) return toast.fail('فرستنده اجازه انتشار نداده؛ این صدا فقط می‌تواند پیش خودمان بماند.')
    if (status === v.status) return
    const was = v.status
    const wasPlaying = audio.id === v.id && audio.playing
    // a decision that takes the open voice off this shelf opens the one after it (and plays it, if this one was playing)
    if (openId === v.id && !onShelf(status, shelf)) {
      const at = listed.findIndex((x) => x.id === v.id)
      const next = listed[at + 1] ?? listed[at - 1] ?? null
      audio.stop()
      setOpenId(next?.id ?? null)
      if (next && wasPlaying) audio.toggle(next)
    }
    patch(v.id, { status })
    start(async () => {
      const r = await decideVoiceAction(v.id, status)
      if (!r.ok) {
        patch(v.id, { status: was })
        return toast.fail(r.error)
      }
      toast.say(`${nameOf(v)}: ${key?.said ?? 'برگشت به صف.'}`, () => {
        patch(v.id, { status: was })
        start(async () => {
          const back = await decideVoiceAction(v.id, was)
          if (!back.ok) (patch(v.id, { status }), toast.fail(back.error))
        })
      })
    })
  }

  function dropPhoto(v: BoothVoice) {
    const was = v.photo
    patch(v.id, { photo: null })
    start(async () => {
      const r = await dropVoicePhotoAction(v.id)
      if (!r.ok) return patch(v.id, { photo: was }), toast.fail(r.error)
      toast.say('عکس برداشته شد؛ صدا سر جایش ماند.')
    })
  }

  function saveWords(v: BoothVoice, caption: string, notes: string) {
    const was = { caption: v.caption, notes: v.notes }
    patch(v.id, { caption, notes })
    start(async () => {
      const r = await voiceWordsAction(v.id, { caption, notes })
      if (!r.ok) return patch(v.id, was), toast.fail(r.error)
      toast.say('یادداشت نوشته شد.')
    })
  }

  function pickShelf(s: Shelf) {
    setShelf(s)
    const first = findVoices(voices, s, query)[0]
    // what waits opens by itself; elsewhere a row opens when it is touched
    setOpenId(s === 'waiting' ? (first?.id ?? null) : null)
  }

  function toggleRow(v: BoothVoice) {
    setOpenId(openId === v.id ? null : v.id)
  }

  // the space bar plays the open voice; «/» goes to the field; Escape closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest('input, textarea, dialog, button, summary')
      if (e.key === '/' && !typing) return e.preventDefault(), field.current?.focus()
      if (typing) return
      if (e.key === ' ' && open) return e.preventDefault(), audio.toggle(open)
      if (e.key === 'Escape' && open) return setOpenId(null), audio.stop()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const detail = (v: BoothVoice) => <Detail key={`d${v.id}`} v={v} audio={audio} canErase={canErase} onDecide={decide} onWords={saveWords} onDropPhoto={dropPhoto} onErased={() => (setVoices((all) => all.filter((x) => x.id !== v.id)), setOpenId(null), toast.say('صدا برای همیشه پاک شد.'))} onError={toast.fail} />

  return (
    <div className={styles.room}>
      {/* the counter's side of the page. Phones: its parts sit in the page's own order (see the CSS);
          wide screens: one column that stays put while only the list beside it scrolls */}
      <div className={styles.side}>
        <div className={styles.finder}>
          <label className={styles.search}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              ref={field}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
              placeholder="عنوان، نام، حال، یادداشت…"
              aria-label="پیدا کردن صدا"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button type="button" className={styles.clear} onClick={() => (setQuery(''), field.current?.focus())} aria-label="پاک کردن جستجو">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            )}
          </label>
        </div>

        <div className={styles.shelves} role="tablist" aria-label="وضعیت صداها">
          {SHELVES.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={shelf === s.id} className={styles.shelf} data-alert={s.id === 'waiting' && counts.waiting > 0 && !query.trim() ? true : undefined} onClick={() => pickShelf(s.id)}>
              <span className={styles.shelfName}>{s.label}</span>
              <span className={styles.shelfCount}>{faNum(counts[s.id])}</span>
            </button>
          ))}
        </div>

        <p className={styles.tips}>
          <kbd>فاصله</kbd> پخش و توقف • <kbd>/</kbd> جستجو • <kbd>Esc</kbd> بستن
        </p>
      </div>

      <section className={styles.list} aria-label={SHELVES.find((s) => s.id === shelf)!.label}>
        {query.trim() && listed.length > 0 && <p className={styles.found}>{faNum(listed.length)} صدا پیدا شد</p>}

        {listed.length ? (
          // newest first, under one heading per day (a search lists by how well each answers instead)
          (query.trim() ? [{ key: 'found', label: '', voices: listed }] : byDay(listed)).map((g) => (
            <div key={g.key} className={styles.dayGroup}>
              {g.label && (
                <h3 className={styles.day} suppressHydrationWarning>
                  {g.label}
                  <span className={styles.dayCount}>{faNum(g.voices.length)} صدا</span>
                </h3>
              )}
              <ul className={styles.rows}>
                {g.voices.map((v) => (
                  <li key={v.id} className={styles.item} data-open={openId === v.id || undefined} data-playing={(audio.id === v.id && audio.playing) || undefined} style={{ '--mood': inkOf(v) } as React.CSSProperties}>
                    <Row
                      v={v}
                      open={openId === v.id}
                      playing={audio.id === v.id && audio.playing}
                      progress={audio.id === v.id ? audio.progress : 0}
                      onPlay={() => audio.toggle(v)}
                      onOpen={() => toggleRow(v)}
                      showStatus={shelf === 'wall' || Boolean(query.trim())}
                      showDay={Boolean(query.trim())}
                    />
                    {openId === v.id && detail(v)}
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : elsewhere.length ? (
          <div className={styles.none}>
            <p>اینجا صدایی با «{query.trim()}» نیست.</p>
            <div className={styles.elsewhere}>
              {elsewhere.map((s) => (
                <button key={s.id} type="button" className={kit.btnGhost} onClick={() => pickShelf(s.id)}>
                  {faNum(counts[s.id])} صدا در «{s.label}»
                </button>
              ))}
            </div>
          </div>
        ) : query.trim() ? (
          <p className={styles.none}>هیچ صدایی با «{query.trim()}» پیدا نشد. با بخشی از عنوان، نام فرستنده یا حالش امتحان کن.</p>
        ) : shelf === 'waiting' ? (
          <div className={styles.quiet}>
            <svg viewBox="0 0 120 90" width="120" aria-hidden="true">
              <path d="M20 58c0-18 18-30 40-30s40 12 40 30v8H20z" fill="var(--red-lit)" />
              <path d="M30 40c-10-14 6-30 30-30s40 16 30 30" fill="none" stroke="var(--red-lit)" strokeWidth="9" strokeLinecap="round" />
              <circle cx="60" cy="56" r="13" fill="var(--abi-950)" />
              <circle cx="60" cy="56" r="4" fill="var(--red-lit)" />
            </svg>
            <p>تلفن قرمز ساکت است. صدای تازه‌ای منتظر نیست.</p>
          </div>
        ) : (
          <p className={styles.none}>{shelf === 'wall' ? 'هنوز صدایی روی دیوار نیست.' : shelf === 'featured' ? 'هنوز صدایی برگزیده نشده.' : 'این قفسه خالی است.'}</p>
        )}
      </section>
      {toast.view}
    </div>
  )
}

/* ------------------------------------------------------------------ one row */

function Row({ v, open, playing, progress, showStatus, showDay, onPlay, onOpen }: { v: BoothVoice; open: boolean; playing: boolean; progress: number; showStatus: boolean; showDay: boolean; onPlay: () => void; onOpen: () => void }) {
  // one small word beside the title: the shelf it sits on (when the list mixes shelves), or what to know before deciding
  const mark = showStatus && v.status !== 'approved' ? { s: v.status, word: STATUS_WORD[v.status] } : !v.consent && v.status === 'pending' ? { s: 'private', word: 'فقط برای کافه' } : v.photo ? { s: 'photo', word: 'عکس' } : null
  return (
    <div className={styles.row}>
      {/* the voice's own tape, in the colour of its feeling: press it to play */}
      <button type="button" className={styles.tapeKey} onClick={onPlay} aria-pressed={playing} aria-label={`${playing ? 'توقف' : 'پخش'} ${nameOf(v)}`}>
        <Tape playing={playing} progress={progress} />
        {/* what to know before deciding is written on the tape's own label */}
        {mark && (
          <span className={styles.sticker} data-s={mark.s} aria-hidden="true">
            {mark.word}
          </span>
        )}
        <span className={styles.tapeIcon} aria-hidden="true">
          {playing ? (
            <svg viewBox="0 0 24 24" width="14" height="14">
              <rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="14" height="14">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          )}
        </span>
      </button>
      <button type="button" className={styles.rowMain} onClick={onOpen} aria-expanded={open}>
        <span className={styles.rowTitle}>
          {nameOf(v)}
          {mark && <span className="sr-only">، {mark.word}</span>}
        </span>
        <span className={styles.rowMeta}>
          <span className={styles.feeling}>{MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS] ?? v.mood}</span> {THEME_LABELS[v.theme as keyof typeof THEME_LABELS] ?? v.theme} • <span className="num">{formatDuration(v.durationMs)}</span>
          {showDay && <> • {day.format(new Date(v.at))}</>}
          {v.name && v.title && <> • {v.name}</>}
        </span>
        <svg className={styles.chev} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  )
}

/** A small cassette in the house line (the guests' tape from the red telephone): the shell in the
 *  voice's feeling, a cream label, and two reels that turn while it plays, the tape moving across. */
function Tape({ playing, progress }: { playing: boolean; progress: number }) {
  const p = Math.max(0, Math.min(1, progress))
  const left = 3.5 + 5 * (1 - p)
  const right = 3.5 + 5 * p
  return (
    <svg className={styles.tape} data-playing={playing || undefined} viewBox="0 0 96 60" aria-hidden="true">
      <rect x="1.5" y="1.5" width="93" height="57" rx="7" className={styles.tShell} />
      <path d="M25 58.5l4-7.5h38l4 7.5" className={styles.tFoot} />
      <rect x="8" y="6" width="80" height="22" rx="3" className={styles.tLabel} />
      <path d="M14 13h46M14 19.5h30" className={styles.tLines} />
      <path d="M8 24.5h80" className={styles.tStripe} />
      <rect x="22" y="32" width="52" height="17" rx="8.5" className={styles.tWindow} />
      <circle cx="35" cy="40.5" r={left} className={styles.tSpool} />
      <circle cx="61" cy="40.5" r={right} className={styles.tSpool} />
      <g className={styles.tReel} style={{ transformOrigin: '35px 40.5px' }}>
        <circle cx="35" cy="40.5" r="3.4" className={styles.tHub} />
        <path d="M35 38.3v1M35 41.7v1M32.8 40.5h1M36.2 40.5h1" className={styles.tTeeth} />
      </g>
      <g className={styles.tReel} style={{ transformOrigin: '61px 40.5px' }}>
        <circle cx="61" cy="40.5" r="3.4" className={styles.tHub} />
        <path d="M61 38.3v1M61 41.7v1M58.8 40.5h1M62.2 40.5h1" className={styles.tTeeth} />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ the open voice */

function Detail({
  v,
  audio,
  canErase,
  onDecide,
  onWords,
  onDropPhoto,
  onErased,
  onError,
}: {
  v: BoothVoice
  audio: ReturnType<typeof useAudio>
  canErase: boolean
  onDecide: (v: BoothVoice, s: VoiceStatus) => void
  onWords: (v: BoothVoice, caption: string, notes: string) => void
  onDropPhoto: (v: BoothVoice) => void
  onErased: () => void
  onError: (t: string) => void
}) {
  const wave = inkOf(v)
  const [caption, setCaption] = useState(v.caption)
  const [notes, setNotes] = useState(v.notes)
  const dirty = caption !== v.caption || notes !== v.notes
  const playing = audio.id === v.id && audio.playing
  return (
    <section className={styles.detail} aria-label={nameOf(v)} style={{ '--mood': wave } as React.CSSProperties}>
      <time className={styles.when} dateTime={v.at}>
        {moment.format(new Date(v.at))}
        {v.name && ` • ${v.name}`}
      </time>
      <div className={styles.wave} dir="ltr" onPointerDown={(e) => audio.id === v.id && audio.seek((e.clientX - e.currentTarget.getBoundingClientRect().left) / e.currentTarget.clientWidth)}>
        <Waveform peaks={v.peaks} progress={audio.id === v.id ? audio.progress : 0} color={wave} rest={`color-mix(in oklab, ${wave} 28%, transparent)`} height={64} />
      </div>

      <div className={styles.keys} role="group" aria-label="تصمیم">
        {KEYS.map((k) => (
          <button key={k.status} type="button" className={styles.key} data-s={k.status} aria-pressed={v.status === k.status} disabled={k.needsConsent && !v.consent} onClick={() => onDecide(v, k.status)}>
            {k.label}
          </button>
        ))}
      </div>
      <p className={styles.consent} data-ok={v.consent || undefined}>
        {v.consent ? 'فرستنده اجازه انتشار داده است.' : 'فرستنده فقط برای کافه فرستاده؛ روی دیوار نمی‌رود.'}
        {v.status !== 'pending' && (
          <button type="button" className={styles.link} onClick={() => onDecide(v, 'pending')}>
            برگرداندن به صف
          </button>
        )}
      </p>

      {v.photo && (
        <figure className={styles.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.photo} alt="عکسی که مهمان کنار صدایش گذاشته" loading="lazy" />
          <figcaption>
            عکس مهمان؛ روی دیوار به رنگ حالش چاپ می‌شود.
            <button type="button" className={styles.link} onClick={() => onDropPhoto(v)}>
              برداشتن عکس
            </button>
          </figcaption>
        </figure>
      )}

      <details className={styles.words} open={Boolean(v.caption || v.notes) || undefined}>
        <summary>یادداشت‌ها</summary>
        <label className={kit.field}>
          <span className={kit.label}>یک جمله کنار صدا (عمومی)</span>
          <input className={kit.input} value={caption} maxLength={240} onChange={(e) => setCaption(e.target.value)} placeholder="مثلاً: صدایی از یک عصر بارانی" />
        </label>
        <label className={kit.field}>
          <span className={kit.label}>یادداشت داخلی (فقط کارکنان)</span>
          <textarea className={kit.textarea} value={notes} rows={2} maxLength={2000} onChange={(e) => setNotes(e.target.value)} />
        </label>
        {dirty && (
          <button type="button" className={kit.btn} onClick={() => onWords(v, caption, notes)}>
            نوشتن یادداشت
          </button>
        )}
      </details>

      {canErase && <EraseButton v={v} onErased={onErased} onError={onError} />}
    </section>
  )
}

function EraseButton({ v, onErased, onError }: { v: BoothVoice; onErased: () => void; onError: (t: string) => void }) {
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  return (
    <div className={styles.erase}>
      {sure && (
        <button type="button" className={styles.link} onClick={() => setSure(false)}>
          نه، بماند
        </button>
      )}
      <button
        type="button"
        className={sure ? kit.btnDanger : styles.link}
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

/* ------------------------------------------------------------------ helpers */

/** One audio channel for the room. */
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
