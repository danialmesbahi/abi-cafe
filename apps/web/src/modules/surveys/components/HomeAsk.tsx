import type { SiteSetting } from '@/payload-types'
import { Kicker } from '@/ui/Kicker'
import { askFacts } from '../askTime'
import { isAskable } from '../handoff'
import type { PublicSurvey } from '../queries'
import { FirstAsk } from './FirstAsk'
import { seaTones, underwater, Water, Waterline } from './Sea'
import { Ways, waysOf } from './Ways'
import styles from './homeAsk.module.css'

/**
 * «به آبی بگو» on the home page: a patch of the surveys' sea with the lenj on its edge. The chosen
 * survey's first question is asked right in the water (FirstAsk); its answer is the dive's first
 * step. Beside it (under it on a phone) the other real ways to tell the café something. With no
 * open survey only the head and the ways remain.
 */
export function HomeAsk({ survey, voices, site, titleId }: { survey?: PublicSurvey; voices: boolean; site: SiteSetting; titleId: string }) {
  const first = survey?.questions[0]
  return (
    <div className={styles.ask} data-survey={survey ? '' : undefined}>
      <header className={styles.head}>
        <Kicker>نظرت را بگو</Kicker>
        <h2 id={titleId} className={`display ${styles.title}`}>
          به آبی بگو
        </h2>
        <p className={styles.lede}>هر چه بگویی، بچه‌های پشت پیشخوان می‌خوانند یا می‌شنوند.</p>
      </header>
      {survey && (
        <div className={`${seaTones} ${styles.cove}`}>
          <Waterline className={styles.edge} />
          <section className={`${underwater} ${styles.water}`} aria-labelledby="way-survey-q">
            <Water still />
            <h3 id="way-survey-q" className={`display ${styles.prompt}`}>
              {first && isAskable(first) ? first.prompt : survey.title}
            </h3>
            <FirstAsk surveyId={survey.id} slug={survey.slug} count={survey.questions.length} facts={askFacts(survey.questions)} question={first && isAskable(first) ? first : undefined} promptId="way-survey-q" />
          </section>
        </div>
      )}
      <div className={styles.ways}>
        <Ways ways={waysOf(site, voices)} title={survey ? 'یا از راه دیگری بگو' : undefined} label={survey ? 'راه‌های دیگر گفتن' : 'راه‌های گفتن'} />
      </div>
    </div>
  )
}
