import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/persian'
import { PostCard } from '@/modules/content/components/PostCard'
import { getPosts } from '@/modules/content/queries'
import { EMBLEM_ART } from '@/modules/menu/constants'
import { SeasonFeature, type SeasonPick } from '@/modules/menu/components/SeasonFeature'
import { getMenu, type MenuItemVM } from '@/modules/menu/queries'
import { Gramophone } from '@/modules/music/components/Gramophone'
import { getRecords } from '@/modules/music/queries'
import { OpeningHours } from '@/modules/site/components/OpeningHours'
import { SpotlightWall } from '@/modules/site/components/SpotlightWall'
import { HarborHero } from '@/modules/site/components/HarborHero'
import { HomeFlow } from '@/modules/site/components/HomeFlow'
import { getHomePage, getSiteSettings } from '@/modules/site/queries'
import { homeOrder } from '@/modules/site/sections'
import { getOpenSurveys } from '@/modules/surveys/queries'
import { VoiceLine } from '@/modules/voices/components/VoiceLine'
import { getPublicVoices } from '@/modules/voices/queries'
import type { Post } from '@/payload-types'
import { MenuKey } from '@/ui/HeroLinks'
import styles from './home.module.css'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: { canonical: '/' } }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [home, site, menu, posts, voices, surveys, records] = await Promise.all([
    getHomePage(locale),
    getSiteSettings(locale),
    getMenu(locale),
    getPosts({ limit: 3 }),
    getPublicVoices({ limit: 3 }),
    getOpenSurveys(),
    getRecords(locale),
  ])

  const allItems = menu.categories.flatMap((c) => c.items.map((i) => ({ ...i, emblem: c.emblem, category: c.title })))
  const chosenIds = (home.featuredItems ?? []).map((i) => String(i && typeof i === 'object' ? i.id : i))
  type Featured = MenuItemVM & { emblem: (typeof allItems)[number]['emblem']; category: string }
  // Seasonal items in their days get the calendar above the picks, so they never repeat below.
  const seasonal = allItems.filter((i) => i.season) as Featured[]
  const featured = (
    chosenIds.length ? chosenIds.map((id) => allItems.find((i) => i.id === id)).filter(Boolean) : allItems.filter((i) => i.isSpecial || i.isRecommended)
  )
    .filter((i) => !i!.season)
    .slice(0, 4) as Featured[]

  // Give each pick its own illustration (fall back through the set so none repeats).
  const ART_POOL = ['/brand/art/counter.webp', '/brand/art/karak.webp', '/brand/art/whaleshark.webp', '/brand/art/dhow.webp', '/brand/art/palm.webp', '/brand/art/phone.webp']
  const usedArt = new Set<string>()
  const artFor = (it: Featured) => {
    const first = EMBLEM_ART[it.emblem]
    const art = !usedArt.has(first) ? first : (ART_POOL.find((a) => !usedArt.has(a)) ?? first)
    usedArt.add(art)
    return art
  }
  // Each drink shows its own drawing on a tiled plate; the scene art is only a fallback.
  const pickArt = featured.map((it) => ({ src: it.image?.src ?? artFor(it), drawn: Boolean(it.image) }))
  const seasonPicks: SeasonPick[] = seasonal.map((it) => ({
    slug: it.slug,
    title: it.title,
    category: it.category,
    art: it.image?.src ?? artFor(it),
    drawn: Boolean(it.image),
    price: formatPrice(it.price) ?? undefined,
    season: it.season!,
  }))
  /** the painted grounds of the café's portrait wall, one per frame */
  const GROUNDS = ['saffron', 'blue', 'vermilion', 'cream'] as const
  /** why a pick is on the wall today: the label's red dot */
  const stampOf = (it: Featured) => (it.isSpecial ? 'ویژهٔ امروز' : it.isRecommended ? 'پیشنهاد باریستا' : it.isNew ? 'تازه' : null)

  const chosenPosts = (home.featuredPosts ?? []).filter((p): p is Post => Boolean(p) && typeof p === 'object')
  const journal = (chosenPosts.length ? chosenPosts : (posts.docs as Post[])).slice(0, 3)
  const invitedSurvey =
    (home.survey && typeof home.survey === 'object' && surveys.find((s) => s.id === String((home.survey as { id: number }).id))) || surveys[0]

  // No preload hint for the hero drawing: the <img> is in the first HTML with fetchPriority=high,
  // and a hint here would ride along every prefetch of «/» and make every page download it.

  return (
    <>
      {/* 1 · The door */}
      <HarborHero headline={home.headline || 'آبی منتظرته'} lede={home.lede} note={home.announcement} />

      {/* Everything below the door, in the order «صفحهٔ اول» chose (the numbers are the default order) */}
      <HomeFlow order={homeOrder(home.sections)} className={styles.flow}>

      {/* 2 · Today's picks: seasonal items on a wall calendar, then the day's choices */}
      <section data-slot="today" className={styles.today} aria-labelledby="today-title">
        <div className="wrap">
          <header className={styles.head}>
            <div className={styles.headText}>
              <p className="kicker">پیشنهاد امروز</p>
              <h2 id="today-title" className={`display ${styles.h2}`}>
                {home.counterTitle || 'امروز این‌ها را بچش'}
              </h2>
            </div>
            <MenuKey href="/menu" className={styles.menuKey}>
              همهٔ منو
            </MenuKey>
          </header>

          {seasonPicks.length > 0 && <SeasonFeature picks={seasonPicks} showPrices={menu.settings.showPrices} />}

          {featured.length > 0 ? (
            <ul className={styles.picks}>
              {featured.map((it, i) => {
                const stamp = stampOf(it)
                return (
                  <li key={it.id} className={styles.pickLi}>
                    <Link href={`/menu?item=${encodeURIComponent(it.slug)}`} className={styles.pick}>
                      <span className={styles.pickFrame}>
                        <span className={styles.pickMat}>
                          <span className={styles.pickArt} data-ground={GROUNDS[i % GROUNDS.length]} data-drawn={pickArt[i]!.drawn || undefined}>
                            <Image src={pickArt[i]!.src} alt="" width={400} height={400} sizes="(min-width: 960px) 16vw, 38vw" />
                          </span>
                        </span>
                      </span>
                      {/* the gallery label under the frame */}
                      <span className={styles.placard}>
                        <span className={styles.pickName}>{it.title}</span>
                        <span className={styles.pickCat}>
                          {stamp && (
                            <>
                              <span className={styles.pickWhy}>
                                <span className={styles.pickDot} aria-hidden="true" />
                                {stamp}
                              </span>
                              <span className={styles.pickSep} aria-hidden="true">
                                •
                              </span>
                            </>
                          )}
                          {it.category}
                        </span>
                        {it.specialNote && <span className={styles.pickNote}>{it.specialNote}</span>}
                        {menu.settings.showPrices && formatPrice(it.price) && (
                          <span className={`num ${styles.pickPrice}`}>
                            {formatPrice(it.price)} <small>تومان</small>
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            seasonPicks.length === 0 && <p className={styles.muted}>منوی کامل را ببینید؛ پیشنهادهای امروز به‌زودی اینجا می‌آیند.</p>
          )}
        </div>
      </section>

      {/* 3 · The gramophone */}
      <section data-slot="music" id="music" className={styles.music} aria-labelledby="music-title">
        <div className={`wrap ${styles.musicWrap}`}>
          <header className={styles.musicHead}>
            <p className={styles.musicKicker}>گرامافون آبی</p>
            <h2 id="music-title" className={`display ${styles.musicTitle}`}>
              یک صفحه بگذار
            </h2>
            <p className={styles.musicLede}>
              موسیقی‌ای که مال خود آبی است. صفحه را از جعبه بردار، روی گرامافون بگذار و گوش کن؛ حتی وقتی در سایت می‌گردی، می‌چرخد.
            </p>
          </header>
          {records.length > 0 ? <Gramophone records={records} /> : <p className={styles.musicEmpty}>صفحه‌های آبی به‌زودی می‌رسند.</p>}
        </div>
      </section>

      {/* 4 · Light the wall */}
      <section data-slot="wall" className={styles.wallSection} aria-labelledby="wall-title">
        <div className={`wrap ${styles.wallGrid}`}>
          <SpotlightWall src="/brand/scenes/wall.webp" alt="تصویرسازی دیوار پرتره‌های کافه آبی: نُه پرترهٔ رنگی روی زمینه‌های زرد، آبی و قرمز" />
          <div className={styles.wallText}>
            <p className={styles.wallKicker}>روی دیوار</p>
            <h2 id="wall-title" className={styles.wallTitle}>
              دیوار را روشن کن
            </h2>
            {home.wallText && <p className={styles.wallBody}>{home.wallText}</p>}
            {home.wallArtist && <p className={styles.wallArtist}>{home.wallArtist}</p>}
            <Link
              href={home.wallLink && typeof home.wallLink === 'object' && home.wallLink.slug ? `/journal/${home.wallLink.slug}` : '/journal/category/artists'}
              className="btn btn--cream"
            >
              هنرمندان آبی <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5 · The red phone */}
      <section data-slot="phone" className={styles.phone} aria-labelledby="phone-title">
        <div className={`wrap ${styles.phoneGrid}`}>
          <div className={styles.phoneArt}>
            <Image src="/brand/art/phone.webp" alt="تلفن قرمز قدیمی روی میز چوبی" width={600} height={600} sizes="(min-width: 960px) 32vw, 80vw" />
          </div>
          <div className={styles.phoneText}>
            <p className="kicker">تلفن قرمز</p>
            <h2 id="phone-title" className={styles.h2}>
              یک پیام برای آبی بگذار
            </h2>
            <p className={styles.phoneLede}>
              از حالت، از یک خاطره، یا از چیزی که دوست داری به ما بگویی. همه را می‌شنویم؛ اگر خودت بخواهی، صدایت در «صداهای آبی» می‌ماند.
            </p>
            <div className={styles.phoneCtas}>
              <Link href="/voices/record" className="btn btn--red btn--big">
                پیام صوتی بگذار
              </Link>
              <Link href="/voices" className="link-ink">
                صداهای آبی را بشنو
              </Link>
            </div>
            {voices.length > 0 && (
              <div className={styles.phoneVoices}>
                {voices.map((v, i) => (
                  <VoiceLine key={v.id} voice={v} index={i} compact />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6 · Journal */}
      {journal.length > 0 && (
        <section data-slot="journal" className={styles.journal} aria-labelledby="journal-title">
          <div className="wrap">
            <header className={styles.head}>
              <div>
                <p className="kicker">مجله</p>
                <h2 id="journal-title" className={styles.h2}>
                  تازه‌ها از آبی
                </h2>
              </div>
              <Link href="/journal" className="btn btn--ghost">
                همهٔ نوشته‌ها
              </Link>
            </header>
            <div className={styles.journalGrid}>
              {journal.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7 · Visit + survey */}
      <section data-slot="visit" className={styles.visit} aria-labelledby="visit-title">
        <div className={`wrap ${styles.visitGrid}`}>
          <div className={styles.visitCard}>
            <p className={styles.visitKicker}>سر بزنید</p>
            <h2 id="visit-title" className={styles.visitTitle}>
              {site.name}، {site.city}
            </h2>
            {site.address && <p>{site.address}</p>}
            <OpeningHours hours={site.hours ?? []} />
            <div className={styles.visitLinks}>
              {site.mapUrl && (
                <a href={site.mapUrl} className="btn btn--cream" rel="noopener" target="_blank">
                  مسیر روی نقشه
                </a>
              )}
              {site.instagram && (
                <a href={`https://instagram.com/${site.instagram}`} className="btn btn--ghost-light" rel="noopener" target="_blank">
                  <span className="latin">@{site.instagram}</span>
                </a>
              )}
            </div>
          </div>
          <div className={styles.surveyCard}>
            <p className="kicker">نظرت را بگو</p>
            <h2 className={styles.surveyTitle}>{invitedSurvey ? invitedSurvey.title : 'به آبی بگو'}</h2>
            <p>{invitedSurvey?.intro ?? 'نظرت را با یک پیام صوتی کوتاه برای ما بفرست.'}</p>
            <Link href={invitedSurvey ? `/surveys/${invitedSurvey.slug}` : '/voices/record'} className="btn">
              {invitedSurvey ? 'شروع؛ کمتر از یک دقیقه' : 'پیام صوتی'}
            </Link>
          </div>
        </div>
      </section>
      </HomeFlow>
    </>
  )
}
