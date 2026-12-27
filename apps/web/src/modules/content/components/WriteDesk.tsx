'use client'

import { JOURNAL_LIMITS } from '@abi/contracts/constants'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState } from 'react'
import { faNum } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Chip, ChipRow } from '@/ui/Chip'
import { Check, Field, Input, Textarea } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { Notice } from '@/ui/Notice'
import { Segment, Segmented } from '@/ui/Segmented'
import { Toolbar, ToolKey } from '@/ui/Toolbar'
import type { Run } from '../deskBlocks'
import { textToBlocks } from '../guestText'
import type { Shelf } from '../guests'
import { journalCall, warmToken } from '../journalClient'
import article from './article.module.css'
import s from './write.module.css'

type Draft = { id?: number; title: string; section: number | null; text: string }
const EMPTY: Draft = { title: '', section: null, text: '' }
const KEY = 'abi:journal-draft'

const runs = (list: Run[]) => list.map((r, n) => (r.br ? <br key={n} /> : <span key={n}>{r.text}</span>))

/** The page as it will be read, from the plain text and its three marks. */
function Preview({ title, text }: { title: string; text: string }) {
  return (
    <div className={s.preview}>
      <p className={s.previewTitle}>{title || 'بی‌عنوان'}</p>
      <div className={article.prose}>
        {textToBlocks(text).map((b) =>
          b.kind === 'h2' ? (
            <h2 key={b.key}>{runs(b.runs)}</h2>
          ) : b.kind === 'quote' ? (
            <blockquote key={b.key}>{runs(b.runs)}</blockquote>
          ) : b.kind === 'ul' ? (
            <ul key={b.key}>
              {b.items.map((i, n) => (
                <li key={n}>{runs(i)}</li>
              ))}
            </ul>
          ) : 'runs' in b ? (
            <p key={b.key}>{runs(b.runs)}</p>
          ) : null,
        )}
      </div>
    </div>
  )
}

