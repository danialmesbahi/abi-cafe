'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { PicturePicker } from '../Picture'
import { Sheet, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { addRecordAction, removeRecordAction, reorderRecordsAction, saveRecordAction } from './actions'
import type { CrateRecord } from './data'
import styles from './crate.module.css'

const TONES: { v: string; label: string; hex: string; ink: string }[] = [
  { v: 'sky', label: 'آبی آسمانی', hex: '#6fa5d4', ink: '#1b2563' },
  { v: 'cream', label: 'کرم', hex: '#f4e5bf', ink: '#1b2563' },
  { v: 'navy', label: 'سرمه‌ای', hex: '#1b2563', ink: '#f4e5bf' },
  { v: 'red', label: 'قرمز', hex: '#d8412f', ink: '#fbf9f4' },
  { v: 'palm', label: 'سبز نخلی', hex: '#4c6b58', ink: '#f4e5bf' },
  { v: 'sand', label: 'شنی', hex: '#efe7d6', ink: '#1b2563' },
]
const toneOf = (v: string) => TONES.find((t) => t.v === v) ?? TONES[0]!
const ON_SITE = 12

/**
 * «جعبه‌ی صفحه‌ها»: the records the homepage gramophone plays, standing in a wooden crate.
 * Pull one out to change its sleeve and words, play it on the little turntable, move it
 * along the crate, or take it off the gramophone. A new record is a sound file and a sleeve.
 */
export function Crate({ records: initial }: { records: CrateRecord[] }) {
  const router = useRouter()
  const [records, setRecords] = useState(initial)
  const [open, setOpen] = useState<CrateRecord | null>(null)
  const [adding, setAdding] = useState(false)
  const [, start] = useTransition()
  const toast = useToast()
  const deck = useDeck()
  useEffect(() => setRecords(initial), [initial])

  const playingRec = records.find((r) => r.id === deck.id) ?? null
  const live = records.filter((r) => r.published)

  function move(id: number, dir: -1 | 1) {
    const list = [...records]
    const i = list.findIndex((r) => r.id === id)
    const j = i + dir
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j]!, list[i]!]
    setRecords(list)
    start(async () => {
      const r = await reorderRecordsAction(list.map((x) => x.id))
      if (!r.ok) toast.fail(r.error)
    })
  }

  return (
    <>
      {/* the little turntable */}
      <section className={styles.deckRow} aria-label="گرامافون کوچک">
        <Turntable rec={playingRec} spinning={deck.playing} />
        <div className={styles.deckText}>
          <p className={styles.deckKicker}>{deck.playing && playingRec ? 'در حال پخش' : 'روی گرامافون سایت'}</p>
          <p className={styles.deckTitle}>{deck.playing && playingRec ? playingRec.title : `${faNum(live.length)} صفحه`}</p>
          <p className={styles.deckNote}>{live.length > ON_SITE ? `گرامافون صفحه‌ی اول فقط ${faNum(ON_SITE)} صفحه‌ی اول جعبه را نشان می‌دهد.` : 'ترتیب جعبه همان ترتیبی است که مهمان‌ها روی گرامافون می‌بینند.'}</p>
          {deck.playing && (
            <button type="button" className={kit.btnCream} onClick={deck.stop}>
              توقف
            </button>
          )}
        </div>
      </section>

      {/* the crate */}
      <div className={styles.crate}>
        <ul className={styles.records}>
          {records.map((r, n) => {
            const t = toneOf(r.tone)
            return (
              <li key={r.id} className={styles.slot} style={{ '--lean': `${[-4, 2.5, -1.5, 3.5, -2.5][n % 5]}deg`, '--label': t.hex } as React.CSSProperties} data-off={!r.published || undefined} data-playing={deck.id === r.id || undefined}>
                <span className={styles.vinyl} aria-hidden="true" />
                <button type="button" className={styles.sleeve} onClick={() => setOpen(r)} aria-label={`${r.title}${r.artist ? `، ${r.artist}` : ''}${r.published ? '' : ' (بیرون از گرامافون)'}`}>
                  {r.sleeve ? <img src={r.sleeve.thumb} alt="" loading="lazy" /> : <span className={styles.plain} style={{ color: t.ink }}>{r.title}</span>}
                </button>
                <span className={styles.recTitle}>{r.title}</span>
                {r.artist && <span className={styles.recArtist}>{r.artist}</span>}
                {!r.published && <span className={styles.off}>بیرون از گرامافون</span>}
              </li>
            )
          })}
          <li className={styles.slot}>
            <button type="button" className={`${styles.sleeve} ${styles.addSleeve}`} onClick={() => setAdding(true)}>
              <span aria-hidden="true">+</span>
              صفحه‌ی تازه
            </button>
          </li>
        </ul>
        <div className={styles.crateFront} aria-hidden="true">
          <span>آبی</span>
        </div>
      </div>

      <RecordSheet
        rec={open}
        index={open ? records.findIndex((r) => r.id === open.id) : -1}
        total={records.length}
        playing={deck.id === open?.id && deck.playing}
        onPlay={(r) => deck.toggle(r)}
        onMove={(r, dir) => (move(r.id, dir), setOpen((o) => o))}
        onClose={() => setOpen(null)}
        onSaved={(r) => {
          setRecords((all) => all.map((x) => (x.id === r.id ? r : x)))
          setOpen(null)
          toast.say(`«${r.title}» ذخیره شد.`)
        }}
        onRemoved={(r) => {
          if (deck.id === r.id) deck.stop()
          setRecords((all) => all.filter((x) => x.id !== r.id))
          setOpen(null)
          toast.say(`«${r.title}» از جعبه برداشته شد.`)
        }}
        onError={toast.fail}
      />
      <AddSheet
        open={adding}
        onClose={() => setAdding(false)}
        onAdded={(title) => {
          setAdding(false)
          toast.say(`«${title}» در جعبه گذاشته شد.`)
          router.refresh()
        }}
        onError={toast.fail}
      />
      {toast.view}
    </>
  )
}

