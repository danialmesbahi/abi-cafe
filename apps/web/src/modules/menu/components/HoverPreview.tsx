'use client'

import { useEffect, useRef, useState } from 'react'
import { Emblem } from '@/ui/Emblem'
import type { MenuCategoryVM, MenuItemVM } from '../queries'
import styles from './menu.module.css'

/**
 * Desktop only (fine pointer + hover): the item's photograph, or its category stamp,
 * floats beside the cursor while you read the list; type and image talking to each other.
 * One element, moved with rAF; no layout work, nothing on touch devices.
 */
export function HoverPreview({ items, categories }: { items: Map<string, MenuItemVM>; categories: Map<string, MenuCategoryVM> }) {
  const ref = useRef<HTMLDivElement>(null)
  const [slug, setSlug] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    let x = 0
    let y = 0
    let raf = 0
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-slug]')
      setSlug(row?.dataset.slug && row.tagName === 'BUTTON' ? row.dataset.slug : null)
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          if (ref.current) ref.current.style.transform = `translate(${x + 28}px, ${y - 90}px) rotate(-3deg)`
        })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null
  const item = slug ? items.get(slug) : null
  const cat = item ? categories.get(item.categorySlug) : null

  return (
    <div ref={ref} className={styles.preview} data-visible={Boolean(item) || undefined} aria-hidden="true">
      {item?.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/_next/image?url=${encodeURIComponent(item.image.src)}&w=384&q=70`} alt="" />
      ) : cat ? (
        <span className="stamp">
          <span className={`stamp__inner ${styles.previewStamp}`}>
            <Emblem name={cat.emblem} size={72} />
          </span>
        </span>
      ) : null}
    </div>
  )
}
