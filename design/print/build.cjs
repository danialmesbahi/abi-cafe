// Renders the print pieces to PDF (for the printer) and PNG (to look at).
// node design/print/build.cjs   (uses the repo's Playwright)
const { chromium } = require('playwright')
const path = require('path')
const PIECES = [
  { file: 'table-card.html', w: 105, h: 148 },
  { file: 'poster.html', w: 297, h: 420 },
]
;(async () => {
  const b = await chromium.launch()
  for (const p of PIECES.filter((x) => require('fs').existsSync(path.join(__dirname, x.file)))) {
    const mm = 96 / 25.4
    const page = await b.newPage({ viewport: { width: Math.round(p.w * mm), height: Math.round(p.h * mm) }, deviceScaleFactor: p.w > 200 ? 3 : 6 })
    await page.goto('file://' + path.join(__dirname, p.file))
    await page.evaluate(() => document.fonts.ready)
    const base = path.join(__dirname, 'out', p.file.replace('.html', ''))
    await page.pdf({ path: base + '.pdf', width: p.w + 'mm', height: p.h + 'mm', printBackground: true })
    const faces = await page.$$('.face')
    for (let i = 0; i < faces.length; i++) await faces[i].screenshot({ path: `${base}-${i + 1}.png` })
    await page.close()
  }
  await b.close()
})()
