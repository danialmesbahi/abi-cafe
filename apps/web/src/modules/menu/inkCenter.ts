/**
 * Every drawing stands in the middle of its card and on the same line, whatever the empty paper
 * around it in its file (a cup's handle, a saucer drawn off to one side): once the picture has
 * loaded, the box of its ink is read from a small copy and the picture is moved by the difference
 * (`translate` in % of its own size, so it holds at every width). Read once per file.
 *
 * `middle` (the menu's cards): the ink in the middle both ways, and grown until it fills its frame
 * (at most a third larger), so every drawing reads at the same size whatever paper its file left
 * around it. The picture's transform-origin must then be its centre.
 */
import { inkOf, type Fit } from './inkBox'

const N = 64
const seen = new Map<string, Fit | null>()
const reading = new Map<string, Promise<Fit | null>>()

/* What was read stays for the next visit too (the menu's hundred drawings are never read twice on
   one phone); a new picture has a new address, so nothing goes stale. */
const KEPT = 'abi-ink-v1'
let kept: Record<string, Fit | null> | null = null
function keptBoxes() {
  if (kept) return kept
  try {
    kept = JSON.parse(localStorage.getItem(KEPT) ?? '{}') as Record<string, Fit | null>
  } catch {
    kept = {}
  }
  return kept
}
let saving = 0
function keep(src: string, box: Fit | null) {
  const all = keptBoxes()
  all[src] = box
  if (saving) return
  saving = window.setTimeout(() => {
    saving = 0
    try {
      const keys = Object.keys(all)
      // a few hundred at most: the oldest go first
      for (const k of keys.slice(0, Math.max(0, keys.length - 400))) delete all[k]
      localStorage.setItem(KEPT, JSON.stringify(all))
    } catch {
      /* private window or full: read again next time */
    }
  }, 1500)
}

function boxOf(src: CanvasImageSource): Fit | null {
  const c = document.createElement('canvas')
  c.width = c.height = N
  const g = c.getContext('2d', { willReadFrequently: true })
  if (!g) return null
  g.drawImage(src, 0, 0, N, N)
  return inkOf(g.getImageData(0, 0, N, N).data, N)
}

/* The picture is read off the page's thread, in a worker of its own (public/ink-worker.js): drawing it
   into a canvas here decoded it again on the main thread, for every drawing that landed while the
   menu was being scrolled, and the scroll stuttered. Without a worker (or if it cannot read the
   file) it is read here as before. */
let worker: Worker | null | undefined
const waiting = new Map<string, (box: Fit | null | undefined) => void>()
function inkWorker() {
  if (worker !== undefined) return worker
  worker = null
  if (typeof OffscreenCanvas !== 'function') return worker
  try {
    worker = new Worker('/ink-worker.js')
    worker.onmessage = (e: MessageEvent<{ src: string; box?: Fit | null; failed?: boolean }>) => {
      const done = waiting.get(e.data.src)
      waiting.delete(e.data.src)
      done?.(e.data.failed ? undefined : (e.data.box ?? null))
    }
    worker.onerror = () => {
      worker = null
      for (const done of waiting.values()) done(undefined)
      waiting.clear()
    }
  } catch {
    worker = null
  }
  return worker
}
function inWorker(src: string): Promise<Fit | null | undefined> {
  const w = inkWorker()
  if (!w) return Promise.resolve(undefined)
  return new Promise((done) => {
    waiting.set(src, done)
    w.postMessage({ src, n: N })
  })
}

function inkBox(img: HTMLImageElement, src: string): Promise<Fit | null> {
  const known = reading.get(src)
  if (known) return known
  const p = inWorker(src)
    .then((box) => (box === undefined ? boxOf(img) : box))
    .catch(() => null)
    .then((box) => {
      seen.set(src, box)
      keep(src, box)
      return box
    })
  reading.set(src, p)
  return p
}

function place(img: HTMLImageElement, b: Fit | null, opts?: { middle?: boolean }) {
  if (!b) return
  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v))
  if (opts?.middle) {
    const s = Math.max(1, Math.min(1.34, 92 / Math.max(b.x1 - b.x0, b.y1 - b.y0)))
    // grown about the centre, so the ink's middle moves by s times its distance from it
    const dx = clamp((50 - (b.x0 + b.x1) / 2) * s, 16)
    const dy = clamp((50 - (b.y0 + b.y1) / 2) * s, 16)
    img.style.scale = s.toFixed(3)
    img.style.translate = `${dx.toFixed(1)}% ${dy.toFixed(1)}%`
    return
  }
  // the ink's middle to the picture's middle; its lowest ink down to the picture's foot
  img.style.translate = `${clamp(50 - (b.x0 + b.x1) / 2, 12).toFixed(1)}% ${clamp(100 - b.y1, 12).toFixed(1)}%`
}

export function centerInk(img: HTMLImageElement, opts?: { middle?: boolean }) {
  const src = img.currentSrc || img.src
  if (!src) return
  // read before (on this visit or an earlier one): placed at once, before the picture is shown
  if (seen.has(src)) return place(img, seen.get(src)!, opts)
  const all = keptBoxes()
  if (src in all) {
    seen.set(src, all[src]!)
    return place(img, all[src]!, opts)
  }
  // a first read lands a moment later, while the picture is still fading in
  void inkBox(img, src).then((b) => (img.currentSrc || img.src) === src && place(img, b, opts))
}
