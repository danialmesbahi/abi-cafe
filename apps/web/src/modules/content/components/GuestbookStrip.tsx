import Link from 'next/link'
import { formatDate } from '@/lib/persian'
import { Face } from '@/ui/Face'
import type { NoteVM } from '../guests'
import s from './guestbook.module.css'

/** «از دفتر یادبود»: the last words guests left under the stories. Shown once there are enough to read as a page of the book. */
export function GuestbookStrip({ notes }: { notes: (NoteVM & { story: { title: string; slug: string } })[] }) {
  if (notes.length < 3) return null
  return (
    <section className={`wrap ${s.strip}`} aria-labelledby="book-title">
      <h2 id="book-title" className={`display ${s.stripTitle}`}>
        از دفتر یادبود
      </h2>
      <ul data-reveal-kids>
        {notes.map((n) => (
          <li key={n.id}>
            <Link href={`/journal/${n.story.slug}#notes`} className={s.stripNote}>
              <span className={s.stripBody}>{n.body}</span>
              <span className={s.stripWho}>
                <Face name={n.who.name} photo={n.who.face} size={32} />
                <span>
                  <strong>{n.who.name}</strong>
                  <span>
                    پای «{n.story.title}»، <time dateTime={n.at}>{formatDate(n.at)}</time>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
