/* Plain module (no 'use client'): the shell reads it on the server, the panel on the client. */

/** Now, behind the counter in Bushehr: the hour as the window shows it. */
export interface Now {
  time: string
  date: string
  part: 'dawn' | 'day' | 'dusk' | 'night'
}

export function nowInTehran(d = new Date()): Now {
  const tz = 'Asia/Tehran'
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: tz }).format(d))
  return {
    time: new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }).format(d),
    date: new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz }).format(d),
    part: h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night',
  }
}

/** The cookie that remembers, per device, that the side panel was folded to its marks. */
export const SLIM_COOKIE = 'counter_rail_slim'

/**
 * Spread onto a `next/link` in the staff space: pointing at a link (or touching it) fetches its
 * whole page ahead, so the press lands on a ready page. (Next's own prop; its route types omit it.)
 */
export const onHover = { unstable_dynamicOnHover: true } as {}
