'use client'

/* eslint-disable @next/next/no-img-element */
import { MEMBER_PHOTO } from '@abi/contracts/members'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/ui/Button'
import { Slider } from '@/ui/Field'
import { ProfileSheet } from './ProfileParts'
import s from './profile.module.css'

const VIEW = 260

type Source = { bitmap: CanvasImageSource; w: number; h: number; url: string }

/** Opens the picture the right way up and small enough to move around (EXIF and GPS stay behind). */
async function openPhoto(file: File): Promise<Source> {
  let source: CanvasImageSource & { width: number; height: number }
  try {
    source = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    const img = new Image()
    img.src = URL.createObjectURL(file)
    await img.decode()
    source = img
  }
  const scale = Math.min(1, 1600 / Math.max(source.width, source.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(source.width * scale)
  canvas.height = Math.round(source.height * scale)
  const ctx = canvas.getContext('2d')!
  // a see-through picture sits on the card's paper, not on black
  ctx.fillStyle = '#f8f1df'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.92))
  return { bitmap: canvas, w: canvas.width, h: canvas.height, url: URL.createObjectURL(blob) }
}

/** A round window over the picture: drag it and zoom it until the face sits right. */
export function PhotoCrop({ file, onDone, onCancel, onBad }: { file: File; onDone: (b: Blob) => void; onCancel: () => void; onBad: () => void }) {
  const [src, setSrc] = useState<Source | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const drag = useRef<{ id: number; px: number; py: number; x: number; y: number } | null>(null)

  useEffect(() => {
    let dead = false
    let made: string | null = null
    openPhoto(file)
      .then((o) => {
        made = o.url
        if (dead) return URL.revokeObjectURL(o.url)
        setSrc(o)
        setZoom(1)
        const base = VIEW / Math.min(o.w, o.h)
        setPos({ x: (VIEW - o.w * base) / 2, y: (VIEW - o.h * base) / 2 })
      })
      .catch(() => {
        if (!dead) onBad()
      })
    return () => {
      dead = true
      if (made) URL.revokeObjectURL(made)
    }
  }, [file, onBad])

  const scale = src ? (VIEW / Math.min(src.w, src.h)) * zoom : 1
  const clamp = (x: number, y: number, k = scale) => (src ? { x: Math.min(0, Math.max(VIEW - src.w * k, x)), y: Math.min(0, Math.max(VIEW - src.h * k, y)) } : { x, y })

  function zoomTo(next: number) {
    if (!src) return
    const base = VIEW / Math.min(src.w, src.h)
    const k = base * next
    // keep the middle of the window where it is
    const mx = (VIEW / 2 - pos.x) / scale
    const my = (VIEW / 2 - pos.y) / scale
    setZoom(next)
    setPos(clamp(VIEW / 2 - mx * k, VIEW / 2 - my * k, k))
  }

  function done() {
    if (!src) return
    const out = Math.min(MEMBER_PHOTO.side, Math.round(VIEW / scale))
    const canvas = document.createElement('canvas')
    canvas.width = out
    canvas.height = out
    canvas.getContext('2d')!.drawImage(src.bitmap, -pos.x / scale, -pos.y / scale, VIEW / scale, VIEW / scale, 0, 0, out, out)
    canvas.toBlob((b) => (b ? onDone(b) : onBad()), 'image/jpeg', 0.86)
  }

  return (
    <ProfileSheet open title="عکست را جا بده" onClose={onCancel} noSwipe>
      <div className={s.crop}>
        <div
          className={s.cropView}
          dir="ltr"
          style={{ width: VIEW, height: VIEW }}
          tabIndex={0}
          role="application"
          aria-label="جای عکس. با کلیدهای جهت جابه‌جا کن."
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { id: e.pointerId, px: e.clientX, py: e.clientY, x: pos.x, y: pos.y }
          }}
          onPointerMove={(e) => {
            const d = drag.current
            if (d?.id === e.pointerId) setPos(clamp(d.x + e.clientX - d.px, d.y + e.clientY - d.py))
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          onKeyDown={(e) => {
            const step = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]
            if (!step) return
            e.preventDefault()
            setPos(clamp(pos.x + step[0]!, pos.y + step[1]!))
          }}
        >
          {src ? (
            <img src={src.url} alt="" draggable={false} style={{ width: src.w * scale, height: src.h * scale, transform: `translate(${pos.x}px, ${pos.y}px)` }} />
          ) : (
            <span className={`skel-block ${s.cropWait}`} aria-hidden="true" />
          )}
        </div>
        <label className={s.cropZoom}>
          <span>بزرگ‌نمایی</span>
          <Slider min={1} max={3} step={0.02} value={zoom} onChange={(e) => zoomTo(Number(e.target.value))} />
        </label>
        <div className={s.keys}>
          <Button disabled={!src} onClick={done}>
            همین خوب است
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            نه
          </Button>
        </div>
      </div>
    </ProfileSheet>
  )
}
