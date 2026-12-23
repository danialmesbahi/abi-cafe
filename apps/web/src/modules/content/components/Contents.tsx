'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/ui/Icon'
import type { Heading } from '../lexical-text'
import s from './article.module.css'

/** «در این نوشته»: the story's parts, the one being read marked. Beside the text on a wide page; folded above it on a phone. */
export function Contents({ parts, folded }: { parts: Heading[]; folded?: boolean }) {
  const [at, setAt] = useState<string | null>(null)
  useEffect(() => {
    if (folded) return
    const heads = parts.map((p) => document.getElementById(p.id)).filter((e): e is HTMLElement => e !== null)
    const pick = () => {
      let now: string | null = null
      for (const h of heads) if (h.getBoundingClientRect().top < innerHeight * 0.35) now = h.id
      setAt(now)
    }
    // a heading crossing the reading line is the only moment that changes the answer
    const io = new IntersectionObserver(pick, { rootMargin: '0px 0px -65% 0px' })
    for (const h of heads) io.observe(h)
    return () => io.disconnect()
  }, [folded, parts])

  const list = (
    <ol>
      {parts.map((p) => (
        <li key={p.id}>
          <a href={`#${p.id}`} aria-current={at === p.id ? 'location' : undefined}>
            {p.text}
          </a>
        </li>
      ))}
    </ol>
  )
  return folded ? (
    <details className={s.fold}>
      <summary>
        در این نوشته
        <Icon name="chevronDown" size={20} />
      </summary>
      <nav aria-label="در این نوشته">{list}</nav>
    </details>
  ) : (
    <nav className={s.contents} aria-label="بخش‌های این نوشته">
      <p>در این نوشته</p>
      {list}
    </nav>
  )
}