function Turntable({ rec, spinning }: { rec: CrateRecord | null; spinning: boolean }) {
  const t = toneOf(rec?.tone ?? 'sky')
  return (
    <svg viewBox="0 0 220 170" className={styles.turntable} data-spinning={spinning || undefined} aria-hidden="true">
      <rect x="6" y="14" width="208" height="150" rx="16" fill="var(--wood-dark)" />
      <rect x="6" y="10" width="208" height="146" rx="16" fill="var(--wood-light)" />
      <g className={styles.platter}>
        <circle cx="92" cy="83" r="64" fill="var(--night)" />
        {[56, 48, 40, 32].map((r) => (
          <circle key={r} cx="92" cy="83" r={r} fill="none" stroke="var(--night-up)" strokeWidth="1.2" />
        ))}
        <circle cx="92" cy="83" r="22" fill={t.hex} />
        {rec?.sleeve && (
          <>
            <clipPath id="tt-label">
              <circle cx="92" cy="83" r="21" />
            </clipPath>
            <image href={rec.sleeve.thumb} x="71" y="62" width="42" height="42" clipPath="url(#tt-label)" preserveAspectRatio="xMidYMid slice" />
          </>
        )}
        <circle cx="92" cy="83" r="3" fill="var(--gold)" />
        <path d="M60 50a46 46 0 0 1 22-12" stroke="#fff" strokeOpacity=".18" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
      <g className={styles.arm} data-on={spinning || undefined}>
        <circle cx="186" cy="34" r="10" fill="var(--gold)" />
        <path d="M186 34 L176 112 L150 128" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="140" y="122" width="16" height="10" rx="2" fill="var(--abi-900)" transform="rotate(-30 148 127)" />
      </g>
    </svg>
  )
}

