'use client'

import { useEffect, useRef, useState } from 'react'
import { track } from '@/modules/analytics/client'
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

/** Share: native sheet where available, else copy link + the messengers people actually use. */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const [native, setNative] = useState(false)
  useEffect(() => setNative(typeof navigator !== 'undefined' && 'share' in navigator), [])
  const enc = encodeURIComponent

  return (
    <div className={styles.share} role="group" aria-label="هم‌رسانی">
      {native && (
        <button type="button" className="btn btn--ghost" onClick={() => void navigator.share({ title, url }).catch(() => {})}>
          هم‌رسانی
        </button>
      )}
      <button
        type="button"
        className="btn btn--ghost"
        onClick={() =>
          void navigator.clipboard?.writeText(url).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          })
        }
      >
        {copied ? 'رونوشت شد ✓' : 'رونوشت پیوند'}
      </button>
      <a className="link-ink" href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer">
        تلگرام
      </a>
      <a className="link-ink" href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer">
        واتس‌اپ
      </a>
    </div>
  )
}
