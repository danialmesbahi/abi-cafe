import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { og } from '@/lib/seo'
import { SurveyRunner } from '@/modules/surveys/components/SurveyRunner'
import { getSurveyBySlug } from '@/modules/surveys/queries'
import { getTallies } from '@/modules/surveys/tally'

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
  const tallies = survey.state === 'open' ? await getTallies(survey.id, survey.questions) : {}

  return (
    <div className="wrap" style={{ maxWidth: '46rem', paddingBlock: 'var(--s3) var(--s5)' }}>
      {survey.state === 'closed' ? (
        <div className="empty">
          <p className="empty__title">این نظرسنجی بسته شده.</p>
          <p>ممنون که سر زدی. هر وقت خواستی می‌توانی برای آبی یک پیام صوتی بگذاری.</p>
          <Link href="/voices/record" className="btn">
            پیام صوتی
          </Link>
        </div>
      ) : survey.questions.length === 0 ? (
        <div className="empty">
          <p className="empty__title">این نظرسنجی هنوز پرسشی ندارد.</p>
        </div>
      ) : (
        <SurveyRunner survey={survey} tallies={tallies} />
      )}
    </div>
  )
}
