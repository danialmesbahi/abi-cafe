import { VOICE_LIMITS } from '@abi/contracts/constants'
import type { SiteSetting } from '@/payload-types'
import { isAskable } from '../handoff'
import type { PublicSurvey } from '../queries'
import { googleMapsReview, instagramDm } from '../ways'
import { WaysTable, type Way } from './WaysTable'
import styles from './waysTable.module.css'

/**
 * «نظرت را بگو» on the home page: a tile for each real way to tell the café something, the
 * chosen survey (its first question answered in place), a voice, a review on Google Maps, a
 * direct message on Instagram. Renders nothing when there is no way at all.
 */
export function HomeAsk({ survey, voices, site, titleId }: { survey?: PublicSurvey; voices: boolean; site: SiteSetting; titleId: string }) {
  const first = survey?.questions[0]
  const city = site.city || 'بوشهر'
  const review = googleMapsReview([site.mapUrl, ...(site.profiles ?? []).map((p) => p.url)], site.name || 'کافه آبی', city)
  const ways: Way[] = [
    ...(survey ? [{ key: 'survey' as const, surveyId: survey.id, slug: survey.slug, title: survey.title, count: survey.questions.length, first: first && isAskable(first) ? first : undefined, then: survey.questions.slice(1, 4).map((q) => q.prompt).filter(Boolean) }] : []),
    ...(voices ? [{ key: 'voice' as const, minutes: Math.round(VOICE_LIMITS.maxDurationMs / 60_000) }] : []),
    { key: 'map' as const, href: review, city },
    ...(site.instagram ? [{ key: 'insta' as const, handle: site.instagram.replace(/^@/, ''), href: instagramDm(site.instagram) }] : []),
  ]
  if (!ways.length) return null

  const head = (
    <header className={styles.head}>
      <p className="kicker">نظرت را بگو</p>
      <h2 id={titleId} className={`display ${styles.title}`}>
        به آبی بگو
      </h2>
      <p className={styles.lede}>هر چه بگویی، بچه‌های پشت پیشخوان می‌خوانند یا می‌شنوند. راهی را انتخاب کن که به حرفت می‌خورد.</p>
    </header>
  )
  return <WaysTable ways={ways} head={head} />
}
