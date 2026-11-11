import { VOICE_LIMITS } from '@abi/contracts/constants'
import type { SiteSetting } from '@/payload-types'
import { getInstagramProfile } from '@/modules/site/instagram'
import { isAskable } from '../handoff'
import { getTallies, isJarQuestion } from '../tally'
import type { PublicSurvey } from '../queries'
import { googleMapsReview, instagramDm } from '../ways'
import { WaysTable, type Way } from './WaysTable'
import styles from './waysTable.module.css'

/**
 * «نظرت را بگو» on the home page: the café's counter with every real way to tell it something:
 * the chosen survey's first question as jars (a bean in the guest's jar, then where everyone
 * stands), the red phone for a voice, and on the counter's tiles a direct message on Instagram and
 * a review on Google Maps. Renders nothing when there is no way at all.
 */
export async function HomeAsk({ survey, voices, site, titleId }: { survey?: PublicSurvey; voices: boolean; site: SiteSetting; titleId: string }) {
  const first = survey?.questions[0]
  const city = site.city || 'بوشهر'
  const review = googleMapsReview([site.mapUrl, ...(site.profiles ?? []).map((p) => p.url)], site.name || 'کافه آبی', city)
  const tally = survey && first && isJarQuestion(first) ? ((await getTallies(survey.id, [first]))[first.id] ?? null) : null
  const ways: Way[] = [
    ...(survey ? [{ key: 'survey' as const, surveyId: survey.id, slug: survey.slug, title: survey.title, count: survey.questions.length, first: first && isAskable(first) ? first : undefined, tally }] : []),
    ...(voices ? [{ key: 'voice' as const, minutes: Math.round(VOICE_LIMITS.maxDurationMs / 60_000) }] : []),
    { key: 'map' as const, href: review, city },
    ...(site.instagram ? [await instaWay(site.instagram, city)] : []),
  ]
  if (!ways.length) return null

  const head = (
    <header className={styles.head}>
      <p className="kicker">نظرت را بگو</p>
      <h2 id={titleId} className={`display ${styles.title}`}>
        به آبی بگو
      </h2>
      <p className={styles.lede}>
        هر چه بگویی، بچه‌های پشت پیشخوان می‌خوانند یا می‌شنوند.{' '}
        {survey && voices ? 'با یک دانه قهوه شروع کن، یا گوشی را بردار.' : survey ? 'با یک دانه قهوه شروع کن.' : voices ? 'گوشی را بردار.' : ''}
      </p>
    </header>
  )
  return <WaysTable ways={ways} head={head} />
}

/**
 * Instagram as the café's real profile: its picture (always through our own origin, which falls back
 * to the last saved copy) and its display name as Instagram has it, else the one it had when saved.
 */
async function instaWay(raw: string, city: string): Promise<Way> {
  const profile = await getInstagramProfile(raw)
  const handle = raw.replace(/^@/, '')
  return {
    key: 'insta',
    handle,
    city,
    href: instagramDm(handle),
    profile: `https://www.instagram.com/${encodeURIComponent(handle)}/`,
    name: profile?.name ?? 'کافه آبی بوشهر',
    avatar: '/api/public/instagram/avatar',
    // the counts only when Instagram answered: never a stale or made-up number
    posts: profile?.posts,
    followers: profile?.followers,
    following: profile?.following,
  }
}