function RecordSheet({
  rec,
  index,
  total,
  playing,
  onPlay,
  onMove,
  onClose,
  onSaved,
  onRemoved,
  onError,
}: {
  rec: CrateRecord | null
  index: number
  total: number
  playing: boolean
  onPlay: (r: CrateRecord) => void
  onMove: (r: CrateRecord, dir: -1 | 1) => void
  onClose: () => void
  onSaved: (r: CrateRecord) => void
  onRemoved: (r: CrateRecord) => void
  onError: (t: string) => void
}) {
  const [d, setD] = useState<CrateRecord | null>(rec)
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  const [last, setLast] = useState<number | null>(null)
  if ((rec?.id ?? null) !== last) {
    setLast(rec?.id ?? null)
    setD(rec)
    setSure(false)
  }
  const set = <K extends keyof CrateRecord>(k: K, v: CrateRecord[K]) => setD((x) => (x ? { ...x, [k]: v } : x))
  return (
    <Sheet open={Boolean(rec)} onClose={onClose} title={d?.title || 'صفحه'}>
      {d && rec && (
        <>
          <div className={styles.sheetTop}>
            <button type="button" className={styles.playBig} onClick={() => onPlay(rec)} aria-pressed={playing}>
              {playing ? 'توقف' : 'پخش روی گرامافون کوچک'}
            </button>
            <span className={styles.moveRow}>
              <button type="button" className={kit.btnGhost} disabled={index <= 0} onClick={() => onMove(rec, -1)}>
                → جلوتر در جعبه
              </button>
              <button type="button" className={kit.btnGhost} disabled={index >= total - 1} onClick={() => onMove(rec, 1)}>
                عقب‌تر ←
              </button>
            </span>
          </div>
          <Words d={d} set={set} />
          <div className={kit.sheetActions}>
            {sure ? (
              <button
                type="button"
                className={kit.btnDanger}
                disabled={busy}
                onClick={() =>
                  start(async () => {
                    const r = await removeRecordAction(d.id)
                    if (!r.ok) return onError(r.error)
                    onRemoved(d)
                  })
                }
              >
                بله، از جعبه برداشته شود
              </button>
            ) : (
              <button type="button" className={kit.btnDanger} onClick={() => setSure(true)}>
                برداشتن
              </button>
            )}
            <button
              type="button"
              className={kit.btn}
              disabled={busy || !d.title.trim()}
              onClick={() =>
                start(async () => {
                  const r = await saveRecordAction(d.id, { title: d.title, artist: d.artist, note: d.note, sleeve: d.sleeve?.id ?? null, tone: d.tone, published: d.published })
                  if (!r.ok) return onError(r.error)
                  onSaved(d)
                })
              }
            >
              ذخیره
            </button>
          </div>
        </>
      )}
    </Sheet>
  )
}

function Words({ d, set }: { d: Pick<CrateRecord, 'title' | 'artist' | 'note' | 'sleeve' | 'tone' | 'published'>; set: <K extends keyof CrateRecord>(k: K, v: CrateRecord[K]) => void }) {
  return (
    <>
      <div className={kit.field}>
        <span className={kit.label}>جلد صفحه</span>
        <PicturePicker image={d.sleeve} onChange={(img) => set('sleeve', img)} alt={`جلد ${d.title}`} shape="square" hint="مربعی بهتر است؛ روی برچسب وسط صفحه هم می‌نشیند." />
      </div>
      <label className={kit.field}>
        <span className={kit.label}>نام آهنگ</span>
        <input className={kit.input} value={d.title} maxLength={80} onChange={(e) => set('title', e.target.value)} />
      </label>
      <label className={kit.field}>
        <span className={kit.label}>هنرمند</span>
        <input className={kit.input} value={d.artist} maxLength={80} onChange={(e) => set('artist', e.target.value)} />
      </label>
      <label className={kit.field}>
        <span className={kit.label}>یک جمله درباره‌ی این آهنگ</span>
        <input className={kit.input} value={d.note} maxLength={200} onChange={(e) => set('note', e.target.value)} />
      </label>
      <div className={kit.field}>
        <span className={kit.label}>رنگ برچسب وسط صفحه</span>
        <div className={styles.tones} role="radiogroup" aria-label="رنگ برچسب">
          {TONES.map((t) => (
            <button key={t.v} type="button" role="radio" aria-checked={d.tone === t.v} className={styles.tone} style={{ background: t.hex }} onClick={() => set('tone', t.v)} title={t.label}>
              <span className="sr-only">{t.label}</span>
            </button>
          ))}
        </div>
      </div>
      <button type="button" role="switch" aria-checked={d.published} className={kit.switch} onClick={() => set('published', !d.published)}>
        <span>
          روی گرامافون سایت
          <small>خاموش: در جعبه می‌ماند ولی مهمان‌ها نمی‌بینند</small>
        </span>
        <span className={kit.lever} aria-hidden="true" />
      </button>
    </>
  )
}

