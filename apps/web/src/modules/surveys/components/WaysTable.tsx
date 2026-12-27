/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import type { PublicQuestion } from '../queries'
import { FirstAsk } from './FirstAsk'
import styles from './waysTable.module.css'

export type Way =
  | { key: 'survey'; surveyId: string; slug: string; title: string; count: number; first?: PublicQuestion }
  | { key: 'voice'; minutes: number }
  | { key: 'map'; href: string; city: string }
  | { key: 'insta'; handle: string; href: string; profile: string; city: string; name?: string; avatar?: string }

/**
 * «به آبی بگو» on the home page: one question, then a short list of the other ways.
 * The survey's first question is asked right here with the site's own keys (FirstAsk); the rest
 * of the survey goes on one question per page. Below it, a plain list: a voice, a direct message
 * on Instagram, a review on Google Maps. Wide screens put the list beside the question.
 * Server-rendered; only the question's keys run in the browser.
 */
export function WaysTable({ ways, head }: { ways: Way[]; head: ReactNode }) {
  const survey = ways.find((w) => w.key === 'survey')
  const rest = ways.filter((w) => w.key !== 'survey')
  return (
    <div className={styles.ask} data-survey={survey ? '' : undefined}>
      <div className={styles.main}>
        {head}
        {survey?.key === 'survey' && <Survey way={survey} />}
      </div>
      {rest.length > 0 && (
        <nav className={styles.ways} aria-label={survey ? 'راه‌های دیگر گفتن' : 'راه‌های گفتن'}>
          {survey && <p className={styles.waysHead}>یا از راه دیگری بگو</p>}
          <ul className={styles.list}>
            {rest.map((w) => (
              <li key={w.key}>
                <WayRow way={w} />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

function Survey({ way }: { way: Extract<Way, { key: 'survey' }> }) {
  const promptId = 'way-survey-q'
  const facts = [`${toFaDigits(way.count)} پرسش کوتاه`, 'بی‌نام', 'کمتر از یک دقیقه']
  return (
    <section className={styles.survey} aria-labelledby={promptId}>
      <h3 id={promptId} className={styles.prompt}>
        {way.first?.prompt ?? way.title}
      </h3>
      <p className={styles.facts}>{facts.join(' • ')}</p>
      {way.first ? (
        <FirstAsk surveyId={way.surveyId} slug={way.slug} count={way.count} question={way.first} promptId={promptId} />
      ) : (
        <Button href={`/surveys/${way.slug}`} className={styles.start}>
          شروع <span className="arrow arrow--fwd" aria-hidden="true" />
        </Button>
      )}
    </section>
  )
}

/** One row of the list: an icon in its round well, what to do, one fact, and the whole row is the link. */
function WayRow({ way }: { way: Exclude<Way, { key: 'survey' }> }) {
  const row = (icon: ReactNode, title: string, fact: ReactNode, tone?: 'red') => (
    <>
      <span className={styles.icon} data-tone={tone} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.words}>
        <span className={styles.rowTitle}>{title}</span>
        <span className={styles.rowFact}>{fact}</span>
      </span>
      <span className={`arrow arrow--fwd ${styles.go}`} aria-hidden="true" />
    </>
  )
  switch (way.key) {
    case 'voice':
      return (
        <Link href="/voices/record" className={styles.row}>
          {row(
            <Icon name="mic" />,
            'با صدای خودت بگو',
            `تا ${toFaDigits(way.minutes)} دقیقه • اسم لازم نیست`,
            'red',
          )}
        </Link>
      )
    case 'insta':
      return (
        <a href={way.href} className={styles.row} rel="noopener" target="_blank">
          {row(
            way.avatar ? (
              <img src={way.avatar} alt="" width={96} height={96} loading="lazy" decoding="async" />
            ) : (
              <Icon name="send" />
            ),
            'در دایرکت اینستاگرام بپرس',
            <span className="latin" dir="ltr">
              @{way.handle}
            </span>,
          )}
        </a>
      )
    case 'map':
      return (
        <a href={way.href} className={styles.row} rel="noopener" target="_blank">
          {row(
            <Icon name="star" stroke={1.8} />,
            'در گوگل مپ نظر بنویس',
            `تا کافه‌گردهای ${way.city} هم ما را پیدا کنند`,
          )}
        </a>
      )
  }
}
