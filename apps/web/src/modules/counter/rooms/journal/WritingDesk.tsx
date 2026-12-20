'use client'

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/ui/Button'
import { Field, FieldLabel, Input, Select, Textarea } from '@/ui/Field'
import { faNum } from '@/lib/persian'
import { useToast } from '@/ui/Toast'
import { CloseKey } from '@/ui/CloseKey'
import { Empty } from '@/ui/Empty'
import type { DeskImage } from '../menu/data'
import { PicturePicker } from '../Picture'
import kit from '../rooms.module.css'
import { deleteStoryAction, openStoryAction, saveStoryAction } from './actions'
import { newKey, type Block, type Run } from './blocks'
import type { Desk, Sheet } from './data'
import styles from './desk.module.css'

const LAYOUTS = [
  { v: 'essay', label: 'جستار / داستان' },
  { v: 'interview', label: 'گفت‌وگو' },
  { v: 'photo', label: 'روایت تصویری' },
  { v: 'news', label: 'خبر کوتاه' },
]
const TEXT_KINDS: { v: 'p' | 'h2' | 'h3' | 'quote'; label: string }[] = [
  { v: 'p', label: 'متن' },
  { v: 'h2', label: 'تیتر' },
  { v: 'h3', label: 'زیرتیتر' },
  { v: 'quote', label: 'نقل‌قول' },
]
const INSERTS: { kind: Block['kind']; label: string; glyph: string }[] = [
  { kind: 'p', label: 'متن', glyph: '¶' },
  { kind: 'h2', label: 'تیتر', glyph: 'H' },
  { kind: 'figure', label: 'عکس', glyph: '▣' },
  { kind: 'pullQuote', label: 'نقل‌قول برجسته', glyph: '❝' },
  { kind: 'ul', label: 'فهرست', glyph: '•' },
  { kind: 'qa', label: 'پرسش و پاسخ', glyph: '؟' },
  { kind: 'embed', label: 'ویدیو', glyph: '▶' },
]
const dayOf = (iso: string) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(new Date(iso))

const blank = (kind: Block['kind']): Block => {
  const key = newKey()
  switch (kind) {
    case 'ul':
    case 'ol':
      return { key, kind, items: [[]] }
    case 'pullQuote':
      return { key, kind, quote: '', attribution: '' }
    case 'figure':
      return { key, kind, image: null, caption: '', size: 'wide' }
    case 'qa':
      return { key, kind, pairs: [{ question: '', answer: '' }] }
    case 'embed':
      return { key, kind, url: '', caption: '' }
    case 'raw':
      return { key, kind, label: '', node: null }
    default:
      return { key, kind, runs: [] }
  }
}

/* ------------------------------------------------------------------ runs ⇄ the page */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
function runsToHtml(runs: Run[]): string {
  return runs
    .map((r) => {
      if (r.br) return '<br>'
      let h = esc(r.text)
      if (r.b) h = `<b>${h}</b>`
      if (r.i) h = `<i>${h}</i>`
      if (r.href) h = `<a href="${esc(r.href)}">${h}</a>`
      return h
    })
    .join('')
}
function domToRuns(root: Node): Run[] {
  const out: Run[] = []
  const walk = (n: Node, st: { b?: boolean; i?: boolean; href?: string }) => {
    if (n.nodeType === Node.TEXT_NODE) {
      const text = (n.textContent ?? '').replace(/ /g, ' ')
      if (text) out.push({ text, ...st })
      return
    }
    if (!(n instanceof HTMLElement)) return
    const tag = n.tagName
    if (tag === 'BR') return void out.push({ text: '', br: true })
    const next = { ...st }
    if (tag === 'B' || tag === 'STRONG' || n.style.fontWeight === 'bold' || Number(n.style.fontWeight) >= 600) next.b = true
    if (tag === 'I' || tag === 'EM' || n.style.fontStyle === 'italic') next.i = true
    if (tag === 'A') next.href = n.getAttribute('href') ?? undefined
    const blockish = tag === 'DIV' || tag === 'P'
    if (blockish && out.length && !out[out.length - 1]!.br) out.push({ text: '', br: true })
    n.childNodes.forEach((c) => walk(c, next))
  }
  root.childNodes.forEach((c) => walk(c, {}))
  while (out.length && out[out.length - 1]!.br) out.pop()
  return out
}
const placeCaret = (el: HTMLElement, atEnd: boolean) => {
  el.focus()
  const r = document.createRange()
  r.selectNodeContents(el)
  r.collapse(!atEnd)
  const s = getSelection()
  s?.removeAllRanges()
  s?.addRange(r)
}

