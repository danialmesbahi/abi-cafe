import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { formatDate, formatPrice, toFaDigits } from '@/lib/persian'
import { asMedia } from '@/lib/media'
import { getPosts } from '@/modules/content/queries'
import { getMenu, type MenuItemVM } from '@/modules/menu/queries'
import { getHomePage, getSiteSettings } from '@/modules/site/queries'
import { getOpenSurveys } from '@/modules/surveys/queries'
import { VoiceLine } from '@/modules/voices/components/VoiceLine'
import { getPublicVoices } from '@/modules/voices/queries'
import type { JournalCategory, Post } from '@/payload-types'
import { Emblem } from '@/ui/Emblem'
import { MediaImage } from '@/ui/MediaImage'
import { Postmark } from '@/ui/Postmark'
import styles from './home.module.css'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: { canonical: '/' } }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [home, site, menu, posts, voices, surveys] = await Promise.all([
    getHomePage(locale),
    getSiteSettings(locale),
    getMenu(locale),
    getPosts({ limit: 4 }),
    getPublicVoices({ limit: 5 }),
    getOpenSurveys(),
  ])

  const allItems = menu.categories.flatMap((c) => c.items.map((i) => ({ ...i, emblem: c.emblem })))
  const chosenIds = (home.featuredItems ?? []).map((i) => String(typeof i === 'object' ? i.id : i))
  const featured = (
    chosenIds.length
      ? chosenIds.map((id) => allItems.find((i) => i.id === id)).filter(Boolean)
      : allItems.filter((i) => i.isSpecial || i.isRecommended)
  ).slice(0, 3) as (MenuItemVM & { emblem: (typeof allItems)[number]['emblem'] })[]

  const chosenPosts = (home.featuredPosts ?? []).filter((p): p is Post => typeof p === 'object')
  const journal = (chosenPosts.length ? chosenPosts : (posts.docs as Post[])).slice(0, 4)
  const invitedSurvey =
    (typeof home.survey === 'object' && home.survey && surveys.find((s) => s.id === String((home.survey as { id: number }).id))) || surveys[0]
  const heroMedia = asMedia(home.heroImage)
  const wallMedia = asMedia(home.wallImage)
  const tickerNames = allItems.filter((i) => i.status === 'available').map((i) => i.title)

  return (
    <>
      {/* 1 ─ Opening: the café's own line, set in tile, under the cobalt light */}
      <section className={styles.opening} aria-labelledby="home-title">
        {home.announcement && <p className={styles.announce}>{home.announcement}</p>}
        <div className={styles.openingGrid}>
          <div className={styles.titleBlock}>
            <h1 id="home-title" className={`display tile-cut ${styles.headline}`}>
              {home.headline}
            </h1>
            {home.lede && <p className={`${styles.lede} rise`} style={{ '--i': 3 } as React.CSSProperties}>{home.lede}</p>}
            <div className={`${styles.ctas} rise`} style={{ '--i': 4 } as React.CSSProperties}>
              <Link href="/menu" className="btn btn--clay btn--big">
                منوی امروز <span className="arrow arrow--fwd" aria-hidden="true" />
              </Link>
              <Link href="/voices/record" className="btn btn--ghost">
                صدایت را بگذار
              </Link>
            </div>
          </div>

          <figure className={styles.heroPhoto}>
            <div className={styles.heroPrint}>
              {heroMedia ? (
                <MediaImage media={heroMedia} priority sizes="(min-width: 900px) 42vw, 88vw" className={styles.heroImg} />
              ) : (
                <Image
                  src="/brand/photos/gallery-wall.jpg"
                  alt="دیوار پرتره‌ها در کافه آبی"
                  width={923}
                  height={1632}
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 900px) 42vw, 88vw"
                  className={styles.heroImg}
                />
              )}
            </div>
            <span className={`light-frame ${styles.heroLight}`} aria-hidden="true" />
            <Postmark className={styles.postmark} size={124} />
          </figure>
        </div>
      </section>

      {/* 2 ─ Ticker: the menu read like a shop sign */}
      {tickerNames.length > 0 && (
        <Link href="/menu" className={styles.ticker} aria-label={`منو: ${tickerNames.slice(0, 6).join('، ')} و بیشتر`}>
          <div className={styles.tickerTrack} aria-hidden="true">
            {[0, 1].map((k) => (
              <span key={k} className={styles.tickerRun}>
                {tickerNames.map((n, i) => (
                  <span key={`${k}-${i}`} className="display">
                    {n}
                    <i className={styles.tickerDot}>✦</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </Link>
      )}

      {/* 3 ─ The counter: today's picks as stamps beside the barista */}
      <section className={`wrap ${styles.counter}`} aria-labelledby="counter-title">
        <div className={styles.coaster}>
          <Image
            src="/brand/illustration-counter.png"
            alt="طراحی خطی پیشخوان کافه آبی و باریستا با پیراهن قرمز"
            width={600}
            height={600}
            sizes="(min-width: 900px) 360px, 70vw"
          />
        </div>
        <div className={styles.counterText}>
          <p className="kicker">پیشخوان</p>
          <h2 id="counter-title" className={`display ${styles.h2}`}>
            {home.counterTitle || 'امروز پشت پیشخوان'}
          </h2>
          {featured.length > 0 ? (
            <ul className={styles.stamps}>
              {featured.map((it, i) => (
                <li key={it.id} style={{ '--rot': `${[-4, 3, -2][i % 3]}deg` } as React.CSSProperties}>
                  <Link href={`/menu?item=${encodeURIComponent(it.slug)}`} className={`stamp ${styles.stampCard}`}>
                    <span className={`stamp__inner ${styles.stampInner}`}>
                      <span className={styles.stampArt} data-emblem={it.emblem}>
                        <Emblem name={it.emblem} size={56} />
                      </span>
                      <span className={styles.stampName}>{it.title}</span>
                      {it.specialNote && <span className={styles.stampNote}>{it.specialNote}</span>}
                      {menu.settings.showPrices && formatPrice(it.price) && <span className={`num ${styles.stampPrice}`}>{formatPrice(it.price)}</span>}
                      {it.isSpecial && <span className={`rubber ${styles.stampRubber}`}>ویژه</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.muted}>منوی کامل را ببینید؛ پیشنهادهای امروز به‌زودی اینجا می‌آیند.</p>
          )}
          <Link href="/menu" className="link-ink">
            همهٔ منو <span className="arrow arrow--fwd" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 4 ─ The wall: the photograph, with its text set as a gallery label */}
      <section className={styles.wall} aria-labelledby="wall-title">
        <div className={styles.wallPhoto}>
          {wallMedia ? (
            <MediaImage media={wallMedia} sizes="(min-width: 900px) 55vw, 100vw" />
          ) : (
            <Image src="/brand/photos/palm-corner.jpg" alt="تابلوی نخل در کافه آبی" width={923} height={1632} sizes="(min-width: 900px) 55vw, 100vw" />
          )}
        </div>
        <div className={styles.label}>
          <p className={styles.labelNo}>شمارهٔ {toFaDigits('۰۱')}</p>
          <h2 id="wall-title" className="display">
            {home.wallTitle || 'روی دیوار'}
          </h2>
          {home.wallArtist && <p className={styles.labelArtist}>{home.wallArtist}</p>}
          {home.wallText && <p>{home.wallText}</p>}
          <Link
            href={typeof home.wallLink === 'object' && home.wallLink?.slug ? `/journal/${home.wallLink.slug}` : '/journal/category/artists'}
            className="link-ink"
          >
            هنرمندان آبی <span className="arrow arrow--fwd" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5 ─ Voices: the one dark band, a room of recorded voices */}
      <section className={styles.voices} aria-labelledby="voices-title">
        <div className="wrap">
          <div className={styles.voicesHead}>
            <h2 id="voices-title" className={`display tile-cut ${styles.voicesTitle}`}>
              صداهای آبی
            </h2>
            <p>آدم‌ها از حالشان، خاطره‌شان و آبی گفته‌اند. گوش کن، و اگر خواستی، صدای خودت را بگذار.</p>
          </div>
          {voices.length > 0 ? (
            <div className={styles.voiceList}>
              {voices.map((v, i) => (
                <VoiceLine key={v.id} voice={v} index={i} tone="dark" compact />
              ))}
            </div>
          ) : (
            <div className={styles.silence}>
              <div className={styles.silenceLine} aria-hidden="true" />
              <p>هنوز صدایی اینجا منتشر نشده. شاید اولین صدا مال تو باشد.</p>
            </div>
          )}
          <div className={styles.voicesCtas}>
            <Link href="/voices/record" className="btn btn--clay">
              ضبط صدای من
            </Link>
            {voices.length > 0 && (
              <Link href="/voices" className={styles.onDark}>
                همهٔ صداها <span className="arrow arrow--fwd" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 6 ─ Journal: set like a magazine's table of contents */}
      {journal.length > 0 && (
        <section className={`wrap ${styles.journal}`} aria-labelledby="journal-title">
          <header className={styles.journalHead}>
            <h2 id="journal-title" className={`display ${styles.h2}`}>
              مجلهٔ آبی
            </h2>
            <Link href="/journal" className="link-ink">
              همهٔ نوشته‌ها <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
          </header>
          <div className={styles.journalGrid}>
            <Link href={`/journal/${journal[0]!.slug}`} className={styles.lead}>
              <div className={styles.leadImg}>
                <MediaImage media={journal[0]!.cover} sizes="(min-width: 900px) 55vw, 100vw" />
              </div>
              <div className={styles.leadText}>
                <p className="kicker">{(journal[0]!.category as JournalCategory | null)?.title}</p>
                <h3 className="display">{journal[0]!.title}</h3>
                {journal[0]!.excerpt && <p>{journal[0]!.excerpt}</p>}
              </div>
            </Link>
            <ol className={styles.toc}>
              {journal.slice(1).map((p, i) => (
                <li key={p.id}>
                  <Link href={`/journal/${p.slug}`}>
                    <span className={styles.tocNum}>{toFaDigits(String(i + 2).padStart(2, '0'))}</span>
                    <span className={styles.tocTitle}>{p.title}</span>
                    <span className={styles.tocMeta}>
                      {(p.category as JournalCategory | null)?.title}
                      {p.publishedAt && <>، {formatDate(p.publishedAt)}</>}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 7 ─ Survey: a postcard asking one minute */}
      <section className={`wrap ${styles.postcardWrap}`} aria-labelledby="survey-title">
        <div className={styles.postcard}>
          <div className={styles.postcardMsg}>
            <p className="kicker">کارت‌پستال</p>
            <h2 id="survey-title" className={`display ${styles.h2}`}>
              {invitedSurvey ? invitedSurvey.title : 'به آبی بگو'}
            </h2>
            <p>{invitedSurvey?.intro ?? 'نظرت را با یک پیام صوتی کوتاه برای ما بفرست.'}</p>
            <Link href={invitedSurvey ? `/surveys/${invitedSurvey.slug}` : '/voices/record'} className="btn">
              {invitedSurvey ? 'شروع؛ کمتر از یک دقیقه' : 'ضبط پیام'}
            </Link>
          </div>
          <div className={styles.postcardSide} aria-hidden="true">
            <span className="stamp">
              <span className="stamp__inner">
                <Image src="/brand/stamp-whaleshark.jpg" alt="" width={190} height={225} className={styles.postcardStamp} />
              </span>
            </span>
            <Postmark size={110} className={styles.postcardMark} label={site.city ? `${site.city}، آبی` : 'بوشهر، آبی'} />
            <div className={styles.postcardLines}>
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
