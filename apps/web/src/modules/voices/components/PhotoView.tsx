'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react'
import type { PublicVoice } from '../queries'
import { nameOf, titleOf } from './TapeDeck'
import styles from './photo.module.css'

/**
 * A guest's photo, large: the print they pinned to their tape, always in the same frame (one
 * size, whatever the photo's own size or shape: it sits whole inside it, on the print's cream),
 * with whose it is and a key to play that tape. Closes with its key, Escape, or a press
 * outside the print; focus goes back where it came from.
 */
export function PhotoView({ voice, playing, onPlay, onClose }: { voice: PublicVoice; playing: boolean; onPlay: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    const back = document.activeElement as HTMLElement | null
    d.showModal()
    const html = document.documentElement
    const was = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = was
      back?.focus({ preventScroll: true })
    }
  }, [])
  const close = () => {
    ref.current?.close()
    onClose()
  }
  if (!voice.photo) return null
  return (
    <dialog ref={ref} className={styles.view} aria-label={`عکس «${titleOf(voice)}»`} onCancel={(e) => (e.preventDefault(), close())} onClick={(e) => e.target === e.currentTarget && close()}>
      <figure className={styles.print}>
        <span className={styles.frame}>
          <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.defs}>
            {/* the site's print: dark parts in navy, light parts in cream */}
            <filter id="abi-duo" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0.106 0.957" />
                <feFuncG type="table" tableValues="0.145 0.898" />
                <feFuncB type="table" tableValues="0.388 0.749" />
              </feComponentTransfer>
            </filter>
          </svg>
          <img src={voice.photo.url} alt={`عکسی که ${nameOf(voice)} روی نوارش گذاشته`} width={voice.photo.width} height={voice.photo.height} decoding="async" />
        </span>
        <figcaption className={styles.caption}>
          <span className={styles.title}>{titleOf(voice)}</span>
          <span className={styles.name}>از {nameOf(voice)}</span>
        </figcaption>
      </figure>
      <div className={styles.keys}>
        <button type="button" className="btn btn--clay" onClick={onPlay}>
          {playing ? 'مکث' : 'پخش همین نوار'}
        </button>
        <button type="button" className="btn btn--cream" onClick={close} autoFocus>
          بستن
        </button>
      </div>
    </dialog>
  )
}