function AddSheet({ open, onClose, onAdded, onError }: { open: boolean; onClose: () => void; onAdded: (title: string) => void; onError: (t: string) => void }) {
  const fresh = { title: '', artist: '', note: '', sleeve: null, tone: 'sky', published: true }
  const [d, setD] = useState<Pick<CrateRecord, 'title' | 'artist' | 'note' | 'sleeve' | 'tone' | 'published'>>(fresh)
  const [file, setFile] = useState<File | null>(null)
  const [busy, start] = useTransition()
  const input = useRef<HTMLInputElement>(null)
  const close = () => (setD(fresh), setFile(null), onClose())
  const set = <K extends keyof CrateRecord>(k: K, v: CrateRecord[K]) => setD((x) => ({ ...x, [k]: v }))
  return (
    <Sheet open={open} onClose={close} title="صفحه‌ی تازه">
      <div className={styles.fileRow}>
        <button type="button" className={kit.btn} onClick={() => input.current?.click()}>
          {file ? 'فایل دیگر' : 'انتخاب فایل آهنگ'}
        </button>
        <span className={styles.fileName}>{file ? `${file.name} • ${faNum(Math.round(file.size / 1024 / 102.4) / 10)} مگابایت` : 'mp3، m4a، ogg یا wav، تا ۱۴ مگابایت'}</span>
        <input
          ref={input}
          type="file"
          accept="audio/*,.mp3,.m4a,.ogg,.wav"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null
            setFile(f)
            if (f && !d.title) set('title', f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '))
            e.target.value = ''
          }}
        />
      </div>
      <Words d={d} set={set} />
      <div className={kit.sheetActions}>
        <button
          type="button"
          className={kit.btn}
          disabled={busy || !file || !d.title.trim()}
          onClick={() =>
            start(async () => {
              const form = new FormData()
              form.set('file', file!)
              form.set('words', JSON.stringify({ ...d, sleeve: d.sleeve?.id ?? null }))
              const r = await addRecordAction(form)
              if (!r.ok) return onError(r.error)
              onAdded(d.title)
              setD(fresh)
              setFile(null)
            })
          }
        >
          {busy ? 'در حال گذاشتن در جعبه…' : 'در جعبه بگذار'}
        </button>
      </div>
    </Sheet>
  )
}

function useDeck() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [id, setId] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => () => ref.current?.pause(), [])
  const el = () => {
    if (!ref.current) {
      const a = new Audio()
      a.addEventListener('play', () => setPlaying(true))
      a.addEventListener('pause', () => setPlaying(false))
      a.addEventListener('ended', () => setPlaying(false))
      ref.current = a
    }
    return ref.current
  }
  return {
    id,
    playing,
    toggle(r: CrateRecord) {
      const a = el()
      if (id === r.id) return a.paused ? void a.play() : a.pause()
      a.src = r.url
      setId(r.id)
      void a.play().catch(() => setPlaying(false))
    },
    stop() {
      ref.current?.pause()
      setId(null)
    },
  }
}
