import Link from 'next/link'
import { toFaDigits } from '@/lib/persian'
import { isAskable } from '../handoff'
import type { PublicSurvey } from '../queries'
import { FirstAsk } from './FirstAsk'
import styles from './homeAsk.module.css'

/**
 * «نظرت را بگو» on the home page: the bamboo napkin box from the café's tables
 * (design/references/15.jpg) with one napkin pulled out, the survey's first question written on
 * it. A tap answers it and opens the survey on the next question; a question that needs more
 * than a tap gets the start key instead. With no survey open, the napkin asks for a voice.
 */
export function HomeAsk({ survey, voices, titleId }: { survey?: PublicSurvey; voices: boolean; titleId: string }) {
  const first = survey?.questions[0]
  const askable = Boolean(survey && first && isAskable(first))
  const promptId = `${titleId}-q`
  const count = survey?.questions.length ?? 0

  const voiceKey = voices && (
    <Link href="/voices/record" className={styles.voice}>
      <span className={styles.voiceDot} aria-hidden="true" />
      {survey ? 'یا با صدای خودت بگو' : 'گذاشتن پیام صوتی'}
    </Link>
  )

  return (
    <div className={styles.ask}>
      <div className={styles.copy}>
        <p className="kicker">نظرت را بگو</p>
        <h2 id={titleId} className={`display ${styles.title}`}>
          {survey ? survey.title : 'به آبی بگو'}
        </h2>
        <p className={styles.lede}>{survey ? (survey.intro ?? 'چند پرسش کوتاه؛ کمتر از یک دقیقه.') : 'نظرت را با یک پیام صوتی کوتاه برای ما بفرست؛ بچه‌های پیشخوان همه را گوش می‌دهند.'}</p>
      </div>

      <div className={styles.table}>
        <div className={styles.napkin}>
          {survey && first ? (
            <>
              <p className={styles.step}>
                پرسش {toFaDigits(1)} از {toFaDigits(count)}
              </p>
              <p id={promptId} className={styles.hand}>
                {first.prompt}
              </p>
              {askable ? (
                <FirstAsk surveyId={survey.id} slug={survey.slug} question={first} promptId={promptId} />
              ) : (
                <Link href={`/surveys/${survey.slug}`} className="btn">
                  شروع <span className="arrow arrow--fwd" aria-hidden="true" />
                </Link>
              )}
            </>
          ) : (
            <>
              <p className={styles.hand}>امروز آبی چطور بود؟</p>
              <Link href="/voices/record" className="btn btn--clay">
                ضبط پیام
              </Link>
            </>
          )}
          <span className={styles.pencil} aria-hidden="true" />
        </div>
        <NapkinBox />
      </div>

      {survey && (
        <div className={styles.actions}>
          <Link href={`/surveys/${survey.slug}`} className="btn btn--ghost">
            {askable ? 'از اول شروع کن' : 'شروع؛ کمتر از یک دقیقه'}
          </Link>
          {voiceKey}
          <p className={styles.fine}>بی‌نام است؛ فقط پاسخ‌ها ذخیره می‌شوند.</p>
        </div>
      )}
    </div>
  )
}

/** The bamboo napkin box, drawn: wide slats with a node each, a loose navy outline, napkins at the mouth. */
function NapkinBox() {
  // 14 slats across the face; each has its node at its own height, as bamboo grows
  const slats = Array.from({ length: 14 }, (_, k) => ({ x: 14 + k * 20.86, node: 44 + ((k * 29) % 46) }))
  return (
    <svg className={styles.box} viewBox="0 0 320 118" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="napkin-box-face">
          <path d="M24 21 Q16 21 15 30 L14 99 Q14 110 25 110 L295 111 Q306 110 306 99 L305 30 Q304 20 294 21 Z" />
        </clipPath>
      </defs>
      {/* the stack of napkins at the mouth */}
      <path d="M34 23 Q36 12 50 12 H270 Q284 12 286 23 Z" className={styles.boxPaper} />
      <g clipPath="url(#napkin-box-face)">
        <rect x="10" y="18" width="300" height="96" className={styles.boxFace} />
        {slats.map((s, k) => (
          <g key={k}>
            {k % 3 === 1 && <rect x={s.x} y="18" width="20.86" height="96" className={styles.slatDark} />}
            {k > 0 && <path d={`M${s.x} 18 V114`} className={styles.slatGap} />}
            <path d={`M${s.x + 5} ${s.node} H${s.x + 16}`} className={styles.node} />
          </g>
        ))}
        <rect x="10" y="18" width="300" height="12" className={styles.boxRim} />
        <path d="M10 96 Q160 104 310 96 V114 H10 Z" className={styles.boxShade} />
      </g>
      <path d="M24 21 Q16 21 15 30 L14 99 Q14 110 25 110 L295 111 Q306 110 306 99 L305 30 Q304 20 294 21 Z" className={styles.boxLine} />
    </svg>
  )
}
