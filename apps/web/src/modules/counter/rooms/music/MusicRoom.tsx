'use client'

/* eslint-disable @next/next/no-img-element */
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { formatDuration, searchKey } from '@/lib/persian'
import { ON_GRAMOPHONE } from '@/modules/music/crate'
import { readFile, readTags, type FileTags } from '@/modules/music/tags'
import type { DeskImage } from '../menu/data'
import { PicturePicker, shrink } from '../Picture'
import { uploadPictureAction } from '../pictures'
import { faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import pic from '../picture.module.css'
import { addRecordAction, removeRecordAction, reorderRecordsAction, saveRecordAction, setLengthAction, setLiveAction } from './actions'
import type { CrateRecord } from './data'
import styles from './music.module.css'

/** a form on the night wall: the kit's fields and the picture picker in their night dress */
const NIGHT = `${kit.night} ${pic.night}`

const TONES: { v: string; label: string; hex: string }[] = [
  { v: 'sky', label: 'آبی آسمانی', hex: '#6fa5d4' },
  { v: 'cream', label: 'کرم', hex: '#f4e5bf' },
  { v: 'navy', label: 'سرمه‌ای', hex: '#1b2563' },
  { v: 'red', label: 'قرمز', hex: '#d8412f' },
  { v: 'palm', label: 'سبز نخلی', hex: '#4c6b58' },
  { v: 'sand', label: 'شنی', hex: '#efe7d6' },
]
const toneOf = (v: string) => TONES.find((t) => t.v === v) ?? TONES[0]!

type View = 'all' | 'live' | 'off' | 'bare'
const VIEWS: { v: View; label: string }[] = [
  { v: 'all', label: 'همه' },
  { v: 'live', label: 'روی گرامافون سایت' },
  { v: 'off', label: 'خاموش' },
  { v: 'bare', label: 'بی‌جلد' },
]
const inView = (r: CrateRecord, v: View) => (v === 'live' ? r.published : v === 'off' ? !r.published : v === 'bare' ? !r.sleeve : true)

const AUDIO = /\.(mp3|m4a|ogg|oga|opus|wav|aac|flac|webm)$/i
const MAX = 14 * 1024 * 1024
const len = (s: number | null) => (s ? formatDuration(s * 1000) : '')

/** A file on its way into the crate: read, then sent. */
interface Incoming {
  key: string
  file: File
  title: string
  artist: string
  cover: string | null
  state: 'reading' | 'sending' | 'failed'
  error?: string
}

/**
 * «گرامافون»: the records the homepage gramophone plays, as a numbered play list in the order
 * guests hear them. The side holds the field, the little player, the lists and the drop for new
 * files; a new file brings its own name, artist, length and cover. A record opens in the list's
 * place (a page of its own on a phone): its cover, its words, its place, on or off the site.
 */
export function MusicRoom({ records: initial }: { records: CrateRecord[] }) {
  const router = useRouter()
  const toast = useToast()
  const deck = useDeck()
  const [records, setRecords] = useState(initial)
  const [view, setView] = useState<View>('all')
  const [q, setQ] = useState('')
  const [openId, setOpenId] = useState<number | null>(null)
  const [incoming, setIncoming] = useState<Incoming[]>([])
  const [dragId, setDragId] = useState<number | null>(null)
  const [over, setOver] = useState(false)
  const [, start] = useTransition()
  const fileInput = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const listY = useRef(0)
  const latest = useRef(records)
  latest.current = records
  useEffect(() => setRecords(initial), [initial])

  const live = records.filter((r) => r.published)
  const key = searchKey(q.trim())
  const shown = records.filter((r) => inView(r, view) && (!key || searchKey(`${r.title} ${r.artist}`).includes(key)))
  const canMove = view === 'all' && !key
  /** the last record the homepage still shows: the fold goes under it */
  const lastOnSite = live.length > ON_GRAMOPHONE ? live[ON_GRAMOPHONE - 1]!.id : null
  const open = records.find((r) => r.id === openId) ?? null
  const counts = useMemo(() => Object.fromEntries(VIEWS.map((v) => [v.v, records.filter((r) => inView(r, v.v)).length])) as Record<View, number>, [records])

  // «/» puts you in the field (a desk with a keyboard)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      e.preventDefault()
      field.current?.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  // records that came without a length are measured here, one at a time, and remembered
  useEffect(() => {
    const todo = records.filter((r) => !r.duration && r.url)
    if (!todo.length || incoming.length) return
    let stop = false
    void (async () => {
      for (const r of todo) {
        if (stop) return
        const s = await measure(r.url)
        if (!s || stop) continue
        setRecords((all) => all.map((x) => (x.id === r.id ? { ...x, duration: s } : x)))
        void setLengthAction(r.id, s).catch(() => undefined)
      }
    })()
    return () => {
      stop = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [records.length, incoming.length])

  /* a wide screen puts the record in the list's place: up to the top, and back to the row after */
  const wide = () => matchMedia('(min-width: 1024px)').matches
  function openRecord(id: number) {
    listY.current = scrollY
    setOpenId(id)
    if (wide()) requestAnimationFrame(() => scrollTo({ top: 0 }))
  }
  function closeRecord() {
    setOpenId(null)
    if (wide()) requestAnimationFrame(() => scrollTo({ top: listY.current }))
  }

  function persistOrder(next: CrateRecord[], before: CrateRecord[]) {
    start(async () => {
      const r = await reorderRecordsAction(next.map((x) => x.id))
      if (!r.ok) {
        setRecords(before)
        return toast.fail(r.error)
      }
      toast.say('ترتیب گرامافون عوض شد.', () => {
        setRecords(before)
        void reorderRecordsAction(before.map((x) => x.id)).catch(() => undefined)
      })
    })
  }

  function move(id: number, to: number) {
    const before = latest.current
    const next = moveTo(before, id, to)
    if (next === before) return
    setRecords(next)
    persistOrder(next, before)
  }

  function toggleLive(r: CrateRecord) {
    const on = !r.published
    setRecords((all) => all.map((x) => (x.id === r.id ? { ...x, published: on } : x)))
    start(async () => {
      const res = await setLiveAction(r.id, on)
      if (!res.ok) {
        setRecords((all) => all.map((x) => (x.id === r.id ? { ...x, published: !on } : x)))
        return toast.fail(res.error)
      }
      toast.say(on ? `«${r.title}» روی گرامافون سایت است.` : `«${r.title}» از گرامافون سایت برداشته شد؛ در جعبه می‌ماند.`, () => {
        setRecords((all) => all.map((x) => (x.id === r.id ? { ...x, published: !on } : x)))
        void setLiveAction(r.id, !on).catch(() => undefined)
      })
    })
  }

  /* dragging by the grip: the list reorders under the finger, and is written once at the end */
  function grab(e: React.PointerEvent<HTMLButtonElement>, id: number) {
    if (!canMove || e.button > 0) return
    e.preventDefault()
    const grip = e.currentTarget
    grip.setPointerCapture(e.pointerId)
    const before = latest.current
    setDragId(id)
    const onMove = (ev: PointerEvent) => {
      const rows = [...(listRef.current?.querySelectorAll<HTMLElement>('[data-row]') ?? [])]
      const others = rows.filter((row) => row.dataset.row !== String(id))
      const to = others.filter((row) => {
        const b = row.getBoundingClientRect()
        return b.top + b.height / 2 < ev.clientY
      }).length
      setRecords((all) => moveTo(all, id, to))
      if (ev.clientY > innerHeight - 70) scrollBy(0, 14)
      else if (ev.clientY < 130) scrollBy(0, -14)
    }
    const onUp = () => {
      grip.removeEventListener('pointermove', onMove)
      grip.removeEventListener('pointerup', onUp)
      grip.removeEventListener('pointercancel', onUp)
      setDragId(null)
      const next = latest.current
      if (next.some((r, n) => r.id !== before[n]?.id)) persistOrder(next, before)
    }
    grip.addEventListener('pointermove', onMove)
    grip.addEventListener('pointerup', onUp)
    grip.addEventListener('pointercancel', onUp)
  }

  /* new files: each is read in the browser, its cover goes up, then the sound itself */
  const queue = useRef<Incoming[]>([])
  const running = useRef(false)
  const take = useCallback(
    (files: FileList | File[]) => {
      const fresh: Incoming[] = []
      for (const file of [...files]) {
        if (!/^(audio|video)\//.test(file.type) && !AUDIO.test(file.name)) {
          toast.fail(`«${file.name}» فایل صوتی نیست.`)
          continue
        }
        if (file.size > MAX) {
          toast.fail(`«${file.name}» بزرگ‌تر از ۱۴ مگابایت است.`)
          continue
        }
        fresh.push({ key: `${file.name}-${file.size}-${Math.random()}`, file, title: file.name, artist: '', cover: null, state: 'reading' })
      }
      if (!fresh.length) return
      setView('all')
      setQ('')
      setIncoming((all) => [...all, ...fresh])
      queue.current.push(...fresh)
      void run()
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [toast],
  )

  async function run() {
    if (running.current) return
    running.current = true
    let added = 0
    let lastTitle = ''
    while (queue.current.length) {
      const job = queue.current.shift()!
      const patch = (p: Partial<Incoming>) => setIncoming((all) => all.map((x) => (x.key === job.key ? { ...x, ...p } : x)))
      try {
        const tags = await readFile(job.file)
        const cover = tags.cover ? URL.createObjectURL(new Blob([tags.cover.bytes as BlobPart], { type: tags.cover.type })) : null
        patch({ title: tags.title, artist: tags.artist, cover, state: 'sending' })
        const duration = tags.duration ?? (await measure(URL.createObjectURL(job.file), true))
        const sleeve = tags.cover ? await sendCover(tags, tags.title) : null
        const form = new FormData()
        form.set('file', job.file)
        form.set('words', JSON.stringify({ title: tags.title, artist: tags.artist, note: '', sleeve: sleeve?.id ?? null, tone: 'sky', published: true, duration }))
        const r = await addRecordAction(form)
        if (!r.ok) {
          patch({ state: 'failed', error: r.error })
          continue
        }
        const rec: CrateRecord = { id: r.id, title: tags.title, artist: tags.artist, note: '', url: r.url, tone: 'sky', sleeve, published: true, order: r.order, duration: duration ?? null }
        setRecords((all) => [...all.filter((x) => x.id !== rec.id), rec])
        setIncoming((all) => all.filter((x) => x.key !== job.key))
        added++
        lastTitle = tags.title
      } catch {
        patch({ state: 'failed', error: 'این فایل خوانده نشد.' })
      }
    }
    running.current = false
    if (added) {
      toast.say(added === 1 ? `«${lastTitle}» به گرامافون اضافه شد.` : `${faNum(added)} آهنگ به گرامافون اضافه شد.`)
      router.refresh()
    }
  }

  function retry(job: Incoming) {
    const again = { ...job, state: 'reading' as const, error: undefined }
    setIncoming((all) => all.map((x) => (x.key === job.key ? again : x)))
    queue.current.push(again)
    void run()
  }

  const rows = (
    <ol ref={listRef} className={styles.rows} aria-label="صفحه‌های گرامافون" data-settle-off>
      {shown.map((r) => {
        const n = records.indexOf(r)
        const playing = deck.id === r.id && deck.playing
        const hidden = r.published && lastOnSite !== null && live.indexOf(r) >= ON_GRAMOPHONE
        return (
          <Fragment key={r.id}>
          <li data-row={r.id} className={styles.row} data-off={!r.published || undefined} data-lift={dragId === r.id || undefined} data-here={deck.id === r.id || undefined}>
            {canMove && (
              <button
                type="button"
                className={styles.grip}
                onPointerDown={(e) => grab(e, r.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                    e.preventDefault()
                    move(r.id, n + (e.key === 'ArrowUp' ? -1 : 1))
                    requestAnimationFrame(() => (e.target as HTMLElement).focus())
                  }
                }}
                aria-label={`جابه‌جا کردن «${r.title}»، جای ${faNum(n + 1)} از ${faNum(records.length)}`}
                title="بکش، یا با کلیدهای بالا و پایین"
              >
                <Dots />
              </button>
            )}
            <span className={styles.num} aria-hidden="true">
              {faNum(n + 1)}
            </span>
            <button type="button" className={styles.thumb} onClick={() => deck.toggle(r)} aria-pressed={playing} aria-label={`${playing ? 'توقف' : 'پخش'} «${r.title}»`}>
              <Cover rec={r} />
              <span className={styles.thumbKey} aria-hidden="true">
                {playing ? <PauseIcon /> : <PlayIcon />}
              </span>
            </button>
            <button type="button" className={styles.rowMain} onClick={() => openRecord(r.id)}>
              <span className={styles.name}>
                <b>{r.title}</b>
                <small>
                  {[r.artist, !r.published ? 'خاموش' : hidden ? 'بعد از ۱۲ صفحه اول؛ روی سایت دیده نمی‌شود' : '', !r.sleeve ? 'بی‌جلد' : ''].filter(Boolean).join(' • ') || 'هنرمند نوشته نشده'}
                  {r.duration ? <span className={styles.lenIn}> • {len(r.duration)}</span> : null}
                </small>
              </span>
              <span className={styles.len}>{len(r.duration)}</span>
            </button>
            <button type="button" role="switch" aria-checked={r.published} className={styles.lever} onClick={() => toggleLive(r)} aria-label={`«${r.title}» روی گرامافون سایت`}>
              <span />
            </button>
          </li>
          {lastOnSite === r.id && canMove && <li className={styles.fold}>گرامافون صفحه اول تا اینجا را نشان می‌دهد؛ پایینی‌ها در جعبه می‌مانند.</li>}
          </Fragment>
        )
      })}
      {incoming.map((x) => (
        <li key={x.key} className={styles.row} data-coming={x.state}>
          <span className={styles.num} aria-hidden="true">
            +
          </span>
          <span className={styles.thumb}>{x.cover ? <img src={x.cover} alt="" /> : <span className={styles.blank} />}</span>
          <span className={styles.rowMain}>
            <span className={styles.name}>
              <b>{x.title}</b>
              <small role={x.state === 'failed' ? 'alert' : undefined}>{x.state === 'reading' ? 'در حال خواندن نام و جلد از فایل…' : x.state === 'sending' ? `در حال فرستادن${x.artist ? ` • ${x.artist}` : ''}…` : x.error}</small>
            </span>
          </span>
          {x.state === 'failed' && (
            <span className={styles.comingKeys}>
              <button type="button" onClick={() => retry(x)}>
                دوباره
              </button>
              <button type="button" onClick={() => setIncoming((all) => all.filter((y) => y.key !== x.key))} aria-label={`کنار گذاشتن «${x.title}»`}>
                <XIcon />
              </button>
            </span>
          )}
        </li>
      ))}
    </ol>
  )

  return (
    <div
      className={styles.room}
      data-open={open ? '' : undefined}
      onDragOver={(e) => {
        if (![...e.dataTransfer.types].includes('Files')) return
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setOver(false)
      }}
      onDrop={(e) => {
        if (!e.dataTransfer.files.length) return
        e.preventDefault()
        setOver(false)
        take(e.dataTransfer.files)
      }}
    >
      <div className={styles.side} data-settle-off>
        <div className={styles.find}>
          <label className={styles.search}>
            <SearchIcon />
            <input ref={field} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی آهنگ یا هنرمند" aria-label="جستجوی آهنگ یا هنرمند" enterKeyHint="search" />
            {q ? (
              <button type="button" className={styles.clear} onClick={() => (setQ(''), field.current?.focus())} aria-label="پاک کردن جستجو">
                <XIcon />
              </button>
            ) : (
              <kbd className={styles.slash}>/</kbd>
            )}
          </label>
          <div className={styles.views} role="radiogroup" aria-label="کدام صفحه‌ها">
            {VIEWS.map((v) => (
              <button key={v.v} type="button" role="radio" aria-checked={view === v.v} className={styles.view} onClick={() => setView(v.v)} disabled={v.v !== 'all' && !counts[v.v]}>
                <span>{v.label}</span>
                <i>{faNum(counts[v.v])}</i>
              </button>
            ))}
          </div>
        </div>

        <Deck deck={deck} rec={records.find((r) => r.id === deck.id) ?? null} live={live.length} />

        <div className={styles.drop} data-over={over || undefined}>
          <p>
            {over ? 'رها کن تا اضافه شود' : 'فایل‌ها را اینجا بینداز'}
            <small>نام، هنرمند، مدت و جلد از خود فایل خوانده می‌شود. mp3، m4a، ogg یا wav تا ۱۴ مگابایت.</small>
          </p>
          <button type="button" className={kit.btnCream} onClick={() => fileInput.current?.click()}>
            <PlusIcon /> افزودن آهنگ
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          multiple
          accept="audio/*,.mp3,.m4a,.ogg,.oga,.opus,.wav,.aac,.flac"
          hidden
          onChange={(e) => {
            if (e.target.files?.length) take(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      <section className={styles.stage} aria-labelledby="music-list-title">
        <div className={styles.head}>
          <h2 id="music-list-title">{view === 'all' ? 'صفحه‌های گرامافون' : VIEWS.find((v) => v.v === view)!.label}</h2>
          <small>{canMove && records.length > 1 ? 'با دستگیره بکش تا ترتیب عوض شود' : key ? `${faNum(shown.length)} پیدا شد` : `${faNum(shown.length)} صفحه`}</small>
        </div>
        {shown.length || incoming.length ? (
          rows
        ) : (
          <div className={styles.empty}>
            {key ? (
              <p>«{q.trim()}» در جعبه نیست.</p>
            ) : records.length ? (
              <p>صفحه‌ای در این فهرست نیست.</p>
            ) : (
              <>
                <p>هنوز صفحه‌ای روی گرامافون نیست.</p>
                <small>فایل آهنگ را بینداز یا «افزودن آهنگ» را بزن؛ نام و جلدش از خود فایل خوانده می‌شود.</small>
              </>
            )}
          </div>
        )}
      </section>

      {open && (
        <TrackPage
          key={open.id}
          rec={open}
          index={records.indexOf(open)}
          total={records.length}
          deck={deck}
          onClose={closeRecord}
          onMove={(dir) => move(open.id, records.indexOf(open) + dir)}
          onSaved={(r) => {
            setRecords((all) => all.map((x) => (x.id === r.id ? r : x)))
            toast.say(`«${r.title}» ذخیره شد.`)
          }}
          onRemoved={(r) => {
            if (deck.id === r.id) deck.stop()
            setRecords((all) => all.filter((x) => x.id !== r.id))
            closeRecord()
            toast.say(`«${r.title}» از گرامافون برداشته شد.`)
          }}
          onError={toast.fail}
          onSay={(t) => toast.say(t)}
        />
      )}

      {!open && (
        <button type="button" className={styles.fab} onClick={() => fileInput.current?.click()} aria-label="افزودن آهنگ">
          <PlusIcon /> <span className={styles.fabWord}>افزودن</span> آهنگ
        </button>
      )}
      {toast.view}
    </div>
  )
}

/* ─────────── the little player in the side */

function Deck({ deck, rec, live }: { deck: ReturnType<typeof useDeck>; rec: CrateRecord | null; live: number }) {
  if (!rec)
    return (
      <div className={styles.deck} data-idle>
        <span className={styles.deckArt} aria-hidden="true">
          <span className={styles.blank} />
        </span>
        <span className={styles.deckText}>
          <b>{faNum(Math.min(live, ON_GRAMOPHONE))} صفحه روی گرامافون سایت</b>
          <small>{live > ON_GRAMOPHONE ? `${faNum(live - ON_GRAMOPHONE)} صفحه روشن بعد از ۱۲ صفحه اول دیده نمی‌شود.` : 'جلد هر صفحه را بزن تا همین‌جا بشنوی.'}</small>
        </span>
      </div>
    )
  const total = deck.length || rec.duration || 0
  return (
    <div className={styles.deck} role="region" aria-label="پخش در پیشخوان">
      <span className={styles.deckArt} aria-hidden="true">
        <Cover rec={rec} />
      </span>
      <span className={styles.deckText}>
        <b>{rec.title}</b>
        <small>{rec.artist || 'هنرمند نوشته نشده'}</small>
      </span>
      <button type="button" className={styles.deckKey} onClick={() => deck.toggle(rec)} aria-label={deck.playing ? 'توقف' : 'پخش'}>
        {deck.playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <input
        className={styles.seek}
        type="range"
        min={0}
        max={Math.max(1, Math.round(total))}
        step={1}
        value={Math.round(deck.at)}
        onChange={(e) => deck.seek(Number(e.target.value))}
        aria-label="جای پخش"
        aria-valuetext={`${formatDuration(deck.at * 1000)} از ${formatDuration(total * 1000)}`}
        style={{ '--at': `${total ? (deck.at / total) * 100 : 0}%` } as React.CSSProperties}
      />
      <span className={styles.time}>
        {formatDuration(deck.at * 1000)} <span>از {formatDuration(total * 1000)}</span>
      </span>
    </div>
  )
}

/* ─────────── one record: its page */

function TrackPage({
  rec,
  index,
  total,
  deck,
  onClose,
  onMove,
  onSaved,
  onRemoved,
  onError,
  onSay,
}: {
  rec: CrateRecord
  index: number
  total: number
  deck: ReturnType<typeof useDeck>
  onClose: () => void
  onMove: (dir: -1 | 1) => void
  onSaved: (r: CrateRecord) => void
  onRemoved: (r: CrateRecord) => void
  onError: (t: string) => void
  onSay: (t: string) => void
}) {
  const [d, setD] = useState(rec)
  const [sure, setSure] = useState(false)
  const [warn, setWarn] = useState(false)
  const [reading, setReading] = useState(false)
  const [busy, start] = useTransition()
  const set = <K extends keyof CrateRecord>(k: K, v: CrateRecord[K]) => (setD((x) => ({ ...x, [k]: v })), setWarn(false))
  const dirty = d.title !== rec.title || d.artist !== rec.artist || d.note !== rec.note || d.tone !== rec.tone || d.published !== rec.published || (d.sleeve?.id ?? null) !== (rec.sleeve?.id ?? null)
  const playing = deck.id === rec.id && deck.playing
  // the place in the crate moves at once; it is not part of the form
  useEffect(() => setD((x) => ({ ...x, order: rec.order })), [rec.order])

  const close = () => (dirty && !warn ? setWarn(true) : onClose())
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  async function fromFile() {
    setReading(true)
    try {
      const res = await fetch(rec.url)
      if (!res.ok) throw new Error()
      const tags = readTags(await res.arrayBuffer())
      const found: string[] = []
      const next = { ...d }
      if (tags.title) (next.title = tags.title.slice(0, 80)), found.push('نام')
      if (tags.artist) (next.artist = tags.artist.slice(0, 80)), found.push('هنرمند')
      if (tags.cover) {
        const img = await sendCover(tags, next.title)
        if (img) (next.sleeve = img), found.push('جلد')
      }
      if (!found.length) return onSay('این فایل نام، هنرمند یا جلدی در خودش ندارد.')
      setD(next)
      onSay(`${found.join('، ')} از خود فایل خوانده شد. برای ماندن، ذخیره کن.`)
    } catch {
      onError('فایل آهنگ خوانده نشد. دوباره امتحان کن.')
    } finally {
      setReading(false)
    }
  }

  function save() {
    start(async () => {
      const r = await saveRecordAction(d.id, { title: d.title, artist: d.artist, note: d.note, sleeve: d.sleeve?.id ?? null, tone: d.tone, published: d.published })
      if (!r.ok) return onError(r.error)
      onSaved({ ...d, title: d.title.trim(), artist: d.artist.trim(), note: d.note.trim() })
    })
  }

  return (
    <div className={styles.editCol}>
      <article className={styles.panel} aria-label={`صفحه «${rec.title}»`}>
        <div className={styles.panelTop}>
          <button type="button" className={styles.back} onClick={close}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
            همه صفحه‌ها
          </button>
          <span className={styles.panelName}>
            <b>{d.title || 'بی‌نام'}</b>
            <small>
              جای {faNum(index + 1)} از {faNum(total)}
              {rec.duration ? ` • ${len(rec.duration)}` : ''}
            </small>
          </span>
          <button type="button" className={styles.deckKey} onClick={() => deck.toggle(rec)} aria-pressed={playing} aria-label={playing ? 'توقف' : `پخش «${rec.title}»`}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>

        <div className={`${styles.body} ${NIGHT}`}>
          <section className={styles.sec} aria-label="جلد">
            <h3 className={styles.secName}>جلد</h3>
            <PicturePicker image={d.sleeve} onChange={(img) => set('sleeve', img)} alt={`جلد ${d.title}`} shape="square" hint="مربعی بهتر است؛ روی گرامافون سایت روی صفحه می‌نشیند." />
          </section>

          <section className={styles.sec} aria-label="نام و هنرمند">
            <h3 className={styles.secName}>نام و هنرمند</h3>
            <div className={styles.pair}>
              <label className={kit.field}>
                <span className={kit.label}>نام آهنگ</span>
                <input className={kit.input} value={d.title} maxLength={80} onChange={(e) => set('title', e.target.value)} />
              </label>
              <label className={kit.field}>
                <span className={kit.label}>هنرمند</span>
                <input className={kit.input} value={d.artist} maxLength={80} onChange={(e) => set('artist', e.target.value)} placeholder="اختیاری" />
              </label>
            </div>
            <label className={kit.field}>
              <span className={kit.label}>یک جمله درباره این آهنگ</span>
              <textarea className={kit.textarea} value={d.note} maxLength={200} rows={2} onChange={(e) => set('note', e.target.value)} placeholder="زیر نام آهنگ روی گرامافون می‌آید. اختیاری." />
              <span className={kit.counter}>
                {faNum(d.note.length)} / {faNum(200)}
              </span>
            </label>
            <button type="button" className={styles.fromFile} onClick={fromFile} disabled={reading}>
              {reading ? 'در حال خواندن فایل…' : 'خواندن دوباره نام، هنرمند و جلد از خود فایل'}
            </button>
          </section>

          <section className={styles.sec} aria-label="روی گرامافون">
            <h3 className={styles.secName}>روی گرامافون</h3>
            <button type="button" role="switch" aria-checked={d.published} className={kit.switch} onClick={() => set('published', !d.published)}>
              <span>
                روی گرامافون سایت
                <small>{d.published ? 'مهمان‌ها این صفحه را می‌بینند و می‌شنوند.' :'در جعبه می‌ماند ولی مهمان‌ها نمی‌بینند.'}</small>
              </span>
              <span className={kit.lever} aria-hidden="true" />
            </button>
            <div className={styles.place}>
              <span>
                جای {faNum(index + 1)} از {faNum(total)}
                <small>{index < ON_GRAMOPHONE ? 'جزو ۱۲ صفحه اول' : 'بعد از ۱۲ صفحه اول'}</small>
              </span>
              <span className={styles.placeKeys}>
                <button type="button" onClick={() => onMove(-1)} disabled={index <= 0}>
                  جلوتر
                </button>
                <button type="button" onClick={() => onMove(1)} disabled={index >= total - 1}>
                  عقب‌تر
                </button>
              </span>
            </div>
            <div className={kit.field}>
              <span className={kit.label}>رنگ برچسب وسط صفحه</span>
              <div className={styles.tones} role="radiogroup" aria-label="رنگ برچسب">
                {TONES.map((t) => (
                  <button key={t.v} type="button" role="radio" aria-checked={d.tone === t.v} className={styles.tone} style={{ '--tone': t.hex } as React.CSSProperties} onClick={() => set('tone', t.v)}>
                    <span aria-hidden="true" />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className={styles.danger}>
            {sure ? (
              <>
                <span>«{rec.title}» و فایلش برای همیشه پاک شود؟</span>
                <button
                  type="button"
                  className={styles.quiet}
                  disabled={busy}
                  onClick={() =>
                    start(async () => {
                      const r = await removeRecordAction(rec.id)
                      if (!r.ok) return onError(r.error)
                      onRemoved(rec)
                    })
                  }
                >
                  بله، پاک شود
                </button>
                <button type="button" className={styles.keep} onClick={() => setSure(false)}>
                  نه
                </button>
              </>
            ) : (
              <button type="button" className={styles.quiet} onClick={() => setSure(true)}>
                پاک کردن این صفحه
              </button>
            )}
          </div>
        </div>

        <div className={styles.saveBar}>
          <span className={styles.saveState} data-warn={warn || undefined} aria-live="polite">
            {warn ? 'تغییرها ذخیره نشده‌اند. ذخیره کن، یا یک بار دیگر «همه صفحه‌ها» را بزن تا کنار گذاشته شوند.' : dirty ? 'تغییرها هنوز ذخیره نشده‌اند.' : 'همه‌چیز ذخیره شده است.'}
          </span>
          <button type="button" className={kit.btnCream} disabled={busy || !dirty || !d.title.trim()} onClick={save}>
            {busy ? 'در حال ذخیره…' : 'ذخیره'}
          </button>
        </div>
      </article>
    </div>
  )
}

/* ─────────── helpers */

function moveTo(list: CrateRecord[], id: number, to: number): CrateRecord[] {
  const from = list.findIndex((r) => r.id === id)
  const at = Math.max(0, Math.min(list.length - 1, to))
  if (from < 0 || from === at) return list
  const next = list.filter((r) => r.id !== id)
  next.splice(at, 0, list[from]!)
  return next
}

/** A cover the file carried, sent up as the record's sleeve. */
async function sendCover(tags: FileTags, title: string): Promise<DeskImage | null> {
  if (!tags.cover) return null
  try {
    const ext = tags.cover.type === 'image/png' ? 'png' : tags.cover.type === 'image/webp' ? 'webp' : 'jpg'
    const file = await shrink(new File([tags.cover.bytes as BlobPart], `cover.${ext}`, { type: tags.cover.type }), 1200)
    const form = new FormData()
    form.set('file', file)
    form.set('alt', `جلد ${title}`.slice(0, 140))
    const r = await uploadPictureAction(form)
    return r.ok ? r.image : null
  } catch {
    return null
  }
}

/** A file's length in seconds, as the browser's own player reads it. */
function measure(src: string, revoke = false): Promise<number | null> {
  return new Promise((done) => {
    const a = new Audio()
    a.preload = 'metadata'
    const end = (s: number | null) => {
      clearTimeout(t)
      a.removeAttribute('src')
      a.load()
      if (revoke) URL.revokeObjectURL(src)
      done(s && Number.isFinite(s) && s > 0 ? Math.round(s) : null)
    }
    const t = setTimeout(() => end(null), 10_000)
    a.addEventListener('loadedmetadata', () => end(a.duration), { once: true })
    a.addEventListener('error', () => end(null), { once: true })
    a.src = src
  })
}

function useDeck() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [id, setId] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [at, setAt] = useState(0)
  const [length, setLength] = useState(0)
  useEffect(() => () => ref.current?.pause(), [])
  const el = () => {
    if (!ref.current) {
      const a = new Audio()
      a.addEventListener('play', () => setPlaying(true))
      a.addEventListener('pause', () => setPlaying(false))
      a.addEventListener('ended', () => (setPlaying(false), setAt(0)))
      a.addEventListener('timeupdate', () => setAt(a.currentTime))
      a.addEventListener('loadedmetadata', () => setLength(Number.isFinite(a.duration) ? a.duration : 0))
      ref.current = a
    }
    return ref.current
  }
  return {
    id,
    playing,
    at,
    length,
    toggle(r: CrateRecord) {
      const a = el()
      if (id === r.id) return a.paused ? void a.play() : a.pause()
      a.src = r.url
      setId(r.id)
      setAt(0)
      setLength(r.duration ?? 0)
      void a.play().catch(() => setPlaying(false))
    },
    seek(s: number) {
      const a = ref.current
      if (!a) return
      a.currentTime = s
      setAt(s)
    },
    stop() {
      ref.current?.pause()
      setId(null)
    },
  }
}

function Cover({ rec }: { rec: CrateRecord }) {
  if (rec.sleeve) return <img src={rec.sleeve.thumb || rec.sleeve.src} alt="" loading="lazy" />
  return <span className={styles.blank} style={{ '--tone': toneOf(rec.tone).hex } as React.CSSProperties} />
}

const svg = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const
const PlayIcon = () => (
  <svg {...svg} fill="currentColor" stroke="none">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
  </svg>
)
const PauseIcon = () => (
  <svg {...svg} fill="currentColor" stroke="none">
    <rect x="6" y="5" width="4" height="14" rx="1.2" />
    <rect x="14" y="5" width="4" height="14" rx="1.2" />
  </svg>
)
const PlusIcon = () => (
  <svg {...svg} strokeWidth={2.6}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
const XIcon = () => (
  <svg {...svg}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
const SearchIcon = () => (
  <svg {...svg}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
)
const Dots = () => (
  <svg viewBox="0 0 12 20" width="12" height="20" fill="currentColor" aria-hidden="true">
    {[3, 10, 17].map((y) => [3, 9].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" />))}
  </svg>
)
