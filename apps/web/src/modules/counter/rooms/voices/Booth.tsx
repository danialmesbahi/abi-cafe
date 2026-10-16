'use client'

import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { formatDuration } from '@/lib/persian'
import { Waveform } from '@/ui/Waveform'
import { Cassette } from '@/modules/voices/components/Cassette'
import { MOOD_LABELS, MOOD_TAPE, THEME_LABELS } from '@/modules/voices/constants'
import { faNum, Sheet, useToast } from '../kit'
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
const weekday = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', timeZone: 'Asia/Tehran' })
const year = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', timeZone: 'Asia/Tehran' })
/** «چهارشنبه ۱۵ مهر ۱۴۰۵» (the browser's own joined form puts a Latin comma in it). */
const fullDay = (d: Date) => `${weekday.format(d)} ${day.format(d)} ${year.format(d).replace(/[^۰-۹0-9]/g, '')}`
const hour = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })
const SOURCE_WORD: Record<string, string> = { web: 'ضبط روی سایت', upload: 'فایل فرستاده', survey: 'از نظرسنجی' }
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

  const close = () => setOpenId(null)
  const detail = (v: BoothVoice) => <Detail key={`d${v.id}`} v={v} audio={audio} canErase={canErase} onClose={close} onDecide={decide} onWords={saveWords} onDropPhoto={dropPhoto} onErased={() => (setVoices((all) => all.filter((x) => x.id !== v.id)), setOpenId(null), toast.say('صدا برای همیشه پاک شد.'))} onError={toast.fail} />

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

      {/* the tapes are drawn already: their photos need no arrival (and the page script must not touch them before React does) */}
      <section className={styles.list} aria-label={SHELVES.find((s) => s.id === shelf)!.label} data-settle-off>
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
                {g.voices.flatMap((v) => {
                  const tape = (
                    <li key={v.id} className={styles.item} data-open={openId === v.id || undefined} data-playing={(audio.id === v.id && audio.playing) || undefined} style={{ '--mood': inkOf(v) } as React.CSSProperties}>
                      <TapeCard
                        v={v}
                        open={openId === v.id}
                        playing={audio.id === v.id && audio.playing}
                        progress={audio.id === v.id ? audio.progress : 0}
                        onPlay={() => {
                          // a closed tape opens and plays; the open one closes again (and stops talking)
                          if (openId === v.id) {
                            if (audio.id === v.id && audio.playing) audio.pause()
                            return close()
                          }
                          setOpenId(v.id)
                          if (!(audio.id === v.id && audio.playing)) audio.toggle(v)
                        }}
                        onOpen={() => toggleRow(v)}
                        showStatus={shelf === 'wall' || Boolean(query.trim())}
                        showDay={Boolean(query.trim())}
                      />
                    </li>
                  )
                  // the open tape's drawer takes the whole width under its row; the tapes after it fill the row first
                  return openId === v.id
                    ? [
                        tape,
                        <li key={`drawer-${v.id}`} className={styles.drawer} style={{ '--mood': inkOf(v) } as React.CSSProperties}>
                          {detail(v)}
                        </li>,
                      ]
                    : [tape]
                })}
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

/** One voice on the shelf: the guest's own cassette (the same tape as on the site's voices page:
 *  the shell in the colour of its feeling, the label in their words, their photo), and under it
 *  its name and length. Pressing the tape plays it and opens its drawer; the words open it. */
