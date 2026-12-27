'use client'

import { useState } from 'react'
import { Press } from '@/ui/Press'
import styles from './article.module.css'

type Provider = { kind: 'youtube' | 'aparat' | 'vimeo'; src: string; label: string } | { kind: 'instagram'; href: string; label: string } | null

export function parseEmbed(url: string): Provider {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\./, '')
    if (host === 'youtu.be' || host === 'youtube.com') {
      const id = host === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') ?? u.pathname.split('/').pop()
      if (id && /^[\w-]{6,20}$/.test(id)) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`, label: 'یوتیوب' }
    }
    if (host === 'aparat.com') {
      const hash = u.pathname.match(/\/v\/([\w-]+)/)?.[1]
      if (hash) return { kind: 'aparat', src: `https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`, label: 'آپارات' }
    }
    if (host === 'vimeo.com') {
      const id = u.pathname.match(/\/(\d+)/)?.[1]
      if (id) return { kind: 'vimeo', src: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`, label: 'ویمئو' }
    }
    if (host === 'instagram.com') return { kind: 'instagram', href: url, label: 'اینستاگرام' }
  } catch {
    /* fallthrough */
  }
  return null
}

/**
 * Click-to-load video facade. Nothing third-party loads until the reader asks for it:
 * faster pages, no tracking, and no broken frames where a platform is filtered.
 */
export function Embed({ url, caption }: { url: string; caption?: string | null }) {
  const p = parseEmbed(url)
  const [on, setOn] = useState(false)
  if (!p) return null

  if (p.kind === 'instagram')
    return (
      <figure className={styles.embed}>
        <a href={p.href} target="_blank" rel="noopener noreferrer" className={styles.instaCard}>
          <span className="display">پستی در اینستاگرام</span>
          <span className="latin">{p.href.replace(/^https:\/\/(www\.)?/, '')}</span>
          <span className="arrow arrow--fwd" aria-hidden="true" />
        </a>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    )

  return (
    <figure className={styles.embed}>
      <div className={styles.frame}>
        {on ? (
          <iframe src={p.src} title={caption || `ویدیو در ${p.label}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
        ) : (
          <Press className={styles.facade} onClick={() => setOn(true)} aria-label={`پخش ویدیو در ${p.label}${caption ? `: ${caption}` : ''}`}>
            <span className={styles.playDisc} aria-hidden="true">
              ▶
            </span>
            <span>پخش ویدیو، {p.label}</span>
          </Press>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
