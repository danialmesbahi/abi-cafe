import type { Metadata } from 'next'
import { og } from '@/lib/seo'
import { offSections } from '@/modules/engine/server'
import { getSiteSettings } from '@/modules/site/queries'
import { Shore, Water } from '@/modules/surveys/components/Sea'
import sea from '@/modules/surveys/components/sea.module.css'
import styles from '@/modules/surveys/components/survey.module.css'
import { SurveyDoors } from '@/modules/surveys/components/SurveyDoors'
import { Ways, waysOf } from '@/modules/surveys/components/Ways'
import { askFacts } from '@/modules/surveys/askTime'
import { getOpenSurveys } from '@/modules/surveys/queries'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'نظر بده',
  description: 'نظرسنجی‌های کوتاه کافه آبی و راه‌های دیگر برای گفتن نظرت به ما.',
  alternates: { canonical: '/surveys' },
  openGraph: og('/surveys'),
}

/** «نظر بده»: the surface of the surveys' sea. Every open survey is a way down; beside them the other ways to tell the café something. */
export default async function SurveysPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [surveys, site, off] = await Promise.all([getOpenSurveys(), getSiteSettings(locale), offSections()])
  return (
    <div className={sea.scene}>
      <Water />
      <Shore
        sky={
          <>
            <h1 className={`display ${styles.title}`}>به آبی بگو</h1>
            <p className={styles.lede}>هر چه بگویی، بچه‌های پشت پیشخوان می‌خوانند یا می‌شنوند.</p>
          </>
        }
      >
        <div className={styles.offer} data-both={surveys.length ? '' : undefined}>
          <SurveyDoors surveys={surveys.map((s) => ({ id: s.id, slug: s.slug, title: s.title, facts: askFacts(s.questions) }))} />
          <Ways ways={waysOf(site, !off.includes('voices'))} title={surveys.length ? 'یا از راه دیگری بگو' : undefined} label={surveys.length ? 'راه‌های دیگر گفتن' : 'راه‌های گفتن'} />
        </div>
      </Shore>
    </div>
  )
}