function Desk({ sections }: { sections: { id: number; title: string }[] }) {
  const editing = Number(useSearchParams().get('edit')) || undefined
  const [d, setD] = useState<Draft>(EMPTY)
  const [word, setWord] = useState('')
  const [view, setView] = useState<'write' | 'read'>('write')
  const [agree, setAgree] = useState(false)
  const [bad, setBad] = useState<{ title?: string; text?: string; agree?: boolean; send?: string }>({})
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const ready = useRef(false)
  const area = useRef<HTMLTextAreaElement>(null)
  const key = editing ? `${KEY}:${editing}` : KEY

  // what was left half-written on this phone comes back; a story the café returned opens as it was sent
  useEffect(() => {
    let live = true
    const kept = localStorage.getItem(key)
    if (kept) {
      try {
        setD({ ...EMPTY, ...(JSON.parse(kept) as Draft) })
      } catch {
        localStorage.removeItem(key)
      }
    }
    if (editing)
      void journalCall<Shelf>('shelf', { method: 'GET', reason: 'write' }).then((r) => {
        const it = r.ok ? r.data.stories.find((x) => x.id === editing && x.stage !== 'published') : undefined
        if (!live || !it) return
        setWord(it.word)
        if (!kept) setD({ id: it.id, title: it.title, section: it.section, text: it.text })
      })
    ready.current = true
    return () => {
      live = false
    }
  }, [editing, key])
  const put = (p: Partial<Draft>) => {
    const next = { ...d, ...p }
    setD(next)
    setBad({})
    if (!ready.current) return
    if (next.title || next.text) localStorage.setItem(key, JSON.stringify(next))
    else localStorage.removeItem(key)
  }

  /** Put a mark at the start of the line the cursor is on (or take it off). */
  const markLine = (mark: '## ' | '> ' | '- ') => {
    const el = area.current
    if (!el) return
    const from = d.text.lastIndexOf('\n', el.selectionStart - 1) + 1
    const line = d.text.slice(from).split('\n')[0]!
    const bare = line.replace(/^(##|>|-)\s+/, '')
    const next = line.startsWith(mark) ? bare : mark + bare
    put({ text: d.text.slice(0, from) + next + d.text.slice(from + line.length) })
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(from + next.length, from + next.length)
    })
  }

  const used = d.text.trim().length
  const enough = used >= JOURNAL_LIMITS.storyMin

  const send = async () => {
    if (busy) return
    const wrong = {
      title: d.title.trim().length < JOURNAL_LIMITS.titleMin ? 'یک عنوان برایش بگذار.' : undefined,
      text: enough ? undefined : `کمی بیشتر بنویس: ${faNum(JOURNAL_LIMITS.storyMin - used)} حرف دیگر تا اندازه یک نوشته کوتاه.`,
      agree: agree ? undefined : true,
    }
    if (wrong.title || wrong.text || wrong.agree) {
      setBad(wrong)
      setView('write')
      return
    }
    setBusy(true)
    const r = await journalCall<{ id: number }>('story', { method: 'POST', reason: 'write', signed: true, body: { id: d.id, title: d.title.trim(), section: d.section, text: d.text.trim(), consent: true } })
    setBusy(false)
    if (!r.ok) return setBad(r.words ? { send: r.words } : {})
    localStorage.removeItem(key)
    setSent(true)
    scrollTo({ top: 0 })
  }

  if (sent)
    return (
      <div className={`wrap ${s.desk}`}>
        <div className={`${s.sheet} ${s.done}`} data-ready role="status">
          <h2 className="display">رسید دستمان</h2>
          <p>«{d.title.trim()}» حالا روی میز تحریریه است. می‌خوانیم و خبرش را در قفسه تو می‌گذاریم.</p>
          <div className={s.keys}>
            <Button href="/journal/mine" variant="blue">
              قفسه من
            </Button>
            <Button href="/journal" variant="ghost">
              برگشت به مجله
            </Button>
          </div>
        </div>
      </div>
    )

  return (
    <form
      className={`wrap ${s.desk}`}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        void send()
      }}
    >
      {word && (
        <Notice as="div">
          <strong>یادداشت تحریریه:</strong> {word}
        </Notice>
      )}
      {/* the empty frame from the wall: dashed until there is enough to hang */}
      <div className={s.sheet} data-ready={(enough && d.title.trim().length >= JOURNAL_LIMITS.titleMin) || undefined}>
        <div className={s.top}>
          <Segmented surface="site" label="نمای نوشته" inline>
            <Segment on={view === 'write'} onClick={() => setView('write')}>
              نوشتن
            </Segment>
            <Segment on={view === 'read'} onClick={() => setView('read')}>
              پیش‌نمایش
            </Segment>
          </Segmented>
          {view === 'write' && (
            <Toolbar label="شکل خط" keepFocus className={s.tools}>
              <ToolKey onClick={() => markLine('## ')}>تیتر</ToolKey>
              <ToolKey onClick={() => markLine('> ')}>نقل‌قول</ToolKey>
              <ToolKey onClick={() => markLine('- ')}>فهرست</ToolKey>
            </Toolbar>
          )}
        </div>
        {view === 'read' ? (
          <Preview title={d.title} text={d.text} />
        ) : (
          <>
            <Field label="عنوان" error={bad.title} className={s.field}>
              {(wire) => <Input bare {...wire} className={s.title} value={d.title} maxLength={JOURNAL_LIMITS.titleMax} onChange={(e) => put({ title: e.target.value })} placeholder="اسم نوشته" />}
            </Field>
            <Field label="متن" error={bad.text} className={s.field}>
              {(wire) => (
                <Textarea
                  bare
                  ref={area}
                  {...wire}
                  className={s.text}
                  value={d.text}
                  maxLength={JOURNAL_LIMITS.storyMax}
                  rows={14}
                  onFocus={warmToken}
                  onChange={(e) => put({ text: e.target.value })}
                  placeholder="از همان چیزی شروع کن که اول به یادت آمد. برای بند تازه یک خط خالی بگذار."
                />
              )}
            </Field>
          </>
        )}
        <p className={s.meter} aria-live="off">
          <span className={s.fill} style={{ inlineSize: `${Math.min(100, (used / JOURNAL_LIMITS.storyMin) * 100)}%` }} aria-hidden="true" />
          <span>{enough ? `${faNum(used)} حرف؛ اندازه‌اش خوب است.` : used ? `${faNum(JOURNAL_LIMITS.storyMin - used)} حرف دیگر تا یک نوشته کوتاه` : 'روی همین گوشی می‌ماند تا بفرستی‌اش.'}</span>
        </p>
      </div>

      <ChipRow label="بخش مجله">
        {sections.map((c) => (
          <Chip key={c.id} on={d.section === c.id} onClick={() => put({ section: d.section === c.id ? null : c.id })}>
            {c.title}
          </Chip>
        ))}
      </ChipRow>
      <div>
        <Check checked={agree} onChange={(e) => (setAgree(e.target.checked), setBad({}))} aria-invalid={bad.agree} hint="تحریریه شاید غلط‌ها را درست کند و برایش عکس یا تصویر بگذارد. تا پیش از انتشار هر وقت بخواهی پسش می‌گیری.">
          خودم نوشته‌امش و آبی می‌تواند با اسم من منتشرش کند.
        </Check>
        {bad.agree && (
          <p className={s.wrong} role="alert">
            این را که بزنی، می‌فرستیمش.
          </p>
        )}
      </div>
      {bad.send && <Notice tone="error">{bad.send}</Notice>}
      <div className={s.keys}>
        <Button type="submit" variant="blue" size="big" aria-disabled={busy}>
          <Icon name="send" size={20} />
          {busy ? 'می‌فرستیم…' : 'بفرست برای تحریریه'}
        </Button>
      </div>
    </form>
  )
}

export function WriteDesk(props: { sections: { id: number; title: string }[] }) {
  return (
    <Suspense>
      <Desk {...props} />
    </Suspense>
  )
}
