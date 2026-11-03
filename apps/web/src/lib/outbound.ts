import 'server-only'
import { fetch as undiciFetch, ProxyAgent, Socks5ProxyAgent, type Dispatcher } from 'undici'

/**
 * Requests to sites Iran filters (Instagram). The live server sits in Iran and cannot reach them
 * directly, so when `INSTAGRAM_PROXY` is set the request leaves through that proxy: on the server
 * `socks5://bridge-exit:1080`, the Germany bridge's SOCKS exit (docs/demo-server-fa.md →
 * «اینستاگرام از راه پل»); on a developer's PC their own VPN's local proxy, e.g. `http://127.0.0.1:10808`.
 * Without it, a plain fetch. Callers keep their own timeouts; nothing here retries.
 *
 * `next.revalidate` keeps working: without a proxy it goes to Next's data cache as usual; through a
 * proxy (Next's cache cannot see that fetch) a good answer is kept in memory for as long.
 */

type Init = { headers?: Record<string, string>; signal?: AbortSignal; next?: { revalidate?: number; tags?: string[] } }

let agent: Dispatcher | null | undefined

function proxyAgent(): Dispatcher | null {
  if (agent !== undefined) return agent
  const url = process.env.INSTAGRAM_PROXY?.trim()
  agent = null
  if (!url) return agent
  try {
    agent = /^socks5?:/i.test(url) ? new Socks5ProxyAgent(url) : new ProxyAgent(url)
  } catch {
    console.warn('[outbound] INSTAGRAM_PROXY is not a usable proxy URL; fetching directly')
  }
  return agent
}

const kept = new Map<string, { until: number; status: number; type: string; body: ArrayBuffer }>()

export async function outboundFetch(url: string, init: Init = {}): Promise<Response> {
  const dispatcher = proxyAgent()
  if (!dispatcher) return fetch(url, init.next ? init : { ...init, cache: 'no-store' })

  const keep = init.next?.revalidate ?? 0
  const hit = keep > 0 ? kept.get(url) : undefined
  if (hit && hit.until > Date.now()) return new Response(hit.body.slice(0), { status: hit.status, headers: { 'content-type': hit.type } })

  const res = await undiciFetch(url, { headers: init.headers, signal: init.signal, dispatcher })
  const type = res.headers.get('content-type') ?? ''
  const body = await res.arrayBuffer()
  if (keep > 0 && res.ok) {
    if (kept.size > 200) kept.clear()
    kept.set(url, { until: Date.now() + keep * 1000, status: res.status, type, body })
  }
  return new Response(body.slice(0), { status: res.status, headers: { 'content-type': type } })
}