/**
 * «میز تحریر»: stories are sheets of paper on the café's writing desk: drafts in one pile,
 * published ones in another. Open a sheet and you write on the page itself: a cover, the
 * title, the standfirst, then paragraphs, headings, quotes, pictures, Q&A and video, in the
 * same shape readers will see. Keep a draft, publish, or take a story down.
 */
export function WritingDesk({ desk }: { desk: Desk }) {
  const router = useRouter()
  const [sheets, setSheets] = useState(desk.sheets)
  const [open, setOpen] = useState<Sheet | 'new' | null>(null)
  const toast = useToast()
  useEffect(() => setSheets(desk.sheets), [desk])

  const onDesk = sheets.filter((s) => s.status === 'draft' || s.hasDraft)
  const published = sheets.filter((s) => s.status === 'published')

  if (open)
    return (
      <>
        <Editor
          sheet={open === 'new' ? null : open}
          desk={desk}
          onClose={(changed) => {
            setOpen(null)
            if (changed) router.refresh()
          }}
          toast={toast}
        />
        {toast.view}
      </>
    )

  const card = (s: Sheet, n: number) => (
    <li key={s.id} style={{ '--tilt': `${[-1.2, 0.8, -0.5, 1.4][n % 4]}deg` } as React.CSSProperties}>
      <button type="button" className={styles.sheetCard} onClick={() => setOpen(s)}>
        {s.cover && <img src={s.cover.thumb} alt="" className={styles.sheetCover} />}
        <span className={styles.sheetTitle}>{s.title}</span>
        {s.excerpt && <span className={styles.sheetExcerpt}>{s.excerpt}</span>}
        <span className={styles.sheetMeta}>
          {s.status === 'published' && s.publishedAt ? `منتشر شده در ${dayOf(s.publishedAt)}` : `آخرین دست‌خط ${dayOf(s.updatedAt)}`}
          {s.readingTime ? ` • ${faNum(s.readingTime)} دقیقه خواندن` : ''}
        </span>
        {s.status === 'published' && <span className={styles.pubStamp}>{s.hasDraft ? 'تغییر منتظر' : 'منتشر شده'}</span>}
      </button>
    </li>
  )

  return (
    <>
      <section className={styles.deskTop}>
        <div className={styles.pileHead}>
          <h2 className={styles.pileTitle}>روی میز</h2>
          <small>پیش‌نویس‌ها و تغییرهای منتشرنشده</small>
        </div>
        <ul className={styles.pile}>
          <li>
            <button type="button" className={`${styles.sheetCard} ${styles.newSheet}`} onClick={() => setOpen('new')}>
              <span aria-hidden="true">+</span>
              برگ تازه
            </button>
          </li>
          {onDesk.map(card)}
        </ul>
        <span className={styles.ring} aria-hidden="true" />
        <span className={styles.pencil} aria-hidden="true" />
      </section>

      <div className={styles.pileHead}>
        <h2 className={styles.pileTitle} style={{ color: 'var(--cream)' }}>
          منتشر شده
        </h2>
        <small>{faNum(published.length)} نوشته روی سایت</small>
      </div>
      {published.length ? <ul className={`${styles.pile} ${styles.archive}`}>{published.map(card)}</ul> : <Empty surface="staff">هنوز نوشته‌ای منتشر نشده.</Empty>}
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ the page you write on */

function Editor({ sheet, desk, onClose, toast }: { sheet: Sheet | null; desk: Desk; onClose: (changed: boolean) => void; toast: ReturnType<typeof useToast> }) {
  const [id, setId] = useState<number | null>(sheet?.id ?? null)
  const [status, setStatus] = useState<Sheet['status']>(sheet?.status ?? 'draft')
  const [title, setTitle] = useState(sheet?.title === 'بی‌عنوان' ? '' : (sheet?.title ?? ''))
  const [excerpt, setExcerpt] = useState(sheet?.excerpt ?? '')
  const [cover, setCover] = useState<DeskImage | null>(sheet?.cover ?? null)
  const [category, setCategory] = useState<number | null>(sheet?.category ?? desk.categories[0]?.id ?? null)
  const [authors, setAuthors] = useState<number[]>(sheet?.authors ?? (desk.authors[0] ? [desk.authors[0].id] : []))
  const [layout, setLayout] = useState(sheet?.layout ?? 'essay')
  const [blocks, setBlocks] = useState<Block[] | null>(sheet ? null : [blank('p')])
  const [focus, setFocus] = useState<string | null>(null)
  const [dirty, setDirty] = useState(false)
  const [changed, setChanged] = useState(false)
  const [details, setDetails] = useState(false)
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  const nodes = useRef(new Map<string, HTMLElement>())

  const fail = toast.fail
  useEffect(() => {
    if (!sheet) return
    openStoryAction(sheet.id).then((r) => (r.ok ? setBlocks(r.blocks.length ? r.blocks : [blank('p')]) : fail(r.error)))
  }, [sheet, fail])

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  /** Read the words from the page back into the blocks (the page itself holds them while typing). */
  const sync = useCallback((): Block[] => {
    const list = blocks ?? []
    return list.map((b) => {
      const el = nodes.current.get(b.key)
      if (!el) return b
      if (b.kind === 'p' || b.kind === 'h2' || b.kind === 'h3' || b.kind === 'quote') return { ...b, runs: domToRuns(el) }
      if (b.kind === 'ul' || b.kind === 'ol') return { ...b, items: [...el.querySelectorAll('li')].map((li) => domToRuns(li)) }
      return b
    })
  }, [blocks])

  const mutate = (fn: (list: Block[]) => Block[]) => {
    setBlocks(fn(sync()))
    setDirty(true)
  }
  const touch = () => setDirty(true)

  function save(mode: 'draft' | 'publish' | 'unpublish') {
    const list = sync()
    setBlocks(list)
    start(async () => {
      const r = await saveStoryAction(id, { title, excerpt, cover: cover?.id ?? null, category, authors, layout, blocks: list }, mode)
      if (!r.ok) return toast.fail(r.error)
      setId(r.id)
      setDirty(false)
      setChanged(true)
      if (mode === 'publish') setStatus('published')
      if (mode === 'unpublish') setStatus('draft')
      toast.say(mode === 'publish' ? 'منتشر شد؛ روی سایت است.' : mode === 'unpublish' ? 'از سایت برداشته شد و روی میز ماند.' : status === 'published' ? 'نگه داشته شد. خواننده‌ها تا «انتشار تغییرها» نسخه‌ی قبلی را می‌بینند.' : 'روی میز نگه داشته شد.')
    })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        save('draft')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const focused = blocks?.find((b) => b.key === focus) ?? null
  const idx = focused ? (blocks ?? []).indexOf(focused) : -1
  const isText = (b: Block | null): b is Extract<Block, { runs: Run[] }> => Boolean(b && 'runs' in b)

  function insertAfter(after: number, kind: Block['kind']) {
    const b = blank(kind)
    mutate((list) => [...list.slice(0, after + 1), b, ...list.slice(after + 1)])
    setFocus(b.key)
    requestAnimationFrame(() => {
      const el = nodes.current.get(b.key)
      if (el?.isContentEditable) placeCaret(el.querySelector('li') ?? el, true)
    })
  }

  return (
    <div className={styles.writing}>
      <header className={styles.bar}>
        <button
          type="button"
          className={styles.back}
          onClick={() => {
            if (dirty && !confirm('تغییرهای نگه‌داشته‌نشده پاک می‌شوند. برگردیم؟')) return
            onClose(changed)
          }}
        >
          ← میز
        </button>
        <span className={styles.state} data-s={status}>
          {status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
          {dirty && ' • تغییر نگه‌داشته‌نشده'}
        </span>
        <span className={styles.barGrow} />
        <button type="button" className={styles.detailsBtn} aria-expanded={details} onClick={() => setDetails((d) => !d)}>
          جزئیات
        </button>
        <Button surface="staff" variant="ghost" style={{ color: 'var(--cream)' }} disabled={busy} onClick={() => save('draft')}>
          نگه دار
        </Button>
        <Button surface="staff" variant="cream" disabled={busy || !title.trim()} onClick={() => save('publish')}>
          {status === 'published' ? 'انتشار تغییرها' : 'انتشار'}
        </Button>
      </header>

      {/* the formatting strip: acts on the line you are writing */}
      <div className={styles.tools} role="toolbar" aria-label="ابزار نوشتن" onMouseDown={(e) => e.preventDefault()}>
        {isText(focused) ? (
          <>
            {TEXT_KINDS.map((k) => (
              <button key={k.v} type="button" className={styles.tool} aria-pressed={focused.kind === k.v} onClick={() => mutate((list) => list.map((b) => (b.key === focused.key && isText(b) ? { ...b, kind: k.v } : b)))}>
                {k.label}
              </button>
            ))}
            <span className={styles.sep} />
            <button type="button" className={styles.tool} onClick={() => (document.execCommand('bold'), touch())} aria-label="پررنگ">
              <b>ب</b>
            </button>
            <button type="button" className={styles.tool} onClick={() => (document.execCommand('italic'), touch())} aria-label="کج">
              <i>ک</i>
            </button>
            <button
              type="button"
              className={styles.tool}
              onClick={() => {
                const url = prompt('نشانی پیوند (با https:// شروع شود):', 'https://')
                if (url && /^(https?:\/\/|mailto:|\/)/.test(url)) document.execCommand('createLink', false, url)
                else if (url === '') document.execCommand('unlink')
                touch()
              }}
            >
              پیوند
            </button>
          </>
        ) : (
          <span className={styles.toolHint}>{focused ? 'این بخش را با دکمه‌های خودش ویرایش کن.' : 'روی یک خط بزن تا ابزارها بیایند.'}</span>
        )}
        {focused && (
          <>
            <span className={styles.sep} />
            <button type="button" className={styles.tool} disabled={idx <= 0} onClick={() => mutate((l) => (([l[idx - 1], l[idx]] = [l[idx]!, l[idx - 1]!]), [...l]))} aria-label="بالاتر">
              ↑
            </button>
            <button type="button" className={styles.tool} disabled={idx >= (blocks?.length ?? 0) - 1} onClick={() => mutate((l) => (([l[idx + 1], l[idx]] = [l[idx]!, l[idx + 1]!]), [...l]))} aria-label="پایین‌تر">
              ↓
            </button>
            <CloseKey variant="bare" small label="حذف این بخش" className={styles.tool} onClick={() => (mutate((l) => l.filter((b) => b.key !== focused.key)), setFocus(null))} />
          </>
        )}
      </div>

      <div className={styles.workArea}>
        <article className={styles.paper}>
          <div className={styles.coverRow}>
            <PicturePicker image={cover} onChange={(img) => (setCover(img), touch())} alt={title || 'تصویر اصلی'} shape="wide" hint="تصویر اصلی نوشته؛ بالای مقاله و در فهرست مجله." />
          </div>
          <Textarea bare
            className={styles.title}
            value={title}
            rows={1}
            maxLength={160}
            placeholder="عنوان"
            aria-label="عنوان"
            onChange={(e) => (setTitle(e.target.value), touch())}
            onInput={(e) => ((e.currentTarget.style.height = 'auto'), (e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`))}
          />
          <Textarea bare className={styles.standfirst} value={excerpt} rows={2} maxLength={280} placeholder="چکیده: یکی دو جمله که خواننده را به خواندن دعوت کند" aria-label="چکیده" onChange={(e) => (setExcerpt(e.target.value), touch())} />

          {blocks === null ? (
            <p className={styles.loading}>کاغذ را از کشو درمی‌آوریم…</p>
          ) : (
            <div className={styles.body}>
              {blocks.map((b, n) => (
                <div key={b.key} className={styles.blockWrap} data-focus={focus === b.key || undefined} onFocusCapture={() => setFocus(b.key)}>
                  <BlockView
                    b={b}
                    register={(el) => (el ? nodes.current.set(b.key, el) : nodes.current.delete(b.key))}
                    onChange={(next) => (setBlocks((l) => (l ?? []).map((x) => (x.key === b.key ? next : x))), touch())}
                    onEdit={touch}
                    onSplit={(tail) => {
                      const nb: Block = { key: newKey(), kind: 'p', runs: tail }
                      mutate((l) => [...l.slice(0, n + 1), nb, ...l.slice(n + 1)])
                      setFocus(nb.key)
                      requestAnimationFrame(() => {
                        const el = nodes.current.get(nb.key)
                        if (el) placeCaret(el, false)
                      })
                    }}
                    onRemoveEmpty={() => {
                      if (blocks.length <= 1) return
                      const prev = blocks[n - 1]
                      mutate((l) => l.filter((x) => x.key !== b.key))
                      if (prev) {
                        setFocus(prev.key)
                        requestAnimationFrame(() => {
                          const el = nodes.current.get(prev.key)
                          if (el?.isContentEditable) placeCaret(el, true)
                        })
                      }
                    }}
                  />
                  <span className={styles.addBetween}>
                    <InsertMenu onPick={(kind) => insertAfter(n, kind)} small />
                  </span>
                </div>
              ))}
              <div className={styles.addEnd}>
                <InsertMenu onPick={(kind) => insertAfter(blocks.length - 1, kind)} />
              </div>
            </div>
          )}
        </article>

        <aside className={styles.details} data-open={details || undefined}>
          <Field surface="staff" as="label">
            <FieldLabel surface="staff">بخش مجله</FieldLabel>
            <Select surface="staff" value={category ?? ''} onChange={(e) => (setCategory(e.target.value ? Number(e.target.value) : null), touch())}>
              <option value="">بدون بخش</option>
              {desk.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field surface="staff">
            <FieldLabel surface="staff">نویسنده</FieldLabel>
            <div className={styles.chips}>
              {desk.authors.map((a) => {
                const on = authors.includes(a.id)
                return (
                  <button key={a.id} type="button" className={styles.chip} aria-pressed={on} onClick={() => (setAuthors(on ? authors.filter((x) => x !== a.id) : [...authors, a.id]), touch())}>
                    {a.name}
                  </button>
                )
              })}
            </div>
          </Field>
          <Field surface="staff">
            <FieldLabel surface="staff">قالب</FieldLabel>
            <div className={styles.chips}>
              {LAYOUTS.map((l) => (
                <button key={l.v} type="button" className={styles.chip} aria-pressed={layout === l.v} onClick={() => (setLayout(l.v), touch())}>
                  {l.label}
                </button>
              ))}
            </div>
          </Field>
          {id !== null && sheet && (
            <Button external surface="staff" variant="ghost" href={`/journal/${sheet.slug}`} target="_blank" rel="noreferrer">
              دیدن روی سایت
            </Button>
          )}
          {status === 'published' && (
            <Button surface="staff" variant="ghost" disabled={busy} onClick={() => save('unpublish')}>
              برداشتن از سایت
            </Button>
          )}
          {id !== null && (
            <Button
              surface="staff" variant="danger"
              disabled={busy}
              onClick={() =>
                sure
                  ? start(async () => {
                      const r = await deleteStoryAction(id)
                      if (!r.ok) return toast.fail(r.error)
                      toast.say('نوشته دور انداخته شد.')
                      onClose(true)
                    })
                  : setSure(true)
              }
            >
              {sure ? 'بله، برای همیشه دور انداخته شود' : 'دور انداختن'}
            </Button>
          )}
        </aside>
      </div>
    </div>
  )
}

function InsertMenu({ onPick, small }: { onPick: (k: Block['kind']) => void; small?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <span className={styles.insert} data-small={small || undefined}>
      <button type="button" className={styles.insertBtn} aria-expanded={open} onClick={() => setOpen((o) => !o)} aria-label="افزودن بخش">
        +{!small && ' ادامه'}
      </button>
      {open && (
        <span className={styles.insertMenu} role="menu">
          {INSERTS.map((i) => (
            <button key={i.kind} type="button" role="menuitem" onClick={() => (setOpen(false), onPick(i.kind))}>
              <span aria-hidden="true">{i.glyph}</span>
              {i.label}
            </button>
          ))}
        </span>
      )}
    </span>
  )
}

/* ------------------------------------------------------------------ one block on the page */

function Editable({ html, className, register, onKeyDown, onEdit, tag = 'div', placeholder }: { html: string; className: string; register: (el: HTMLElement | null) => void; onKeyDown?: (e: React.KeyboardEvent<HTMLElement>) => void; onEdit: () => void; tag?: 'div' | 'ul' | 'ol'; placeholder?: string }) {
  const ref = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => {
    if (ref.current) ref.current.innerHTML = html
    // set once: after this the page holds the words
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const Tag = tag as 'div'
  return (
    <Tag
      ref={(el: HTMLDivElement | null) => {
        ref.current = el
        register(el)
      }}
      className={className}
      contentEditable
      suppressContentEditableWarning
      data-placeholder={placeholder}
      onInput={onEdit}
      onKeyDown={onKeyDown}
      onPaste={(e) => {
        e.preventDefault()
        document.execCommand('insertText', false, e.clipboardData.getData('text/plain'))
      }}
    />
  )
}

function BlockView({ b, register, onChange, onEdit, onSplit, onRemoveEmpty }: { b: Block; register: (el: HTMLElement | null) => void; onChange: (b: Block) => void; onEdit: () => void; onSplit: (tail: Run[]) => void; onRemoveEmpty: () => void }) {
  switch (b.kind) {
    case 'p':
    case 'h2':
    case 'h3':
    case 'quote':
      return (
        <Editable
          html={runsToHtml(b.runs)}
          className={`${styles.text} ${styles[b.kind]}`}
          register={register}
          onEdit={onEdit}
          placeholder={b.kind === 'p' ? 'بنویس…' : b.kind === 'quote' ? 'نقل‌قول…' : 'تیتر…'}
          onKeyDown={(e) => {
            const el = e.currentTarget
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              const sel = getSelection()
              if (!sel?.rangeCount) return onSplit([])
              const r = sel.getRangeAt(0)
              const tail = document.createRange()
              tail.setStart(r.endContainer, r.endOffset)
              tail.setEnd(el, el.childNodes.length)
              const box = document.createElement('div')
              box.appendChild(tail.extractContents())
              onEdit()
              onSplit(domToRuns(box))
            }
            if (e.key === 'Backspace' && !(el.textContent ?? '').length) {
              e.preventDefault()
              onRemoveEmpty()
            }
          }}
        />
      )
    case 'ul':
    case 'ol':
      return <Editable tag={b.kind} html={b.items.map((it) => `<li>${runsToHtml(it) || '<br>'}</li>`).join('')} className={`${styles.text} ${styles.list}`} register={register} onEdit={onEdit} />
    case 'pullQuote':
      return (
        <div className={styles.pull}>
          <Textarea bare className={styles.pullText} value={b.quote} maxLength={600} rows={2} placeholder="جمله‌ای که باید بزرگ دیده شود" aria-label="نقل‌قول برجسته" onChange={(e) => onChange({ ...b, quote: e.target.value })} />
          <Input bare className={styles.pullBy} value={b.attribution} maxLength={120} placeholder="گوینده (اختیاری)" aria-label="گوینده" onChange={(e) => onChange({ ...b, attribution: e.target.value })} />
        </div>
      )
    case 'figure':
      return (
        <figure className={styles.figure}>
          <PicturePicker image={b.image ? { id: b.image.id, src: b.image.src, thumb: b.image.thumb, width: 800, height: 600, alt: b.caption } : null} onChange={(img) => onChange({ ...b, image: img ? { id: img.id, src: img.src, thumb: img.thumb } : null })} alt={b.caption || 'عکس مقاله'} shape="wide" />
          <Input bare className={styles.caption} value={b.caption} maxLength={300} placeholder="زیرنویس عکس" aria-label="زیرنویس" onChange={(e) => onChange({ ...b, caption: e.target.value })} />
          <span className={styles.sizes} role="radiogroup" aria-label="اندازه">
            {[
              ['inline', 'هم‌عرض متن'],
              ['wide', 'پهن'],
              ['full', 'تمام‌عرض'],
              ['margin', 'کنار متن'],
            ].map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={b.size === v} onClick={() => onChange({ ...b, size: v! })}>
                {l}
              </button>
            ))}
          </span>
        </figure>
      )
    case 'qa':
      return (
        <div className={styles.qa}>
          {b.pairs.map((p, k) => (
            <div key={k} className={styles.qaPair}>
              <Textarea bare value={p.question} rows={1} placeholder="پرسش" aria-label="پرسش" onChange={(e) => onChange({ ...b, pairs: b.pairs.map((x, j) => (j === k ? { ...x, question: e.target.value } : x)) })} />
              <Textarea bare value={p.answer} rows={3} placeholder="پاسخ" aria-label="پاسخ" onChange={(e) => onChange({ ...b, pairs: b.pairs.map((x, j) => (j === k ? { ...x, answer: e.target.value } : x)) })} />
              {b.pairs.length > 1 && (
                <button type="button" className={styles.qaDel} onClick={() => onChange({ ...b, pairs: b.pairs.filter((_, j) => j !== k) })}>
                  برداشتن این پرسش
                </button>
              )}
            </div>
          ))}
          <button type="button" className={styles.qaAdd} onClick={() => onChange({ ...b, pairs: [...b.pairs, { question: '', answer: '' }] })}>
            + پرسش و پاسخ
          </button>
        </div>
      )
    case 'embed': {
      const ok = /^https:\/\/(www\.)?(youtube\.com|youtu\.be|aparat\.com|vimeo\.com|instagram\.com)\//.test(b.url.trim())
      return (
        <div className={styles.embed}>
          <span className={styles.embedIcon} aria-hidden="true">
            ▶
          </span>
          <Input bare dir="ltr" value={b.url} placeholder="https://www.aparat.com/v/…" aria-label="نشانی ویدیو" onChange={(e) => onChange({ ...b, url: e.target.value })} />
          <Input bare value={b.caption} maxLength={300} placeholder="یک جمله زیر ویدیو" aria-label="زیرنویس ویدیو" onChange={(e) => onChange({ ...b, caption: e.target.value })} />
          {b.url && !ok && <small className={styles.embedErr}>فقط آپارات، یوتیوب، ویمئو یا اینستاگرام.</small>}
        </div>
      )
    }
    case 'raw':
      return (
        <div className={styles.raw}>
          <strong>{b.label}</strong>
          <small>این بخش همان‌طور که هست می‌ماند؛ می‌شود جابه‌جا یا حذفش کرد.</small>
        </div>
      )
  }
}