function TapeCard({ v, open, playing, progress, showStatus, showDay, onPlay, onOpen }: { v: BoothVoice; open: boolean; playing: boolean; progress: number; showStatus: boolean; showDay: boolean; onPlay: () => void; onOpen: () => void }) {
  // a stamp on the tape: the shelf it sits on (when the list mixes shelves), or what to know before deciding
  const mark = showStatus && v.status !== 'approved' ? { s: v.status, word: STATUS_WORD[v.status] } : !v.consent && v.status === 'pending' ? { s: 'private', word: 'فقط برای کافه' } : null
  return (
    <>
      <div className={styles.tapeKey}>
        <Cassette shell={inkOf(v)} title={v.title || undefined} name={v.name || undefined} photo={v.photo ?? undefined} playing={playing} progress={progress} className={styles.cassette} />
        {mark && (
          <span className={styles.stamp} data-s={mark.s} aria-hidden="true">
            {mark.word}
          </span>
        )}
        {/* the whole tape is the key (a key may not hold the tape's own boxes, so it lies over it) */}
        <button type="button" className={styles.tapeHit} onClick={onPlay} aria-pressed={playing} aria-label={`${playing ? 'توقف' : 'پخش'} ${nameOf(v)}`}>
          <span className={styles.tapeIcon} aria-hidden="true">
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16">
              <rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          )}
          </span>
        </button>
      </div>
      <button type="button" className={styles.rowMain} onClick={onOpen} aria-expanded={open}>
        <span className={styles.rowTitle}>
          {nameOf(v)}
          {mark && <span className="sr-only">، {mark.word}</span>}
        </span>
        <span className={styles.rowMeta}>
          <span className={styles.feeling}>{MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS] ?? v.mood}</span> <span className="num">{formatDuration(v.durationMs)}</span>
          <span className={styles.rowWhen}>
            {showDay && <>{day.format(new Date(v.at))}، </>}
            ساعت {hour.format(new Date(v.at))}
          </span>
          {(v.status === 'approved' || v.status === 'featured' || v.stats.plays > 0) && (
            <span className={styles.rowStats}>
              <span title="بار شنیده شد">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
                  <rect x="3" y="14" width="4.5" height="6" rx="1.5" />
                  <rect x="16.5" y="14" width="4.5" height="6" rx="1.5" />
                </svg>
                {faNum(v.stats.plays)}
                <span className="sr-only"> بار شنیده شد</span>
              </span>
              <span title="بار دیده شد">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                {faNum(v.stats.seen)}
                <span className="sr-only"> بار دیده شد</span>
              </span>
            </span>
          )}
        </span>
      </button>
    </>
  )
}

/* ------------------------------------------------------------------ the open voice */

