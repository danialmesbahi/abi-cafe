import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { og } from '@/lib/seo'
import { membersEnabled } from '@/modules/members/sms'
import { SurveyRunner } from '@/modules/surveys/components/SurveyRunner'
import { getSurveyBySlug } from '@/modules/surveys/queries'
import { Shore, Water } from '@/modules/surveys/components/Sea'
import sea from '@/modules/surveys/components/sea.module.css'
import styles from '@/modules/surveys/components/survey.module.css'
import { Button } from '@/ui/Button'

export const revalidate = 60

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({ collection: 'surveys', where: { status: { equals: 'open' } }, limit: 50, depth: 0, select: { slug: true } })
    return res.docs.map((d) => ({ slug: d.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = await getSurveyBySlug(decodeURIComponent(slug))
  if (!s) return {}
  return {
    title: s.title,
    description: s.intro,
    alternates: { canonical: `/surveys/${s.slug}` },
    openGraph: og(`/surveys/${s.slug}`),
    // Surveys are for guests, not search results.
    robots: { index: false, follow: true },
  }
}

export default async function SurveyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const survey = await getSurveyBySlug(decodeURIComponent(slug))
  if (!survey) notFound()

  if (survey.state === 'open' && survey.questions.length) return <SurveyRunner survey={survey} cards={membersEnabled()} />
  return (
    <div className={sea.scene}>
      <Water />
      <Shore
        sky={
          <h1 className={`display ${styles.title}`} data-long="">
            {survey.state === 'closed' ? 'این نظرسنجی بسته شده.' : 'این نظرسنجی هنوز پرسشی ندارد.'}
          </h1>
        }
      >
        <p className={styles.lede}>ممنون که سر زدی. از راه‌های دیگر هم می‌توانی بگویی.</p>
        <Button href="/surveys" variant="cream" size="big" className={styles.other}>
          به آبی بگو
        </Button>
      </Shore>
    </div>
  )
}
