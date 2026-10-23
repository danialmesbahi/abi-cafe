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
type Fit = { x0: number; x1: number; y0: number; y1: number }
const seen = new Map<string, Fit | null>()

function inkBox(img: HTMLImageElement): Fit | null {
  const src = img.currentSrc || img.src
  if (seen.has(src)) return seen.get(src)!
  let box: Fit | null = null
  try {
    const n = 64
    const c = document.createElement('canvas')
    c.width = c.height = n
    const g = c.getContext('2d', { willReadFrequently: true })
    if (!g) return null
    g.drawImage(img, 0, 0, n, n)
    const d = g.getImageData(0, 0, n, n).data
    let x0 = n
    let x1 = -1
    let y0 = n
    let y1 = -1
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++)
        if (d[(y * n + x) * 4 + 3]! > 24) {
          if (x < x0) x0 = x
          if (x > x1) x1 = x
          if (y < y0) y0 = y
          if (y > y1) y1 = y
        }
    // in % of the picture
    if (x1 >= 0) box = { x0: (x0 / n) * 100, x1: ((x1 + 1) / n) * 100, y0: (y0 / n) * 100, y1: ((y1 + 1) / n) * 100 }
  } catch {
    return null
  }
  seen.set(src, box)
  return box
}

export function centerInk(img: HTMLImageElement, opts?: { middle?: boolean }) {
  const b = inkBox(img)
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
