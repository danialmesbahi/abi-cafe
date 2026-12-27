'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { TAG_LEN, writeQuery, type BookQuery, type MarkKey, type SortKey } from '@/modules/members/crm'
import { RANKS } from '@/modules/members/ranks'
import { Dropdown, type Option } from '@/ui/Dropdown'
import { Input, SearchField } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import styles from './guests.module.css'

/** The book's search and its pull-downs. Each one only writes the address; the server answers it. */
export function BookFilters({ query, tags, leagues, sorts, marks }: { query: BookQuery; tags: { tag: string; count: number }[]; leagues: Option[]; sorts: Option[]; marks: Option[] }) {
  const router = useRouter()
  const [busy, start] = useTransition()
  const [text, setText] = useState(query.q)
  const field = useRef<HTMLInputElement>(null)
  const wait = useRef<number>(0)
  // «همه مهمان‌ها» or the browser's back changed the address under the field
  const [was, setWas] = useState(query.q)
  if (was !== query.q) {
    setWas(query.q)
    if (query.q !== text.trim()) setText(query.q)
  }
  useEffect(() => () => window.clearTimeout(wait.current), [])
  // on a phone the states run off the side: keep the chosen one in sight
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const row = strip.current?.nextElementSibling
    const on = row?.querySelector('[aria-current]')
    if (!row || !on) return
    const [a, b] = [on.getBoundingClientRect(), row.getBoundingClientRect()]
    row.scrollBy({ left: a.left + a.width / 2 - (b.left + b.width / 2) })
  }, [query.state])

  const go = (change: Partial<BookQuery>) => start(() => router.replace(`/counter/guests${writeQuery({ ...query, q: text.trim() }, change)}`, { scroll: false }))
  function type(v: string) {
    setText(v)
    window.clearTimeout(wait.current)
    wait.current = window.setTimeout(() => go({ q: v.trim() }), 300)
  }

  return (
    <div ref={strip} className={styles.filters} role="search" aria-label="جستجو در مهمان‌ها" data-busy={busy || undefined}>
      <SearchField surface="staff" as="label" onClear={text ? () => (type(''), field.current?.focus()) : undefined}>
        <Icon name="search" size={20} />
        <span className="sr-only">جستجوی مهمان</span>
        <Input
          bare
          ref={field}
          type="search"
          autoComplete="off"
          maxLength={60}
          placeholder="اسم، برچسب، شماره عضویت، موبایل یا کد کارت"
          value={text}
          onChange={(e) => type(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            window.clearTimeout(wait.current)
            go({ q: text.trim() })
          }}
        />
      </SearchField>
      <div className={styles.pulls}>
        <Dropdown look="key" label="لیگ" prefix="لیگ" all="همه" value={query.league === null ? '' : RANKS[query.league]!.slug} options={leagues} onChange={(v) => go({ league: v ? RANKS.findIndex((r) => r.slug === v) : null })} />
        {(tags.length > 0 || query.tag) && <Dropdown look="key" label="برچسب" prefix="برچسب" all="همه" value={query.tag ?? ''} options={tags.map((t) => ({ k: t.tag.slice(0, TAG_LEN), label: t.tag, count: t.count }))} onChange={(v) => go({ tag: v || null })} />}
        <Dropdown look="key" label="نشانه" prefix="نشانه" all="همه" value={query.mark ?? ''} options={marks} onChange={(v) => go({ mark: (v || null) as MarkKey | null })} />
        <Dropdown look="key" label="ترتیب" prefix="ترتیب" value={query.sort} options={sorts} onChange={(v) => go({ sort: v as SortKey })} />
      </div>
    </div>
  )
}
