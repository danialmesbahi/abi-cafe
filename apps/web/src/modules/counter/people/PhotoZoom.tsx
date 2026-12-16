'use client'

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { useDialog } from '../rooms/kit'
import styles from './people.module.css'

const MIN = 1
const MAX = 5
const STEP = 1.6
/** a double tap or a double click lands here, from the whole picture */
const CLOSE_UP = 2.5

type View = { s: number; x: number; y: number }
type Point = { x: number; y: number }

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/**
 * A colleague's photo, large, over everything: the night drawn down to almost black, the photo in
 * the middle at the size of the screen. Two fingers pinch it closer (around where they are), one
 * finger moves it while it is close, a double tap (or double click) goes close to that spot and
 * back; on a laptop the wheel and the − / + keys (or the keyboard's own) do the same. Tapping the
 * dark around the photo, the × or Esc puts it away. The small square already on the page stands
 * in until the large one arrives. Reduced motion: zooming jumps instead of gliding.
 */
export function PhotoZoom({
  open,
  onClose,
  src,
  placeholder,
  name,
}: {
  open: boolean
  onClose: () => void
  /** the whole stored photo */
  src: string | null
  /** the small square already shown on the page, while the large one loads */
  placeholder?: string | null
  name: string
}) {
  const dialog = useDialog(open, onClose)
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const view = useRef<View>({ s: 1, x: 0, y: 0 })
  const pointers = useRef(new Map<number, Point>())
  const pinch = useRef<{ d: number; s: number; mid: Point } | null>(null)
  /** where the first finger went down, and whether it has since wandered (a drag, not a tap) */
  const firstDown = useRef<Point | null>(null)
  const moved = useRef(false)
  const lastTap = useRef<{ t: number; p: Point } | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [scale, setScale] = useState(1)
  const [loaded, setLoaded] = useState(false)

  /** the stage's centre, in screen coordinates: the photo's transforms are about it */
  const centre = useCallback((): Point => {
    const r = stage.current?.getBoundingClientRect()
    return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: 0, y: 0 }
  }, [])

  /** how far the photo may move at this scale before an edge comes away from the screen's edge */
  const bounds = useCallback((s: number) => {
    const st = stage.current?.getBoundingClientRect()
    const fr = frame.current
    if (!st || !fr) return { x: 0, y: 0 }
    return { x: Math.max(0, (fr.offsetWidth * s - st.width) / 2), y: Math.max(0, (fr.offsetHeight * s - st.height) / 2) }
  }, [])

  const paint = useCallback((next: View, glide = false) => {
    view.current = next
    const fr = frame.current
    if (fr) {
      if (glide) fr.dataset.glide = ''
      else delete fr.dataset.glide
      fr.style.transform = `translate3d(${next.x}px, ${next.y}px, 0) scale(${next.s})`
    }
    setScale(next.s)
  }, [])

  /** settle inside the limits: never smaller than the screen's fit, never past an edge */
  const settle = useCallback(
    (v: View, glide = true) => {
      const s = clamp(v.s, MIN, MAX)
      const b = bounds(s)
      paint({ s, x: clamp(v.x, -b.x, b.x), y: clamp(v.y, -b.y, b.y) }, glide)
    },
    [bounds, paint],
  )

  /** zoom to `s`, keeping the spot under `at` (screen coordinates) where it is */
  const zoomAt = useCallback(
    (s: number, at: Point | null, base: View = view.current): View => {
      const c = centre()
      const p = at ? { x: at.x - c.x, y: at.y - c.y } : { x: 0, y: 0 }
      const k = s / base.s
      return { s, x: p.x - k * (p.x - base.x), y: p.y - k * (p.y - base.y) }
    },
    [centre],
  )

  const zoomTo = useCallback(
    (s: number, at: Point | null = null) => {
      settle(zoomAt(clamp(s, MIN, MAX), at))
    },
    [settle, zoomAt],
  )

  // each opening starts from the whole photo
  useEffect(() => {
    if (!open) return
    pointers.current.clear()
    pinch.current = null
    view.current = { s: 1, x: 0, y: 0 }
    setScale(1)
    if (frame.current) frame.current.style.transform = ''
  }, [open, src])
  useEffect(() => setLoaded(false), [src])

  // the wheel needs a listener that may stop the page's own scroll
  useEffect(() => {
    const el = stage.current
    if (!el || !open) return
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      const v = view.current
      const s = clamp(v.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022)), MIN, MAX)
      settle(zoomAt(s, { x: e.clientX, y: e.clientY }), false)
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [open, settle, zoomAt])

  const down = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    try {
      // the stage keeps the finger even when it leaves the photo (or the screen's edge)
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    } catch {
      // a pointer the browser no longer knows: the gesture still works while it stays on the stage
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) {
      moved.current = false
      firstDown.current = { x: e.clientX, y: e.clientY }
    }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()] as [Point, Point]
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: view.current.s, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }
      moved.current = true
    }
  }

  const move = (e: React.PointerEvent) => {
    const before = pointers.current.get(e.pointerId)
    if (!before) return
    const now = { x: e.clientX, y: e.clientY }
    pointers.current.set(e.pointerId, now)
    // a tap that wanders more than a little is a drag, not a tap
    const start = firstDown.current
    if (!moved.current && start && Math.hypot(now.x - start.x, now.y - start.y) > 8) moved.current = true
    const v = view.current
    if (pointers.current.size >= 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()] as [Point, Point]
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      // a little give below the whole photo while pinching; it springs back on release
      const s = clamp((pinch.current.s * d) / pinch.current.d, MIN * 0.8, MAX * 1.15)
      const z = zoomAt(s, mid)
      // the two fingers moving together carry the photo along
      z.x += mid.x - pinch.current.mid.x
      z.y += mid.y - pinch.current.mid.y
      pinch.current = { d, s, mid }
      paint(z)
      return
    }
    if (pointers.current.size === 1 && v.s > 1) {
      const b = bounds(v.s)
      paint({ s: v.s, x: clamp(v.x + now.x - before.x, -b.x - 40, b.x + 40), y: clamp(v.y + now.y - before.y, -b.y - 40, b.y + 40) })
    }
  }

  const up = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    if (pointers.current.size > 0) return
    settle(view.current)
    if (moved.current || e.type === 'pointercancel') return
    // a tap: twice in a row zooms in or back; once on the dark around the photo puts it away
    const p = { x: e.clientX, y: e.clientY }
    const prev = lastTap.current
    if (prev && e.timeStamp - prev.t < 320 && Math.hypot(p.x - prev.p.x, p.y - prev.p.y) < 30) {
      lastTap.current = null
      if (closeTimer.current) clearTimeout(closeTimer.current)
      if (view.current.s > 1.05) settle({ s: 1, x: 0, y: 0 })
      else zoomTo(CLOSE_UP, p)
      return
    }
    lastTap.current = { t: e.timeStamp, p }
    // (the stage holds the pointer, so where the tap fell is read from the photo's box)
    const r = frame.current?.getBoundingClientRect()
    const onPhoto = r && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom
    if (!onPhoto && view.current.s <= 1.05) {
      // wait a moment: it may be the first half of a double tap
      if (closeTimer.current) clearTimeout(closeTimer.current)
      closeTimer.current = setTimeout(onClose, 330)
    }
  }
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === '+' || e.key === '=') zoomTo(view.current.s * STEP)
    else if (e.key === '-' || e.key === '_') zoomTo(view.current.s / STEP)
    else if (e.key === '0') settle({ s: 1, x: 0, y: 0 })
    else return
    e.preventDefault()
  }

  const percent = `${toFaDigits(Math.round(scale * 100))}٪`

  return (
    <dialog
      ref={dialog.ref}
      onCancel={dialog.onCancel}
      className={styles.zoom}
      aria-label={`عکس ${name}`}
      data-no-swipe=""
      data-photo-zoom=""
      onKeyDown={keys}
    >
      {open && (
        <>
          <div
            ref={stage}
            className={styles.zoomStage}
            data-zoomed={scale > 1.05 || undefined}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            <div ref={frame} className={styles.zoomFrame}>
              {placeholder && !loaded && <img className={styles.zoomPic} src={placeholder} alt="" aria-hidden="true" draggable={false} />}
              {src && (
                <img
                  className={styles.zoomPic}
                  data-on={loaded || undefined}
                  src={src}
                  alt={`عکس ${name}`}
                  draggable={false}
                  onLoad={() => setLoaded(true)}
                  ref={(img) => {
                    if (img?.complete && img.naturalWidth) setLoaded(true)
                  }}
                />
              )}
            </div>
          </div>

          <div className={styles.zoomTop}>
            <p className={styles.zoomName}>{name}</p>
            <button type="button" className={styles.zoomKey} onClick={onClose} aria-label="بستن عکس" autoFocus>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className={styles.zoomBar} role="group" aria-label="بزرگ‌نمایی عکس">
            <button type="button" className={styles.zoomKey} onClick={() => zoomTo(view.current.s / STEP)} disabled={scale <= MIN + 0.01} aria-label="کوچک‌تر">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 12h12" />
              </svg>
            </button>
            <button type="button" className={styles.zoomLevel} onClick={() => settle({ s: 1, x: 0, y: 0 })} disabled={scale <= MIN + 0.01} aria-label={`اندازه ${percent}، برگشت به کل عکس`}>
              {percent}
            </button>
            <button type="button" className={styles.zoomKey} onClick={() => zoomTo(view.current.s * STEP)} disabled={scale >= MAX - 0.01} aria-label="بزرگ‌تر">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 12h12M12 6v12" />
              </svg>
            </button>
          </div>
          <p className={styles.zoomHint} aria-hidden="true">
            {scale > 1.05 ? 'با یک انگشت جابه‌جا کن؛ دو بار بزن تا برگردد.' : 'با دو انگشت باز کن یا دو بار بزن تا نزدیک شود.'}
          </p>
        </>
      )}
    </dialog>
  )
}
