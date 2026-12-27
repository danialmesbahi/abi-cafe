import type { SiteSetting } from '@/payload-types'
import type { Daypart } from '@/modules/site/daypart'
import { askFacts } from '../askTime'
import { isAskable } from '../handoff'
import type { PublicSurvey } from '../queries'
import { FirstAsk } from './FirstAsk'
import { SeaPicture, Shore } from './Sea'
import { Ways, waysOf } from './Ways'
import styles from './homeAsk.module.css'

/**
 * «به آبی بگو» on the home page: the hero's harbour once more, this time from the water. The section is one
 * picture across the whole page: the words in the sky over the old town, the lenj on the water's edge, and
 * under it, among the fish and the reef, the chosen survey's first question (FirstAsk); its answer is the
 * dive's first step. Beside it (under it on a phone) the other real ways to tell the café something.
 * With no open survey only the sky and the ways remain.
 */
export function HomeAsk({ survey, voices, site, titleId, initialPart }: { survey?: PublicSurvey; voices: boolean; site: SiteSetting; titleId: string; initialPart: Daypart }) {
  const first = survey?.questions[0]
  const ask = first && isAskable(first) ? first : undefined
  return (
    <SeaPicture initialPart={initialPart}>
      <Shore
        sky={
          <>
            <h2 id={titleId} className={`display ${styles.title}`}>
              به آبی بگو
            </h2>
            <p className={styles.lede}>هر چه بگویی، بچه‌های پشت پیشخوان می‌خوانند یا می‌شنوند.</p>
          </>
        }
      >
        <div className={styles.water} data-survey={survey ? '' : undefined}>
          {survey && (
            <section className={styles.ask} aria-labelledby="way-survey-q">
              <h3 id="way-survey-q" className={`display ${styles.prompt}`}>
                {ask ? ask.prompt : survey.title}
              </h3>
              <FirstAsk surveyId={survey.id} slug={survey.slug} count={survey.questions.length} facts={askFacts(survey.questions)} question={ask} promptId="way-survey-q" />
            </section>
          )}
          <div className={styles.ways}>
            <Ways ways={waysOf(site, voices)} title={survey ? 'یا از راه دیگری بگو' : undefined} label={survey ? 'راه‌های دیگر گفتن' : 'راه‌های گفتن'} />
          </div>
        </div>
      </Shore>
    </SeaPicture>
  )
}
