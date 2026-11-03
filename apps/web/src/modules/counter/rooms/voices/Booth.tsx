'use client'

import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { formatDuration } from '@/lib/persian'
import { Cassette } from '@/modules/voices/components/Cassette'
import { MOOD_LABELS } from '@/modules/voices/constants'
import { faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { decideVoiceAction, voiceDetailsAction, voicePhotoShownAction, voiceWordsAction } from './actions'
import { useAudio } from './audio'
import type { Details } from './Back'
import type { BoothVoice, VoiceStatus } from './data'
import { Deck } from './Deck'
import { findVoices, SHELVES, shelfCounts, type Shelf } from './find'
import { day, hour, inkOf, KEYS, nameOf, STATUS_WORD } from './words'
import styles from './booth.module.css'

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
/** The deck's last decision, which its «برگردان» key takes back. */
type Last = { id: number; was: VoiceStatus; now: VoiceStatus }

/**
 * «صداها»: the voices left on the café's red telephone, as rows in the side panel's language.
 * One field finds any voice (Persian, English or Finglish; title, sender, notes, feeling,
 * subject), and the shelves beside it say how many each holds. A tape pressed opens the shelf as
 * a deck in a sheet (`Deck`), at that tape: thrown or keyed, each decision brings up the next
 * tape. What waits is always first, with a key to start on its queue. Laid out like «امروز»: on a
 * wide screen the field and the shelves are one column that stays put while only the list beside
 * it scrolls.
 */
export function Booth({ voices: initial, canErase }: { voices: BoothVoice[]; canErase: boolean }) {
  const [voices, setVoices] = useState(initial)
  const [shelf, setShelf] = useState<Shelf>(initial.some((v) => v.status === 'pending') ? 'waiting' : 'wall')
  const [query, setQuery] = useState('')
  const [deck, setDeck] = useState(false)
  const [openId, setOpenId] = useState<number | null>(null)
  const [last, setLast] = useState<Last | null>(null)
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

  /** The deck moves on from the open tape to the one after it (and plays it, if this one was playing). */
  function moveOn(v: BoothVoice) {
    if (openId !== v.id) return
    const wasPlaying = audio.id === v.id && audio.playing
    const next = listed[listed.findIndex((x) => x.id === v.id) + 1] ?? null
    audio.stop()
    setOpenId(next?.id ?? null)
    if (next && wasPlaying) audio.toggle(next)
  }

  /** A decision; in the deck it brings up the next tape. */
  function decide(v: BoothVoice, status: VoiceStatus) {
    const key = KEYS.find((k) => k.status === status)
    if (key?.needsConsent && !v.consent) return toast.fail('فرستنده اجازه انتشار نداده؛ این صدا فقط می‌تواند پیش خودمان بماند.')
    moveOn(v)
    if (status === v.status) return
    const was = v.status
    patch(v.id, { status })
    setLast({ id: v.id, was, now: status })
    start(async () => {
      const r = await decideVoiceAction(v.id, status)
      if (!r.ok) {
        patch(v.id, { status: was })
        setLast(null)
        return toast.fail(r.error)
      }
      toast.say(`${nameOf(v)}: ${key?.said ?? 'برگشت به صف.'}`, () => undo({ id: v.id, was, now: status }))
    })
  }

  /** Take a decision back: the tape returns to where it was, on top of the deck. */
  function undo(l: Last | null = last) {
    if (!l) return
    patch(l.id, { status: l.was })
    setLast(null)
    audio.stop()
    setOpenId(l.id)
    start(async () => {
      const back = await decideVoiceAction(l.id, l.was)
      if (!back.ok) (patch(l.id, { status: l.now }), toast.fail(back.error))
    })
  }

  function showPhoto(v: BoothVoice, shown: boolean) {
    patch(v.id, { photoShown: shown })
    start(async () => {
      const r = await voicePhotoShownAction(v.id, shown)
      if (!r.ok) return patch(v.id, { photoShown: !shown }), toast.fail(r.error)
      toast.say(shown ? 'عکس دوباره روی سایت دیده می‌شود.' : 'عکس از سایت برداشته شد؛ پیش خودمان می‌ماند.', () => showPhoto({ ...v, photoShown: shown }, !shown))
    })
  }

  function saveDetails(v: BoothVoice, d: Details) {
    const was: Details = { title: v.title, name: v.name, theme: v.theme, mood: v.mood }
    patch(v.id, d)
    start(async () => {
      const r = await voiceDetailsAction(v.id, d)
      if (!r.ok) return patch(v.id, was), toast.fail(r.error)
      toast.say('جزئیات نوار درست شد.', () => saveDetails({ ...v, ...d }, was))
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
    setLast(null)
  }

  /** Open the shelf as a deck, at this tape (playing it, when its tape was pressed). */
  function openDeck(v: BoothVoice, play = false) {
    setOpenId(v.id)
    setDeck(true)
    if (play && !(audio.id === v.id && audio.playing)) audio.toggle(v)
  }
  function closeDeck() {
    setDeck(false)
    setOpenId(null)
    setLast(null)
    audio.pause()
  }

  // «/» goes to the field; the space bar plays or stops the last voice played (the deck has its own keys)
  useEffect(() => {
    if (deck) return
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest('input, textarea, dialog, button, summary')
      if (e.key === '/' && !typing) return e.preventDefault(), field.current?.focus()
      if (typing) return
      const heard = voices.find((v) => v.id === audio.id)
      if (e.key === ' ' && heard) return e.preventDefault(), audio.toggle(heard)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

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
          <kbd>فاصله</kbd> پخش و توقف • <kbd>/</kbd> جستجو
        </p>
      </div>

      {/* the tapes are drawn already: their photos need no arrival (and the page script must not touch them before React does) */}
      <section className={styles.list} aria-label={SHELVES.find((s) => s.id === shelf)!.label} data-settle-off>
        {query.trim() && listed.length > 0 && <p className={styles.found}>{faNum(listed.length)} صدا پیدا شد</p>}
        {/* what waits is listened to as a deck, in the list's order */}
        {shelf === 'waiting' && !query.trim() && listed.length > 0 && (
          <button type="button" className={`${kit.btnCream} ${styles.start}`} onClick={() => openDeck(listed[0]!, true)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
            گوش دادن به صف
            <span className={styles.startCount}>{faNum(listed.length)} نوار</span>
          </button>
        )}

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
                    <TapeCard
                      v={v}
                      playing={audio.id === v.id && audio.playing}
                      progress={audio.id === v.id ? audio.progress : 0}
                      onPlay={() => openDeck(v, true)}
                      onOpen={() => openDeck(v)}
                      showStatus={shelf === 'wall' || Boolean(query.trim())}
                      showDay={Boolean(query.trim())}
                    />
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

      <Deck
        open={deck}
        list={listed}
        v={open}
        label={query.trim() ? `${SHELVES.find((s) => s.id === shelf)!.label}، با «${query.trim()}»` : SHELVES.find((s) => s.id === shelf)!.label}
        waiting={shelf === 'waiting'}
        audio={audio}
        canErase={canErase}
        canUndo={Boolean(last)}
        toast={deck ? toast.view : null}
        onClose={closeDeck}
        onGo={(id) => (audio.stop(), setOpenId(id))}
        onDecide={decide}
        onUndo={() => undo()}
        onWords={saveWords}
        onPhotoShown={showPhoto}
        onDetails={saveDetails}
        onErased={(v) => (moveOn(v), setVoices((all) => all.filter((x) => x.id !== v.id)), toast.say('صدا برای همیشه پاک شد.'))}
        onError={toast.fail}
      />
      {!deck && toast.view}
    </div>
  )
}

/* ------------------------------------------------------------------ one row */

/** One voice on the shelf: the guest's own cassette (the same tape as on the site's voices page:
 *  the shell in the colour of its feeling, the label in their words, their photo), and under it
 *  its name and length. Pressing the tape opens the deck at it and plays it; the words open the deck. */
function TapeCard({ v, playing, progress, showStatus, showDay, onPlay, onOpen }: { v: BoothVoice; playing: boolean; progress: number; showStatus: boolean; showDay: boolean; onPlay: () => void; onOpen: () => void }) {
  // a word under the name: the shelf it sits on (when the list mixes shelves), or what to know before deciding
  const mark = showStatus && v.status !== 'approved' ? { s: v.status, word: STATUS_WORD[v.status] } : !v.consent && v.status === 'pending' ? { s: 'private', word: 'فقط برای کافه' } : null
  return (
    <>
      <div className={styles.tapeKey}>
        <Cassette shell={inkOf(v)} title={v.title || undefined} name={v.name || undefined} photo={v.photo ?? undefined} playing={playing} progress={progress} className={styles.cassette} />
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
      <button type="button" className={styles.rowMain} onClick={onOpen} aria-haspopup="dialog">
        <span className={styles.rowTitle}>
          {nameOf(v)}
        </span>
        {mark && (
          <span className={styles.rowMark} data-s={mark.s}>
            {mark.word}
          </span>
        )}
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
