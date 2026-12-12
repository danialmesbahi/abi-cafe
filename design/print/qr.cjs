// Writes the QR codes the print pieces use (no network): Google review for the café.
const QR = require('qrcode'), fs = require('fs')
const REVIEW = 'https://search.google.com/local/writereview?placeid=ChIJa38ELwBJtD8R3iuOaMOJqDc'
QR.toString(REVIEW, { type: 'svg', errorCorrectionLevel: 'H', margin: 0, color: { dark: '#1b2563', light: '#0000' } }).then((s) => fs.writeFileSync(__dirname + '/qr-review.svg', s))
