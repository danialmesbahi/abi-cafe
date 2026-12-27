import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { JournalCategory, Post } from '@/payload-types'
import { Button } from '@/ui/Button'
import { ChipLink } from '@/ui/Chip'
import { Empty } from '@/ui/Empty'
import { Input, SearchField } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { LeadWork, Wall } from './Wall'
import s from './hall.module.css'

export interface Crumb {
  name: string
  path: string
}

/** Where the reader stands, from the café's door to this page (the same path goes in the page's structured data). `here={false}`: every step is a link, the page's own title follows. */
export function Crumbs({ trail, here = true }: { trail: Crumb[]; here?: boolean }) {
  return (
    <nav aria-label="مسیر" className={s.crumbs}>
      {trail.map((c, n) =>
        !here || n < trail.length - 1 ? (
          <span key={c.path}>
            <Link href={c.path}>{c.name}</Link>
            {n < trail.length - 1 && <span aria-hidden="true"> / </span>}
          </span>
        ) : (
          <span key={c.path} aria-current="page">
            {c.name}
          </span>
        ),
      )}
    </nav>
  )
}

/** A search that needs no script: a plain form to /journal/search. */
export function JournalSearch({ q }: { q?: string }) {
  return (
    <form action="/journal/search" role="search" className={s.search}>
      <SearchField>
        <Icon name="search" size={20} />
        <Input bare type="search" name="q" defaultValue={q} placeholder="جست‌وجو در مجله" aria-label="جست‌وجو در مجله" enterKeyHint="search" maxLength={80} />
      </SearchField>
    </form>
  )
}

/** The hall's front: name, line, search, the way to write; then the sections. */
export function HallHead({ trail, title, lede, sections, active, q, tools = true, children }: { trail: Crumb[]; title: string; lede?: ReactNode; sections?: JournalCategory[]; active?: number | null; q?: string; tools?: boolean; children?: ReactNode }) {
  return (
    <>
      <header className={`wrap ${s.head}`}>
        <div className={s.name}>
          <Crumbs trail={trail} />
          <h1 className={`display ${s.title}`}>{title}</h1>
          {lede && <p className={s.lede}>{lede}</p>}
          {children}
        </div>
        {tools && (
          <div className={s.tools}>
            <JournalSearch q={q} />
            <Button href="/journal/write" variant="blue" prefetch={false}>
              <Icon name="pen" size={20} />
              بنویس
            </Button>
          </div>
        )}
      </header>
      {sections && sections.length > 0 && (
        <nav className={s.sections} aria-label="بخش‌های مجله">
          <div className={`wrap ${s.chips}`}>
            <ChipLink href="/journal" on={active === null}>
              همه
            </ChipLink>
            {sections.map((c) => (
              <ChipLink key={c.id} href={`/journal/category/${c.slug}`} on={active === c.id}>
                {c.title}
              </ChipLink>
            ))}
          </div>
        </nav>
      )}
    </>
  )
}

function Pager({ page, total, base }: { page: number; total: number; base: string }) {
  if (total < 2) return null
  const at = (n: number) => (n === 1 ? base : `${base}/page/${n}`)
  return (
    <nav className={s.pager} aria-label="صفحه‌ها">
      {page > 1 && (
        <Button href={at(page - 1)} variant="ghost" rel="prev">
          تازه‌تر
        </Button>
      )}
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <ChipLink key={n} href={at(n)} on={n === page}>
          {toFaDigits(n)}
        </ChipLink>
      ))}
      {page < total && (
        <Button href={at(page + 1)} variant="ghost" rel="next">
          قدیمی‌تر
        </Button>
      )}
    </nav>
  )
}

/** The journal's wall and each section's: the lead large on the first page, the rest on the rail, one frame left empty for the guest. */
export function JournalHall({ posts, sections, active, page, totalPages, base, after }: { posts: Post[]; sections: JournalCategory[]; active?: JournalCategory | null; page: number; totalPages: number; base: string; after?: ReactNode }) {
  const lead = page === 1 ? posts[0] : undefined
  const rest = lead ? posts.slice(1) : posts
  const trail = [{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }, ...(active ? [{ name: active.title, path: base }] : [])]
  return (
    <div className={s.hall}>
      <HallHead
        trail={trail}
        title={active ? active.title : 'مجله آبی'}
        lede={active ? active.description || undefined : 'روایت‌های کافه، هنرمندانی که روی دیوار آبی‌اند، و فرهنگ و طعم‌های بوشهر. هر نوشته یک قاب روی این دیوار است.'}
        sections={sections}
        active={active?.id ?? null}
      />
      <div className={`wrap ${s.walls}`}>
        {posts.length === 0 ? (
          <Empty
            title="این دیوار هنوز خالی است."
            actions={
              <>
                <Button href="/journal/write" variant="blue" prefetch={false}>
                  اولین قاب را تو بنویس
                </Button>
                {active && (
                  <Button href="/journal" variant="ghost">
                    همه نوشته‌ها
                  </Button>
                )}
              </>
            }
          >
            نوشته‌های این بخش که برسند، همین‌جا قاب می‌شوند.
          </Empty>
        ) : (
          <>
            {lead && <LeadWork post={lead} />}
            <Wall posts={rest} invite={page === totalPages || totalPages === 0} />
          </>
        )}
        <Pager page={page} total={totalPages} base={base} />
      </div>
      {after}
    </div>
  )
}
