/*
 * Reads a drawing's ink box off the page's thread (src/modules/menu/inkCenter.ts): the file again
 * (from the browser's cache), decoded here and drawn small, its pixels. Answers { src, box }, or
 * { src, failed } when this browser cannot (no OffscreenCanvas): the page then reads it itself.
 * A plain file (not bundled), so the site's script-src 'self' lets it run. The box is read as
 * inkOf in src/modules/menu/inkBox.ts: keep the two the same.
 */
function inkOf(d, n) {
  let x0 = n
  let x1 = -1
  let y0 = n
  let y1 = -1
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (d[(y * n + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
  return x1 >= 0 ? { x0: (x0 / n) * 100, x1: ((x1 + 1) / n) * 100, y0: (y0 / n) * 100, y1: ((y1 + 1) / n) * 100 } : null
}

self.onmessage = async (e) => {
  const { src, n } = e.data
  try {
    // asked for as the page's <img> asks (the optimiser answers a plain request with a JPEG, which has no transparency)
    const file = await (await fetch(src, { headers: { Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8' } })).blob()
    if (!/^image\/(webp|avif|png|gif|svg)/.test(file.type)) throw new Error('no transparency')
    // decoded whole and shrunk by the canvas, exactly as the page did it, so every drawing stands where it stood
    const bm = await createImageBitmap(file)
    const g = new OffscreenCanvas(n, n).getContext('2d', { willReadFrequently: true })
    if (!g) throw new Error('no 2d')
    g.drawImage(bm, 0, 0, n, n)
    bm.close()
    self.postMessage({ src, box: inkOf(g.getImageData(0, 0, n, n).data, n) })
  } catch {
    self.postMessage({ src, failed: true })
  }
}
