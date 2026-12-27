/* eslint-disable @next/next/no-img-element */
import { VOICE_LIMITS } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import type { SiteSetting } from '@/payload-types'
import { Icon } from '@/ui/Icon'
import { NavList, NavRow } from '@/ui/NavList'
import { googleMapsReview, instagramDm } from '../ways'
import { onPaper } from './water'
import s from './ways.module.css'

export type Way = { key: 'voice'; minutes: number } | { key: 'map'; href: string; city: string } | { key: 'insta'; handle: string; href: string }

/**
 * The other real ways to tell the café something: a voice (while voices are on), a direct message
 * on Instagram, a review on Google Maps (its page from «سر در», else a search).
 */
export function waysOf(site: SiteSetting, voices: boolean): Way[] {
  const city = site.city || 'بوشهر'
  const handle = site.instagram?.replace(/^@/, '')
  return [
    ...(voices ? [{ key: 'voice' as const, minutes: Math.round(VOICE_LIMITS.maxDurationMs / 60_000) }] : []),
    ...(handle ? [{ key: 'insta' as const, handle, href: instagramDm(handle) }] : []),
    { key: 'map' as const, href: googleMapsReview([site.mapUrl, ...(site.profiles ?? []).map((p) => p.url)], site.name || 'کافه آبی', city), city },
  ]
}

/** The list of them, on the site's own card (ui/NavList), wherever in the water it hangs. */
export function Ways({ ways, title, label }: { ways: Way[]; title?: string; label: string }) {
  if (!ways.length) return null
  return (
    <div className={s.ways}>
      {title && <p className={s.head}>{title}</p>}
      <NavList label={label} className={onPaper}>
        {ways.map((w) => (
          <WayRow key={w.key} way={w} />
        ))}
      </NavList>
    </div>
  )
}

function WayRow({ way }: { way: Way }) {
  switch (way.key) {
    case 'voice':
      return <NavRow href="/voices/record" art={<Icon name="mic" size={22} className={s.red} />} name="با صدای خودت بگو" note={`تا ${toFaDigits(way.minutes)} دقیقه • روی تلفن قرمز`} />
    case 'insta':
      return (
        <NavRow
          href={way.href}
          // the café's picture through our own origin, which falls back to the last saved copy
          art={<img className={s.face} src="/api/public/instagram/avatar" alt="" width={96} height={96} loading="lazy" decoding="async" />}
          name="در دایرکت اینستاگرام بپرس"
          note={
            <span className="latin" dir="ltr">
              @{way.handle}
            </span>
          }
        />
      )
    case 'map':
      return <NavRow href={way.href} art={<Icon name="star" size={22} stroke={1.9} />} name="در گوگل مپ نظر بنویس" note={`تا کافه‌گردهای ${way.city} هم ما را پیدا کنند`} />
  }
}
