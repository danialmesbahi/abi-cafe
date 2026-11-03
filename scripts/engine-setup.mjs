#!/usr/bin/env node
// «موتورخانه»: make the second-code secret for the developer's panel (/counter/engine).
//   node scripts/engine-setup.mjs
// Prints a QR code to scan with an authenticator app (Google Authenticator, Aegis, 1Password…)
// and the two lines to put in the server's env (apps/web/.env locally, infra/server/.env online).
// Run it in your own terminal: the secret is shown once and nowhere else. A new run makes a new
// secret (and closes any panel session made with the old one).
import { randomBytes } from 'node:crypto'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
const bytes = randomBytes(20)
let bits = 0
let value = 0
let secret = ''
for (const b of bytes) {
  value = (value << 8) | b
  bits += 8
  while (bits >= 5) {
    secret += ABC[(value >>> (bits - 5)) & 31]
    bits -= 5
  }
}
if (bits > 0) secret += ABC[(value << (5 - bits)) & 31]

const owner = process.argv[2] || '<your-counter-username>'
const uri = `otpauth://totp/${encodeURIComponent('Cafe Abi:engine')}?secret=${secret}&issuer=${encodeURIComponent('Cafe Abi')}&algorithm=SHA1&digits=6&period=30`

try {
  const QR = require('qrcode')
  console.log(await QR.toString(uri, { type: 'terminal', small: true }))
} catch {
  console.log('(no qrcode package here: add the secret by hand in the app)')
}
console.log('Scan the code above, then put these two lines in the env and restart the site:\n')
console.log(`ENGINE_OWNER=${owner}`)
console.log(`ENGINE_TOTP_SECRET=${secret}`)
console.log('\nThe panel: /counter/engine (signed in to the counter as that person).')
