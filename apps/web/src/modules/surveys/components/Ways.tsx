/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { VOICE_LIMITS } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import type { SiteSetting } from '@/payload-types'
import { Icon } from '@/ui/Icon'
import { googleMapsReview, instagramDm } from '../ways'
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

/** The list of them, each row one link: on paper (the home page) or on the water (`/surveys`). */
export function Ways({ ways, title, label }: { ways: Way[]; title?: string; label: string }) {
  if (!ways.length) return null
  return (
    <nav className={s.ways} aria-label={label}>
      {title && <p className={s.head}>{title}</p>}
      <ul className={s.list}>
        {ways.map((w) => (
          <li key={w.key}>
            <WayRow way={w} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

function WayRow({ way }: { way: Way }) {
  const row = (icon: ReactNode, title: string, fact: ReactNode, tone?: 'red') => (
    <>
      <span className={s.icon} data-tone={tone} aria-hidden="true">
        {icon}
      </span>
      <span className={s.words}>
        <span className={s.title}>{title}</span>
        <span className={s.fact}>{fact}</span>
      </span>
      <span className={`arrow arrow--fwd ${s.go}`} aria-hidden="true" />
    </>
  )
  switch (way.key) {
    case 'voice':
      return (
        <Link href="/voices/record" className={s.row}>
          {row(<Icon name="mic" />, 'با صدای خودت بگو', `تا ${toFaDigits(way.minutes)} دقیقه • روی تلفن قرمز`, 'red')}
        </Link>
      )
    case 'insta':
      return (
        <a href={way.href} className={s.row} rel="noopener" target="_blank">
          {/* the café's picture through our own origin, which falls back to the last saved copy */}
          {row(
            <img src="/api/public/instagram/avatar" alt="" width={96} height={96} loading="lazy" decoding="async" />,
            'در دایرکت اینستاگرام بپرس',
            <span className="latin" dir="ltr">
              @{way.handle}
            </span>,
          )}
        </a>
      )
    case 'map':
      return (
        <a href={way.href} className={s.row} rel="noopener" target="_blank">
          {row(<Icon name="star" stroke={1.8} />, 'در گوگل مپ نظر بنویس', `تا کافه‌گردهای ${way.city} هم ما را پیدا کنند`)}
        </a>
      )
  }
}
