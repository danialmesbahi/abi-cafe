'use client'

import type { JournalMark } from '@abi/contracts/constants'
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { faNum } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import { Toolbar, ToolKey } from '@/ui/Toolbar'
import { useToast } from '@/ui/Toast'
import type { StoryState } from '../guests'
import { journalCall } from '../journalClient'
import s from './life.module.css'

/**
 * What a story's readers do with it: «به دلم نشست», «نگه دار» and the guestbook. The page itself is
 * the same for everyone (built ahead); what belongs to this phone's guest comes after it, once.
 */
type Life = {
  slug: string
  state: StoryState | null
  notes: number
  set: (s: StoryState) => void
  mark: (kind: JournalMark) => void
  say: (text: string) => void
  fail: (text: string) => void
}
const Ctx = createContext<Life | null>(null)
export const useLife = () => {
  const l = use(Ctx)
  if (!l) throw new Error('StoryLife is missing')
  return l
}

export function StoryLife({ slug, likes, notes, children }: { slug: string; likes: number; notes: number; children: ReactNode }) {
  const [state, set] = useState<StoryState | null>(null)
  const { say, fail, view } = useToast()

  useEffect(() => {
    let live = true
    fetch(`/api/public/journal/me?slug=${encodeURIComponent(slug)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((v: StoryState | null) => live && v && set(v))
      .catch(() => undefined)
    return () => {
      live = false
    }
  }, [slug])

  const mark = useCallback(
    async (kind: JournalMark) => {
      const before = state
      const key = kind === 'like' ? 'liked' : 'saved'
      const on = !before?.[key]
      // the mark shows the moment it is pressed; the server's answer settles it
      const base = before ?? { likes, liked: false, saved: false, mine: [] }
      set({ ...base, [key]: on, likes: base.likes + (kind === 'like' ? (on ? 1 : -1) : 0) })
      const r = await journalCall<StoryState>('mark', { method: 'POST', reason: kind, body: { slug, kind, on } })
      if (r.ok) {
        set(r.data)
        if (kind === 'save') say(on ? 'در قفسه تو ماند.' : 'از قفسه تو برداشته شد.')
      } else {
        set(before)
        if (r.words) fail(r.words)
      }
    },
    [fail, likes, say, slug, state],
  )

  const life = useMemo(() => ({ slug, state: state ?? { likes, liked: false, saved: false, mine: [] }, notes, set, mark: (k: JournalMark) => void mark(k), say, fail }), [slug, state, likes, notes, mark, say, fail])
  return (
    <Ctx value={life}>
      {children}
      {view}
    </Ctx>
  )
}

/** The three keys at the story's end: liked it, keep it, write in its book. */
export function StoryKeys() {
  const { state, mark, notes } = useLife()
  return (
    <div className={s.keys}>
      <Button variant={state?.liked ? 'blue' : 'ghost'} aria-pressed={state?.liked ?? false} onClick={() => mark('like')} className={s.like}>
        <Icon name="heart" size={20} filled={state?.liked} />
        به دلم نشست
        {state?.likes ? <span className={s.count}>{faNum(state.likes)}</span> : null}
      </Button>
      <Button variant={state?.saved ? 'blue' : 'ghost'} aria-pressed={state?.saved ?? false} onClick={() => mark('save')}>
        <Icon name="keep" size={20} filled={state?.saved} />
        {state?.saved ? 'در قفسه توست' : 'نگه‌اش دار'}
      </Button>
      <Button variant="ghost" href="#notes" external>
        <Icon name="pen" size={20} />
        دفتر یادبود
        {notes ? <span className={s.count}>{faNum(notes)}</span> : null}
      </Button>
    </div>
  )
}

/** The same three within reach while reading: a small bar at the foot of a phone, a column beside the text on a wide page. */
export function StoryBar({ className }: { className?: string }) {
  const { state, mark, notes } = useLife()
  return (
    <Toolbar label="این نوشته" className={className ? `${s.bar} ${className}` : s.bar}>
      <ToolKey on={state?.liked ?? false} label={`به دلم نشست${state?.likes ? `، ${faNum(state.likes)} نفر` : ''}`} className={s.tool} onClick={() => mark('like')}>
        <Icon name="heart" size={22} filled={state?.liked} />
        {state?.likes ? <span aria-hidden="true">{faNum(state.likes)}</span> : null}
      </ToolKey>
      <ToolKey on={state?.saved ?? false} label="نگه داشتن در قفسه من" className={s.tool} onClick={() => mark('save')}>
        <Icon name="keep" size={22} filled={state?.saved} />
      </ToolKey>
      <ToolKey label={`دفتر یادبود${notes ? `، ${faNum(notes)} یادداشت` : ''}`} className={s.tool} onClick={() => document.getElementById('notes')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
        <Icon name="chat" size={22} />
        {notes ? <span aria-hidden="true">{faNum(notes)}</span> : null}
      </ToolKey>
    </Toolbar>
  )
}

/** The phone's bar: it stands between the two round keys while the story is being read, and leaves at the guestbook. */
export function StoryDock() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const title = document.getElementById('article-title')
    const book = document.getElementById('notes')
    if (!title || !book) return
    const past = { title: false, book: false }
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const gone = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === title) past.title = gone
        else past.book = gone || e.isIntersecting
      }
      setOn(past.title && !past.book)
    })
    io.observe(title)
    io.observe(book)
    return () => io.disconnect()
  }, [])
  return (
    <div className={s.dock} data-on={on || undefined} inert={!on}>
      <StoryBar />
    </div>
  )
}
