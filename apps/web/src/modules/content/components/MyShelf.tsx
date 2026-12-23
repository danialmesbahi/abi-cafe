'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { faNum, formatDate } from '@/lib/persian'
import { needGuest } from '@/modules/members/gate'
import { Button } from '@/ui/Button'
import { Empty } from '@/ui/Empty'
import { Segment, Segmented } from '@/ui/Segmented'
import { useToast } from '@/ui/Toast'
import type { Shelf, StoryStage } from '../guests'
import { journalCall } from '../journalClient'
import s from './shelf.module.css'

const STAGE: Record<StoryStage, string> = { waiting: 'روی میز تحریریه', returned: 'برگشت پیش تو', published: 'روی دیوار' }
type Tab = 'saved' | 'stories' | 'notes'

/** «قفسه من»: three shelves, each a plain list the guest can take things off. */
export function MyShelf({ shelf: first }: { shelf: Shelf | null }) {
  const router = useRouter()
  const [shelf, setShelf] = useState(first)
  useEffect(() => setShelf(first), [first])
  const [tab, setTab] = useState<Tab>(first && !first.saved.length ? (first.stories.length ? 'stories' : first.notes.length ? 'notes' : 'saved') : 'saved')
  const { say, fail, view } = useToast()

  if (!shelf)
    return (
      <div className={`wrap ${s.shelf}`}>
        <Empty
          title="قفسه‌ات پشت کارت آبی توست."
          actions={
            <Button variant="blue" onClick={async () => (await needGuest('save', { again: true })) && router.refresh()}>
              وارد شو
            </Button>
          }
        >
          با یک شماره و یک اسم باز می‌شود و همه چیزش یک جا می‌ماند.
        </Empty>
      </div>
    )

  const call = async (path: string, body: object | undefined, done: Shelf, words: string) => {
    const before = shelf
    setShelf(done)
    const r = await journalCall(path, { method: body ? 'POST' : 'DELETE', reason: 'save', body })
    if (r.ok) return say(words)
    setShelf(before)
    if (r.words) fail(r.words)
  }

  const empty = (title: string, words: string, href: string, key: string) => (
    <Empty title={title} actions={<Button href={href} variant="blue">{key}</Button>}>
      {words}
    </Empty>
  )

  return (
    <div className={`wrap ${s.shelf}`}>
      <Segmented surface="site" label="قفسه‌ها" inline>
        <Segment on={tab === 'saved'} count={faNum(shelf.saved.length)} onClick={() => setTab('saved')}>
          نگه‌داشته‌ها
        </Segment>
        <Segment on={tab === 'stories'} count={faNum(shelf.stories.length)} alert={shelf.stories.some((x) => x.stage === 'returned')} onClick={() => setTab('stories')}>
          نوشته‌های من
        </Segment>
        <Segment on={tab === 'notes'} count={faNum(shelf.notes.length)} onClick={() => setTab('notes')}>
          یادداشت‌ها
        </Segment>
      </Segmented>

      {tab === 'saved' &&
        (shelf.saved.length ? (
          <ul className={s.list}>
            {shelf.saved.map((p) => (
              <li key={p.id}>
                <div>
                  <Link href={`/journal/${p.slug}`} className={s.name}>
                    {p.title}
                  </Link>
                  {p.readingTime && <p className={s.under}>{faNum(p.readingTime)} دقیقه</p>}
                </div>
                <Button variant="text" aria-label={`برداشتن «${p.title}» از قفسه`} onClick={() => void call('mark', { slug: p.slug, kind: 'save', on: false }, { ...shelf, saved: shelf.saved.filter((x) => x.id !== p.id) }, 'از قفسه برداشته شد.')}>
                  بردار
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          empty('هنوز چیزی نگه نداشته‌ای.', 'زیر هر نوشته «نگه‌اش دار» را بزن تا اینجا بماند.', '/journal', 'برو به مجله')
        ))}

      {tab === 'stories' &&
        (shelf.stories.length ? (
          <ul className={s.list}>
            {shelf.stories.map((p) => (
              <li key={p.id}>
                <div>
                  {p.stage === 'published' ? (
                    <Link href={`/journal/${p.slug}`} className={s.name}>
                      {p.title}
                    </Link>
                  ) : (
                    <strong className={s.name}>{p.title}</strong>
                  )}
                  <p className={s.under}>
                    <span className={s.stage} data-stage={p.stage}>
                      {STAGE[p.stage]}
                    </span>
                    <time dateTime={p.at}>{formatDate(p.at)}</time>
                  </p>
                  {p.word && <p className={s.word}>{p.word}</p>}
                </div>
                {p.stage !== 'published' && (
                  <span className={s.keys}>
                    <Button variant={p.stage === 'returned' ? 'blue' : 'ghost'} size="small" href={`/journal/write?edit=${p.id}`}>
                      ویرایش
                    </Button>
                    <Button variant="text" onClick={() => void call(`story?id=${p.id}`, undefined, { ...shelf, stories: shelf.stories.filter((x) => x.id !== p.id) }, 'نوشته‌ات را پس گرفتی.')}>
                      پس بگیر
                    </Button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          empty('هنوز چیزی ننوشته‌ای.', 'یک قاب خالی روی دیوار منتظر نوشته توست.', '/journal/write', 'بنویس')
        ))}

      {tab === 'notes' &&
        (shelf.notes.length ? (
          <ul className={s.list}>
            {shelf.notes.map((n) => (
              <li key={n.id}>
                <div>
                  <p className={s.body}>{n.body}</p>
                  <p className={s.under}>
                    <Link href={`/journal/${n.story.slug}#notes`}>{n.story.title}</Link>
                    <span>{n.waiting ? 'منتظر خواندن' : formatDate(n.at)}</span>
                  </p>
                </div>
                <Button variant="text" onClick={() => void call(`note?id=${n.id}`, undefined, { ...shelf, notes: shelf.notes.filter((x) => x.id !== n.id) }, 'یادداشتت برداشته شد.')}>
                  پس بگیر
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          empty('در دفتر یادبود چیزی ننوشته‌ای.', 'پای هر نوشته یک دفتر باز است.', '/journal', 'برو به مجله')
        ))}
      {view}
    </div>
  )
}
