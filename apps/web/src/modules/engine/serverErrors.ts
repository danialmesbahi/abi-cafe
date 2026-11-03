import { getPayload } from 'payload'
import config from '@payload-config'

/** At most this many server errors a minute are written (a broken page under load stays one story). */
const PER_MINUTE = 20
const G = globalThis as typeof globalThis & { __abiServerErrors?: { minute: number; count: number } }

export async function recordServerError(err: unknown, path: string, kind: string) {
  const minute = Math.floor(Date.now() / 60_000)
  const w = G.__abiServerErrors?.minute === minute ? G.__abiServerErrors : { minute, count: 0 }
  G.__abiServerErrors = w
  if (++w.count > PER_MINUTE) return
  const msg = (err instanceof Error ? err.message : String(err)).slice(0, 200)
  const digest = typeof err === 'object' && err && 'digest' in err ? String((err as { digest: unknown }).digest).slice(0, 60) : ''
  const payload = await getPayload({ config })
  await payload.create({
    collection: 'analytics-events',
    overrideAccess: true,
    data: { name: 'server_error', path: path.split('?')[0].slice(0, 300), sid: 'server', props: { msg, digest, kind } },
  })
}
