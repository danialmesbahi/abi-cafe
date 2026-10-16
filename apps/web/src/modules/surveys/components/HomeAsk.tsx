import { VOICE_LIMITS } from '@abi/contracts/constants'
import type { SiteSetting } from '@/payload-types'
import { isAskable } from '../handoff'
import type { PublicSurvey } from '../queries'
import { instagramDm, mapPlaces } from '../ways'
import { FeedbackBox, type Way } from './FeedbackBox'
import styles from './feedbackBox.module.css'

/**
 * «نظرت را بگو» on the home page: «صندوق نظر آبی», the suggestion box every Iranian shop has on
 * its wall, in the café's cobalt. A slip for each real way to tell the café something: the
 * chosen survey (its first question answered in place), a voice, a few lines on the maps, a
 * direct message. Renders nothing when there is no way at all.
 */
export function HomeAsk({ survey, voices, site, titleId }: { survey?: PublicSurvey; voices: boolean; site: SiteSetting; titleId: string }) {
  const first = survey?.questions[0]
  const places = mapPlaces([site.mapUrl, ...(site.profiles ?? []).map((p) => p.url)])
  const ways: Way[] = [
    ...(survey ? [{ key: 'survey' as const, surveyId: survey.id, slug: survey.slug, title: survey.title, count: survey.questions.length, first: first && isAskable(first) ? first : undefined }] : []),
    ...(voices ? [{ key: 'voice' as const, minutes: Math.round(VOICE_LIMITS.maxDurationMs / 60_000) }] : []),
    ...(places.length ? [{ key: 'map' as const, places, city: site.city || 'بوشهر' }] : []),
    ...(site.instagram ? [{ key: 'insta' as const, handle: site.instagram.replace(/^@/, ''), href: instagramDm(site.instagram) }] : []),
  ]
  if (!ways.length) return null

  const head = (
    <header className={styles.head}>
      <p className="kicker">نظرت را بگو</p>
      <h2 id={titleId} className={`display ${styles.title}`}>
        صندوق نظر آبی
      </h2>
      <p className={styles.lede}>از هر راهی که راحتی بگو؛ یک برگه از صندوق بکش.</p>
    </header>
  )
  return <FeedbackBox ways={ways} titleId={titleId} head={head} />
}
