import type { Metadata } from 'next'
import { breadcrumbJsonLd, JsonLd, ORG_ID } from '@/lib/jsonld'
import { clip, og, shareCard } from '@/lib/seo'
import { absolute } from '@/lib/site'
import { OpeningHours } from '@/modules/site/components/OpeningHours'
import { getSiteSettings } from '@/modules/site/queries'
import { Kicker } from '@/ui/Kicker'
import styles from './about.module.css'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const site = await getSiteSettings((await params).locale)
  return {
    title: `درباره آبی، کافه هنری در ${site.city || 'بوشهر'}`,
    // its own words (the story's opening), not the homepage's line, so the two never compete
    description: clip(site.aboutStory?.split(/\n\s*\n/)[0] || site.description || '') || undefined,
    alternates: { canonical: '/about' },
    openGraph: og('/about', { images: [shareCard('/about', 'درباره آبی')] }),
  }
}

/**
 * «درباره آبی»: the café in its own words, where and when, and the questions guests ask.
 * Everything comes from «اطلاعات کافه» (site-settings); nothing is written here in code, so the
 * page, its FAQ structured data and /llms.txt always say the same thing.
 */
export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const site = await getSiteSettings((await params).locale)
  const story = (site.aboutStory ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  const faq = site.faq ?? []

  const ld: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'درباره آبی',
      url: absolute('/about'),
      inLanguage: 'fa-IR',
      about: { '@id': ORG_ID },
      mainEntity: { '@id': ORG_ID },
    },
    breadcrumbJsonLd([
      { name: 'کافه آبی', path: '/' },
      { name: 'درباره آبی', path: '/about' },
    ]),
  ]
  if (faq.length)
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      url: absolute('/about#faq'),
      inLanguage: 'fa-IR',
      mainEntity: faq.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })),
    })

  return (
    <article className={`wrap ${styles.page}`}>
      <header className={styles.head}>
        <Kicker>{site.city || 'بوشهر'}</Kicker>
        <h1 className={`display ${styles.title}`}>درباره آبی</h1>
        {site.description && <p className={styles.lede}>{site.description}</p>}
      </header>

      {story.length > 0 && (
        <div className={styles.story} data-selectable data-reveal>
          {story.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      <section className={styles.visit} aria-labelledby="visit-title" data-reveal>
        <h2 id="visit-title" className={`display ${styles.h2}`}>
          سر بزنید
        </h2>
        <address className={styles.facts} data-selectable>
          <p>
            {site.address || site.city}
            {site.mapUrl && (
              <>
                {' '}
                <a href={site.mapUrl} className="link-ink" rel="noopener" target="_blank">
                  مسیر روی نقشه
                </a>
              </>
            )}
          </p>
          {site.phone && (
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link-ink num">
                {site.phone}
              </a>
            </p>
          )}
        </address>
        <OpeningHours hours={site.hours ?? []} />
      </section>

      {faq.length > 0 && (
        <section className={styles.faq} id="faq" aria-labelledby="faq-title" data-reveal>
          <h2 id="faq-title" className={`display ${styles.h2}`}>
            پرسش‌های پرتکرار
          </h2>
          {faq.map((q) => (
            <details key={q.id ?? q.question} className={styles.q}>
              <summary>{q.question}</summary>
              <p data-selectable>{q.answer}</p>
            </details>
          ))}
        </section>
      )}

      <JsonLd data={ld} />
    </article>
  )
}
