import 'server-only'
import { headers } from 'next/headers'
import { ALT_URLS, SITE_URL } from '@/lib/site'

/** `wss://games.abicafe.com` seen from abicafe.ir becomes `wss://games.abicafe.ir`. */
export function twinAddress(url: string, from: string, to: string): string {
  const u = new URL(url)
  if (u.host === from || u.host.endsWith(`.${from}`)) u.host = u.host.slice(0, u.host.length - from.length) + to
  return u.toString().replace(/\/$/, '')
}

/**
 * The game server's address for the page being served. A page on abicafe.ir talks to its twin
 * (games.abicafe.ir, inside Iran, still up when the international link is cut); every other
 * page, also through the Germany bridge, to GAMES_PUBLIC_URL.
 */
export async function gamesUrl(): Promise<string | null> {
  const base = process.env.GAMES_PUBLIC_URL
  if (!base) return null
  const host = (await headers()).get('host')
  const twin = ALT_URLS.map((u) => new URL(u).host).find((h) => h === host)
  return twin ? twinAddress(base, new URL(SITE_URL).host, twin) : base
}
