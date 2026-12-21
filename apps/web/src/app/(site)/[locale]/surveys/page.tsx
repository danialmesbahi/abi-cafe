import type { Metadata } from 'next'
import Link from 'next/link'
import { toFaDigits } from '@/lib/persian'
import { og } from '@/lib/seo'
import { getOpenSurveys } from '@/modules/surveys/queries'
import { Button } from '@/ui/Button'
import { Notice } from '@/ui/Notice'
import { Kicker } from '@/ui/Kicker'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'نظر بده',
  description: 'نظرسنجی‌های کوتاه کافه آبی و پیام صوتی برای ما.',
  alternates: { canonical: '/surveys' },
  openGraph: og('/surveys'),
}

export default async function SurveysPage() {
  const surveys = await getOpenSurveys()
  return (
    <div className="wrap" style={{ maxWidth: '52rem', paddingBlock: 'var(--s3) var(--s5)', display: 'grid', gap: 'var(--s4)' }}>
      <header style={{ display: 'grid', gap: 'var(--s2)' }}>
        <Kicker>به آبی بگو</Kicker>
        <h1 className="display tile-cut" style={{ fontSize: 'clamp(3rem, 13vw, 7rem)', lineHeight: 1 }}>
          نظر بده
        </h1>
        <p style={{ fontSize: 'var(--step-1)', color: 'var(--fg-muted)', maxWidth: '34rem' }}>
          دو راه داری: چند پرسش کوتاه، یا یک پیام صوتی روی تلفن قرمز. هر دو بی‌نام است و مستقیم به دست ما می‌رسد.
        </p>
      </header>

      {surveys.length > 0 ? (
        <ol style={{ listStyle: 'none', display: 'grid', gap: 'var(--s2)' }} data-reveal-kids>
          {surveys.map((s, i) => (
            <li key={s.id}>
              <Link
                href={`/surveys/${s.slug}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: 'var(--s2)',
                  alignItems: 'center',
                  padding: 'var(--s3)',
                  background: 'var(--bg-raised)',
                  border: '1px solid var(--rule)',
                  boxShadow: 'var(--shadow-paper)',
                  textDecoration: 'none',
                }}
              >
                <span className="display" style={{ fontSize: 'var(--step-3)', color: 'var(--clay)' }}>
                  {toFaDigits(String(i + 1).padStart(2, '0'))}
                </span>
                <span>
                  <span className="display" style={{ display: 'block', fontSize: 'var(--step-2)' }}>
                    {s.title}
                  </span>
                  <span style={{ fontSize: 'var(--step--1)', color: 'var(--fg-muted)' }}>{toFaDigits(s.questions.length)} پرسش</span>
                </span>
                <span className="arrow arrow--fwd" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <Notice>فعلاً نظرسنجی بازی نداریم. پیام صوتی همیشه باز است.</Notice>
      )}

      <Button href="/voices/record" variant="clay" size="big" style={{ justifySelf: 'start' }}>
        پیام صوتی روی تلفن قرمز
      </Button>
    </div>
  )
}
