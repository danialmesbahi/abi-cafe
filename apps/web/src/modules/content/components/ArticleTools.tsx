'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { track } from '@/modules/analytics/client'
import { Icon } from '@/ui/Icon'
import styles from './article.module.css'

/** Records a "read" when the reader reaches the end of the article (not merely opens it). */
export function ReadSentinel({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const started = Date.now()
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        track('article_read', { slug, seconds: Math.round((Date.now() - started) / 1000) })
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [slug])
  return <div ref={ref} aria-hidden="true" />
}

async function shareOrCopy(url: string, title: string): Promise<'shared' | 'copied' | 'none'> {
  const nav: Navigator = navigator
  if (typeof nav.share === 'function') {
    try {
      await nav.share({ title, url })
      return 'shared'
    } catch {
      return 'none'
    }
  }
  try {
    await nav.clipboard.writeText(url)
    return 'copied'
  } catch {
    return 'none'
  }
}

/**
 * While reading, a slim bar replaces the site header: the way back to the journal, the
 * title you are in, one share button, and how far along you are. It appears once the title
 * has scrolled away and steps aside whenever the site header comes back.
 */
export function ArticleBar({ title, url, targetId, titleId }: { title: string; url: string; targetId: string; titleId: string }) {
  const [shown, setShown] = useState(false)
  const [copied, setCopied] = useState(false)
  const lineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const h = document.getElementById(titleId)
    const target = document.getElementById(targetId)
    if (!h || !target) return
    const io = new IntersectionObserver(([e]) => setShown(Boolean(e && !e.isIntersecting && e.boundingClientRect.top < 0)))
    io.observe(h)
    let raf = 0
    const update = () => {
      raf = 0
      const r = target.getBoundingClientRect()
      const total = r.height - innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1
      lineRef.current?.style.setProperty('transform', `scaleX(${p})`)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [targetId, titleId])

  return (
    <div className={styles.bar} data-shown={shown || undefined} aria-hidden={!shown || undefined} inert={!shown || undefined}>
      <Link href="/journal" className={styles.barBack} aria-label="بازگشت به مجله">
        <Icon name="chevronRight" size={23.5} stroke={1.9} className={styles.backIcon} />
      </Link>
      <p className={styles.barTitle}>{title}</p>
      <button
        type="button"
        className={styles.barShare}
        onClick={async () => {
          const r = await shareOrCopy(url, title)
          if (r === 'copied') {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          }
        }}
      >
        {copied ? 'رونوشت شد' : 'هم‌رسانی'}
      </button>
      <span ref={lineRef} className={styles.barLine} aria-hidden="true" />
    </div>
  )
}

export function BackToJournal({ category }: { category?: { title: string; slug: string } | null }) {
  return (
    <nav className={styles.topRow} aria-label="مسیر">
      <Link href="/journal" className={styles.backPill}>
        <Icon name="chevronRight" size={23.5} stroke={1.9} className={styles.backIcon} />
        مجله
      </Link>
      {category && (
        <Link href={`/journal/category/${category.slug}`} className={styles.catChip}>
          {category.title}
        </Link>
      )}
    </nav>
  )
}

/** Share: one clear row of equal buttons. The phone's own share sheet first, where there is one. */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const [native, setNative] = useState(false)
  useEffect(() => setNative(typeof navigator !== 'undefined' && 'share' in navigator), [])
  const enc = encodeURIComponent

  return (
    <section className={styles.shareBox} aria-labelledby="share-title">
      <h2 id="share-title" className={styles.shareTitle}>
        این نوشته را به کسی بده
      </h2>
      <div className={styles.share}>
        {native && (
          <button type="button" className={styles.shareBtn} data-key onClick={() => void navigator.share({ title, url }).catch(() => {})}>
            <Icon name="share" size={20} />
            هم‌رسانی
          </button>
        )}
        <button
          type="button"
          className={styles.shareBtn} data-key
          onClick={() =>
            void navigator.clipboard?.writeText(url).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            })
          }
        >
          <Icon name="link" size={20} />
          <span aria-live="polite">{copied ? 'رونوشت شد' : 'رونوشت پیوند'}</span>
        </button>
        <a className={styles.shareBtn} data-key href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer">
          <Icon name="send" size={20} />
          تلگرام
        </a>
        <a className={styles.shareBtn} data-key href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" size={20} />
          واتس‌اپ
        </a>
      </div>
    </section>
  )
}
