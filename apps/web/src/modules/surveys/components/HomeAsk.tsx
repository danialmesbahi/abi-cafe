import { VOICE_LIMITS } from '@abi/contracts/constants'
import type { SiteSetting } from '@/payload-types'
import { Kicker } from '@/ui/Kicker'
import { isAskable } from '../handoff'
import type { PublicSurvey } from '../queries'
import { googleMapsReview, instagramDm } from '../ways'
import { WaysTable, type Way } from './WaysTable'
import styles from './waysTable.module.css'

/**
 * «نظرت را بگو» on the home page: the chosen survey's first question, asked right here, and a short
 * list of the other real ways to tell the café something (a voice, a direct message on Instagram,
 * a review on Google Maps). Renders nothing when there is no way at all.
 */
export async function HomeAsk({ survey, voices, site, titleId }: { survey?: PublicSurvey; voices: boolean; site: SiteSetting; titleId: string }) {
  const first = survey?.questions[0]
  const city = site.city || 'بوشهر'
  const review = googleMapsReview([site.mapUrl, ...(site.profiles ?? []).map((p) => p.url)], site.name || 'کافه آبی', city)
  const ways: Way[] = [
    ...(survey ? [{ key: 'survey' as const, surveyId: survey.id, slug: survey.slug, title: survey.title, count: survey.questions.length, first: first && isAskable(first) ? first : undefined }] : []),
    ...(voices ? [{ key: 'voice' as const, minutes: Math.round(VOICE_LIMITS.maxDurationMs / 60_000) }] : []),
    ...(site.instagram ? [instaWay(site.instagram, city)] : []),
    { key: 'map' as const, href: review, city },
  ]
  if (!ways.length) return null

  const head = (
    <header className={styles.head}>
      <Kicker>نظرت را بگو</Kicker>
      <h2 id={titleId} className={`display ${styles.title}`}>
        به آبی بگو
      </h2>
      <p className={styles.lede}>
        هر چه بگویی، بچه‌های پشت پیشخوان می‌خوانند یا می‌شنوند.
      </p>
    </header>
  )
  return <WaysTable ways={ways} head={head} />
}

/** Instagram: a direct message to the café, with its picture through our own origin (which falls back to the last saved copy). */
function instaWay(raw: string, city: string): Way {
  const handle = raw.replace(/^@/, '')
  return {
    key: 'insta',
    handle,
    city,
    href: instagramDm(handle),
    profile: `https://www.instagram.com/${encodeURIComponent(handle)}/`,
    avatar: '/api/public/instagram/avatar',
  }
}