function Detail({
  v,
  audio,
  canErase,
  onClose,
  onDecide,
  onWords,
  onDropPhoto,
  onErased,
  onError,
}: {
  v: BoothVoice
  audio: ReturnType<typeof useAudio>
  canErase: boolean
  onClose: () => void
  onDecide: (v: BoothVoice, s: VoiceStatus) => void
  onWords: (v: BoothVoice, caption: string, notes: string) => void
  onDropPhoto: (v: BoothVoice) => void
  onErased: () => void
  onError: (t: string) => void
}) {
  const ink = inkOf(v)
  const [caption, setCaption] = useState(v.caption)
  const [notes, setNotes] = useState(v.notes)
  const dirty = caption !== v.caption || notes !== v.notes
  const mine = audio.id === v.id
  const playing = mine && audio.playing
  const progress = mine ? audio.progress : 0
  const s = v.stats
  const onWall = v.status === 'approved' || v.status === 'featured'
  return (
    <section className={styles.detail} aria-label={nameOf(v)} style={{ '--mood': ink } as React.CSSProperties}>
      <button type="button" className={styles.close} onClick={onClose} aria-label="بستن">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>

      {/* the deck: the guest's tape, big, and its transport */}
      <div className={styles.deck}>
        <div className={styles.deckTape}>
          <Cassette shell={ink} title={v.title || undefined} name={v.name || undefined} photo={v.photo ?? undefined} playing={playing} progress={progress} />
        </div>
        <div className={styles.transport}>
          <button type="button" className={styles.playBig} onClick={() => audio.toggle(v)} aria-pressed={playing} aria-label={playing ? 'توقف' : 'پخش'}>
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
          <div className={styles.clock}>
            <span className="num">{formatDuration(progress * v.durationMs)}</span>
            <span className={styles.clockOf}>از</span>
            <span className="num">{formatDuration(v.durationMs)}</span>
          </div>
          <button type="button" className={styles.speed} onClick={audio.nextRate} aria-label={`سرعت پخش ${faNum(audio.rate)} برابر`}>
            <span className="num">{faNum(audio.rate)}</span>×
          </button>
        </div>
        {/* the wave: press anywhere to go there; under it, how far listeners stayed */}
        <div
          className={styles.wave}
          dir="ltr"
          onPointerDown={(e) => {
            const x = (e.clientX - e.currentTarget.getBoundingClientRect().left) / e.currentTarget.clientWidth
            if (mine) audio.seek(x)
            else audio.toggle(v, x)
          }}
        >
          <Waveform peaks={v.peaks} progress={progress} color={ink} rest={`color-mix(in oklab, ${ink} 30%, transparent)`} height={64} />
          {s.curve.length > 0 && s.reaches >= 3 && (
            <svg className={styles.retention} viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path d={`M0 20 ${s.curve.map((c, i) => `L${i * 5} ${20 - c * 18}`).join(' ')} L100 20Z`} />
            </svg>
          )}
        </div>
        {s.curve.length > 0 && s.reaches >= 3 && <p className={styles.retentionNote}>سایه زیر موج: شنونده‌ها تا هر جای صدا چقدر ماندند.</p>}
        <div className={styles.deckLinks}>
          <a className={styles.act} href={v.url} download>
            دانلود فایل صدا
          </a>
          {onWall && (
            <a className={styles.act} href={`/voices#v-${v.id}`} target="_blank" rel="noopener">
              دیدنش در سایت
            </a>
          )}
        </div>
      </div>

      {/* the card: what it is and whose, when it came, what guests did with it, the decision, the words */}
      <div className={styles.card}>
        <header className={styles.cardHead}>
          <h3 className={styles.detailTitle}>{nameOf(v)}</h3>
          <dl className={styles.about}>
            <div>
              <dt>موضوع</dt>
              <dd>{THEME_LABELS[v.theme as keyof typeof THEME_LABELS] ?? v.theme}</dd>
            </div>
            <div>
              <dt>فرستنده</dt>
              <dd>{v.name || <span className={styles.muted}>نامش را ننوشته</span>}</dd>
            </div>
            <div>
              <dt>حس و رنگ نوار</dt>
              <dd>
                <span className={styles.swatch} aria-hidden="true" />
                {MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS] ?? v.mood}
              </dd>
            </div>
          </dl>
        </header>

        <dl className={styles.facts}>
          <div>
            <dt>تاریخ ارسال</dt>
            <dd>
              <time dateTime={v.at}>{fullDay(new Date(v.at))}</time>
              <span className={styles.factSub}>ساعت {hour.format(new Date(v.at))}</span>
            </dd>
          </div>
          <div>
            <dt>مدت صدا</dt>
            <dd>
              <span className="num">{formatDuration(v.durationMs)}</span>
              <span className={styles.factSub}>{SOURCE_WORD[v.source] ?? 'ضبط روی سایت'}</span>
            </dd>
          </div>
          <div>
            <dt>وضعیت</dt>
            <dd>
              <span className={styles.state} data-s={v.status}>
                {STATUS_WORD[v.status]}
              </span>
              {v.decidedAt && v.status !== 'pending' && (
                <span className={styles.factSub}>
                  {day.format(new Date(v.decidedAt))}
                  {v.decidedBy && `، با ${v.decidedBy}`}
                </span>
              )}
            </dd>
          </div>
        </dl>

        {/* what guests did with it on the site */}
        <section className={styles.stats} aria-labelledby={`stats-${v.id}`}>
          <h4 id={`stats-${v.id}`} className={styles.blockTitle}>
            روی سایت
          </h4>
          {s.plays || s.seen ? (
            <>
              <div className={styles.tiles}>
                <div className={styles.tile}>
                  <b className="num">{faNum(s.plays)}</b>
                  <span className={styles.tileWord}>بار پخش شد</span>
                  <span className={styles.tileSub}>{s.listeners ? `${faNum(s.listeners)} شنونده جدا` : 'هنوز شنونده‌ای نداشته'}</span>
                </div>
                <div className={styles.tile}>
                  <b className="num">{faNum(s.seen)}</b>
                  <span className={styles.tileWord}>بار دیده شد</span>
                  <span className={styles.tileSub}>هر بار که در صفحه صداها جلوی چشم مهمان آمد</span>
                </div>
                <div className={styles.tile}>
                  <b className="num">{s.reachAvg == null ? '—' : `${faNum(s.reachAvg)}٪`}</b>
                  <span className={styles.tileWord}>تا کجا شنیدند</span>
                  <span className={styles.meter} aria-hidden="true">
                    <span style={{ inlineSize: `${s.reachAvg ?? 0}%` }} />
                  </span>
                  <span className={styles.tileSub}>{s.reaches ? `${faNum(s.finished)} نفر از ${faNum(s.reaches)} تا آخر گوش دادند` : 'از ۲۴ مهر اندازه گرفته می‌شود'}</span>
                </div>
              </div>
              <div className={styles.trend}>
                <Bars days={s.days} />
                <div className={styles.trendText}>
                  <p suppressHydrationWarning>
                    <b>آخرین پخش:</b> {s.lastPlayed ? ago(s.lastPlayed) : 'هنوز نه'}
                  </p>
                  <p>
                    <b>۱۴ روز اخیر:</b> {faNum(s.days.reduce((a, b) => a + b, 0))} پخش
                  </p>
                </div>
              </div>
              <p className={styles.statsNote}>«دیده شد» و «تا کجا» از ۲۴ مهر شمرده می‌شوند و پخش‌ها از قبل‌تر؛ برای همین فعلاً عددشان کمتر است.</p>
            </>
          ) : (
            <p className={styles.statsNone}>{onWall ? 'هنوز کسی این نوار را روی سایت پخش نکرده.' : 'آمار از وقتی جمع می‌شود که نوار روی دیوار صداها برود.'}</p>
          )}
        </section>

        {/* the decision */}
        <section className={styles.decide} aria-labelledby={`decide-${v.id}`}>
          <h4 id={`decide-${v.id}`} className={styles.blockTitle}>
            تصمیم
          </h4>
          <div className={styles.keys} role="group" aria-label="تصمیم">
            {KEYS.map((k) => (
              <button key={k.status} type="button" className={styles.key} data-s={k.status} aria-pressed={v.status === k.status} disabled={k.needsConsent && !v.consent} onClick={() => onDecide(v, k.status)}>
                {k.label}
              </button>
            ))}
          </div>
          <div className={styles.decideFoot}>
            <p className={styles.consent} data-ok={v.consent || undefined}>
              <span className={styles.consentMark} aria-hidden="true">
                {v.consent ? (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                )}
              </span>
              {v.consent ? 'فرستنده اجازه انتشار داده' : 'فقط برای کافه فرستاده؛ روی دیوار نمی‌رود'}
            </p>
            {v.status !== 'pending' && (
              <button type="button" className={styles.act} onClick={() => onDecide(v, 'pending')}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 14 4 9l5-5" />
                  <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
                </svg>
                برگرداندن به صف
              </button>
            )}
          </div>
        </section>

        {v.photo && (
          <section className={styles.photo} aria-labelledby={`photo-${v.id}`}>
            <h4 id={`photo-${v.id}`} className={styles.blockTitle}>
              عکس مهمان
            </h4>
            <div className={styles.photoRow}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.photo} alt="عکسی که مهمان کنار صدایش گذاشته" loading="lazy" />
              <div className={styles.photoSide}>
                <p>روی برچسب نوار و روی دیوار صداها، به رنگ حسش چاپ می‌شود.</p>
                <button type="button" className={styles.act} onClick={() => onDropPhoto(v)}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 4 16 16" />
                  </svg>
                  برداشتن عکس
                </button>
              </div>
            </div>
          </section>
        )}

        {/* the words beside it: one public line, one note for staff */}
        <section className={styles.words} aria-labelledby={`words-${v.id}`}>
          <h4 id={`words-${v.id}`} className={styles.blockTitle}>
            نوشته‌ها
          </h4>
          <label className={styles.field}>
            <span className={styles.fieldHead}>
              <span className={styles.fieldLabel}>جمله آبی زیر این نوار</span>
              <span className={styles.fieldTag}>عمومی</span>
            </span>
            <span className={styles.fieldHint}>در صفحه صداهای سایت، زیر ضبط صوت با «آبی نوشته:» دیده می‌شود.</span>
            <input className={styles.input} value={caption} maxLength={240} onChange={(e) => setCaption(e.target.value)} placeholder="مثلاً: صدایی از یک عصر بارانی" />
          </label>
          <label className={styles.field}>
            <span className={styles.fieldHead}>
              <span className={styles.fieldLabel}>یادداشت داخلی</span>
              <span className={styles.fieldTag} data-private>
                فقط کارکنان
              </span>
            </span>
            <span className={styles.fieldHint}>برای همکارها: چرا این تصمیم، یا چه کاری مانده.</span>
            <textarea className={styles.input} value={notes} rows={3} maxLength={2000} onChange={(e) => setNotes(e.target.value)} />
          </label>
          {dirty && (
            <div className={styles.wordsKeys}>
              <button type="button" className={styles.actPrimary} onClick={() => onWords(v, caption, notes)}>
                ذخیره نوشته‌ها
              </button>
              <button type="button" className={styles.act} onClick={() => (setCaption(v.caption), setNotes(v.notes))}>
                لغو
              </button>
            </div>
          )}
        </section>

        {canErase && <EraseButton v={v} onErased={onErased} onError={onError} />}
      </div>
    </section>
  )
}

