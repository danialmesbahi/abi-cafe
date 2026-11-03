/** The box of a drawing's ink (in % of the picture) from a small copy's pixels: everything more than
 *  faintly opaque. Read the same way in inkCenter.ts's
 *  worker (public/ink-worker.js): keep the two the same. */
export type Fit = { x0: number; x1: number; y0: number; y1: number }

export function inkOf(d: Uint8ClampedArray, n: number): Fit | null {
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
  return x1 >= 0 ? { x0: (x0 / n) * 100, x1: ((x1 + 1) / n) * 100, y0: (y0 / n) * 100, y1: ((y1 + 1) / n) * 100 } : null
}
