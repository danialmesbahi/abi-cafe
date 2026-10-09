/**
 * Every drawing stands in the middle of its card and on the same line, whatever the empty paper
 * around it in its file (a cup's handle, a saucer drawn off to one side): once the picture has
 * loaded, the box of its ink is read from a small copy and the picture is moved by the difference
 * (`translate` in % of its own size, so it holds at every width). Read once per file.
 */
const seen = new Map<string, [number, number]>()

export function centerInk(img: HTMLImageElement) {
  const src = img.currentSrc || img.src
  let shift = seen.get(src)
  if (!shift) {
    try {
      const n = 64
      const c = document.createElement('canvas')
      c.width = c.height = n
      const g = c.getContext('2d', { willReadFrequently: true })
      if (!g) return
      g.drawImage(img, 0, 0, n, n)
      const d = g.getImageData(0, 0, n, n).data
      let x0 = n
      let x1 = -1
      let y1 = -1
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++)
          if (d[(y * n + x) * 4 + 3]! > 24) {
            if (x < x0) x0 = x
            if (x > x1) x1 = x
            if (y > y1) y1 = y
          }
      if (x1 < 0) return
      const clamp = (v: number) => Math.max(-12, Math.min(12, v))
      // the ink's middle to the picture's middle; its lowest ink down to the picture's foot
      shift = [clamp(50 - ((x0 + x1 + 1) / 2 / n) * 100), clamp(100 - ((y1 + 1) / n) * 100)]
    } catch {
      return
    }
    seen.set(src, shift)
  }
  img.style.translate = `${shift[0].toFixed(1)}% ${shift[1].toFixed(1)}%`
}