/** Plays on each of the last 14 days, as a row of small bars (today last, at the end of the line). */
function Bars({ days }: { days: number[] }) {
  const top = Math.max(1, ...days)
  return (
    <div className={styles.bars} aria-label={`پخش در ۱۴ روز گذشته: ${faNum(days.reduce((a, b) => a + b, 0))} بار`} role="img">
      {days.map((d, i) => (
        <span key={i} style={{ blockSize: `${Math.max(8, (d / top) * 100)}%` }} data-zero={d === 0 || undefined} data-today={i === days.length - 1 || undefined} />
      ))}
    </div>
  )
}

const rel = new Intl.RelativeTimeFormat('fa', { numeric: 'auto' })
/** «۵ دقیقه پیش», «دیروز», «۳ روز پیش». */
function ago(at: string) {
  const min = Math.round((Date.now() - new Date(at).getTime()) / 60000)
  if (min < 60) return min < 2 ? 'همین حالا' : rel.format(-min, 'minute')
  const h = Math.round(min / 60)
  if (h < 24) return rel.format(-h, 'hour')
  return rel.format(-Math.round(h / 24), 'day')
}

/** Erasing for good: a red key at the foot, and a sheet that asks before anything is gone. */
function EraseButton({ v, onErased, onError }: { v: BoothVoice; onErased: () => void; onError: (t: string) => void }) {
  const [asking, setAsking] = useState(false)
  const [busy, start] = useTransition()
  return (
    <div className={styles.erase}>
      <div>
        <p className={styles.eraseTitle}>پاک کردن برای همیشه</p>
        <p className={styles.eraseHint}>فایل صدا و عکسش پاک می‌شوند و برنمی‌گردند. برای برداشتن از سایت، «فقط ما» یا «رد» کافی است.</p>
      </div>
      <button type="button" className={styles.actDanger} onClick={() => setAsking(true)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
        </svg>
        پاک کردن
      </button>
      <Sheet open={asking} onClose={() => setAsking(false)} title="این صدا برای همیشه پاک شود؟" tone="night">
        <p className={styles.askLine}>
          «{nameOf(v)}» {v.name && `از ${v.name}`} با فایل صدا {v.photo && 'و عکسش '}پاک می‌شود. این کار برنمی‌گردد.
        </p>
        <div className={kit.sheetActions}>
          <button
            type="button"
            className={styles.actDangerSolid}
            disabled={busy}
            onClick={() =>
              start(async () => {
                const r = await eraseVoiceAction(v.id)
                if (!r.ok) return setAsking(false), onError(r.error)
                setAsking(false)
                onErased()
              })
            }
          >
            {busy ? 'در حال پاک کردن…' : 'بله، پاک شود'}
          </button>
          <button type="button" className={styles.act} onClick={() => setAsking(false)}>
            نه، بماند
          </button>
        </div>
      </Sheet>
    </div>
  )
}

/* ------------------------------------------------------------------ helpers */

/** One audio channel for the room, with a speed for long voices. */
const RATES = [1, 1.5, 2]
function useAudio() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [id, setId] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [rate, setRate] = useState(1)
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
    rate,
    /** Play or pause a voice; a new one starts from the beginning (or from `at`, a share of its length). */
    toggle(v: BoothVoice, at?: number) {
      const a = el()
      if (id === v.id) return a.paused ? void a.play() : a.pause()
      a.src = v.url
      a.playbackRate = rate
      setId(v.id)
      setProgress(at ?? 0)
      if (at) a.addEventListener('loadedmetadata', () => (a.currentTime = at * a.duration), { once: true })
      void a.play().catch(() => setPlaying(false))
    },
    seek(x: number) {
      const a = el()
      if (a.duration) a.currentTime = Math.max(0, Math.min(1, x)) * a.duration
    },
    nextRate() {
      const r = RATES[(RATES.indexOf(rate) + 1) % RATES.length]!
      setRate(r)
      if (ref.current) ref.current.playbackRate = r
    },
    pause() {
      ref.current?.pause()
    },
    stop() {
      ref.current?.pause()
      setId(null)
      setProgress(0)
    },
  }
}
