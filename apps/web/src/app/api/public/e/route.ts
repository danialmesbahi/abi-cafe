import { analyticsBatchSchema } from '@abi/contracts'
import { getPayloadClient } from '@/lib/payload'
import { ipHash, rateLimit, sameOrigin } from '@/lib/security'
import { attribute, tableStates } from '@/modules/tables/codes'

export const dynamic = 'force-dynamic'

const deviceOf = (ua: string): 'mobile' | 'tablet' | 'desktop' =>
  /iPad|Tablet|Nexus 7|SM-T/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop'

const BOT = /bot|crawler|spider|crawling|preview|headless|lighthouse/i

/** POST /api/public/e → batch of first-party analytics events. Always answers 204. */
export async function POST(req: Request) {
  const done = new Response(null, { status: 204 })
  if (!sameOrigin(req.headers)) return done
  const ua = req.headers.get('user-agent') ?? ''
  if (BOT.test(ua)) return done
  if (!rateLimit(`e:${ipHash(req.headers)}`, 120, 60_000).ok) return done

  let body: unknown
  try {
    body = JSON.parse(await req.text())
  } catch {
    return done
  }
  const parsed = analyticsBatchSchema.safeParse(body)
  if (!parsed.success) return done

  const payload = await getPayloadClient()
  const device = deviceOf(ua)
  // a table switched off in «میزها و QR» still opens the menu, but its visits are no longer its own
  const states = await tableStates().catch(() => new Map())
  await Promise.all(
    // server errors are written by the server itself (instrumentation.ts), never taken from a browser
    parsed.data.events
      .filter((e) => e.name !== 'server_error')
      .map((raw) => attribute(raw, states))
      .map((e) =>
        payload
          .create({
            collection: 'analytics-events',
            overrideAccess: true,
            data: { name: e.name, path: e.path, sid: e.sid, source: e.source, ref: e.ref, props: e.props ?? {}, device },
          })
          .catch(() => undefined),
      ),
  )
  return done
}
