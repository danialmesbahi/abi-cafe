import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/persian'
import { og } from '@/lib/seo'
import { PostCard } from '@/modules/content/components/PostCard'
import { getPosts } from '@/modules/content/queries'
import { EMBLEM_ART } from '@/modules/menu/constants'
import { HomePicks } from '@/modules/menu/components/HomePicks'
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
import { offSections } from '@/modules/engine/server'
import type { SectionId } from '@/modules/engine/sections'
import { VoicePeek } from '@/modules/voices/components/VoicePeek'
import { getPublicVoices } from '@/modules/voices/queries'
import type { Post } from '@/payload-types'
import { MenuKey } from '@/ui/HeroLinks'
import styles from './home.module.css'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: { canonical: '/' }, openGraph: og('/') }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [home, site, menu, posts, voices, surveys, records, off] = await Promise.all([
    getHomePage(locale),
    getSiteSettings(locale),
    getMenu(locale),
    getPosts({ limit: 3 }),
    getPublicVoices({ limit: 3 }),
    getOpenSurveys(),
    getRecords(locale),
    offSections(),
  ])
  // sections switched off in «موتورخانه» leave the home page too
  const isOn = (id: SectionId) => !off.includes(id)

  const allItems = menu.categories.flatMap((c) => c.items.map((i) => ({ ...i, emblem: c.emblem, category: c.title })))
  const chosenIds = (home.featuredItems ?? []).map((i) => String(i && typeof i === 'object' ? i.id : i))
  type Featured = MenuItemVM & { emblem: (typeof allItems)[number]['emblem']; category: string }
  // Seasonal items in their days get their own cards above the picks, so they never repeat below.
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
  const seasonPicks: SeasonPick[] = seasonal.map((it) => ({
    slug: it.slug,
    title: it.title,
    category: it.category,
    art: it.image?.src ?? artFor(it),
    drawn: Boolean(it.image),
    price: formatPrice(it.price) ?? undefined,
    season: it.season!,
  }))
  const chosenPosts = (home.featuredPosts ?? []).filter((p): p is Post => Boolean(p) && typeof p === 'object')
  const journal = isOn('journal') ? (chosenPosts.length ? chosenPosts : (posts.docs as Post[])).slice(0, 3) : []
  const invitedSurvey = !isOn('surveys')
    ? undefined
    : (home.survey && typeof home.survey === 'object' && surveys.find((s) => s.id === String((home.survey as { id: number }).id))) || surveys[0]

  // No preload hint for the hero drawing: the <img> is in the first HTML with fetchPriority=high,
  // and a hint here would ride along every prefetch of «/» and make every page download it.

  return (
    <>
      {/* 1 · The door */}
      <HarborHero headline={home.headline || 'آبی منتظرته'} place={`کافه هنری در ${site.city || 'بوشهر'}`} lede={home.lede} note={home.announcement} />

      {/* Everything below the door, in the order «صفحه اول» chose (the numbers are the default order) */}
      <HomeFlow order={homeOrder(home.sections)} className={styles.flow}>

      {/* 2 · Today's picks: seasonal items as compact night-blue cards under the title, then the
          day's choices as the menu's own cards (the hero stays the only full-width moment) */}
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
              همه منو
            </MenuKey>
          </header>

          {seasonPicks.length > 0 && <SeasonFeature picks={seasonPicks} showPrices={menu.settings.showPrices} />}

          {featured.length > 0 ? (
            <HomePicks items={featured} showPrices={menu.settings.showPrices} />
          ) : (
            seasonPicks.length === 0 && <p className={styles.muted}>منوی کامل را ببینید؛ پیشنهادهای امروز به‌زودی اینجا می‌آیند.</p>
          )}
        </div>
      </section>

      {/* 3 · The gramophone */}
      {isOn('music') && (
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
      )}

      {/* 4 · Light the wall */}
      <section data-slot="wall" className={styles.wallSection} aria-labelledby="wall-title">
        <div className={`wrap ${styles.wallGrid}`}>
          <SpotlightWall src="/brand/scenes/wall.webp" alt="تصویرسازی دیوار پرتره‌های کافه آبی: نه پرتره رنگی روی زمینه‌های زرد، آبی و قرمز" />
          <div className={styles.wallText}>
            <p className={styles.wallKicker}>روی دیوار</p>
            <h2 id="wall-title" className={styles.wallTitle}>
              دیوار را روشن کن
            </h2>
            {home.wallText && <p className={styles.wallBody}>{home.wallText}</p>}
            {home.wallArtist && <p className={styles.wallArtist}>{home.wallArtist}</p>}
            {isOn('journal') && (
            <Link
              href={home.wallLink && typeof home.wallLink === 'object' && home.wallLink.slug ? `/journal/${home.wallLink.slug}` : '/journal/category/artists'}
              className="btn btn--cream"
            >
              هنرمندان آبی <span className="arrow arrow--fwd" aria-hidden="true" />
            </Link>
            )}
          </div>
        </div>
      </section>

      {/* 5 · The red phone */}
      {isOn('voices') && (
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
                <VoicePeek voices={voices} />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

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
                همه نوشته‌ها
              </Link>
            </header>
            <div className={styles.journalGrid}>
              {journal.map((p, i) => (
                <PostCard key={p.id} post={p} variant={i === 0 ? 'default' : 'row'} />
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
          {(invitedSurvey || isOn('voices')) && (
          <div className={styles.surveyCard}>
            <p className="kicker">نظرت را بگو</p>
            <h2 className={styles.surveyTitle}>{invitedSurvey ? invitedSurvey.title : 'به آبی بگو'}</h2>
            <p>{invitedSurvey?.intro ?? 'نظرت را با یک پیام صوتی کوتاه برای ما بفرست.'}</p>
            <Link href={invitedSurvey ? `/surveys/${invitedSurvey.slug}` : '/voices/record'} className="btn">
              {invitedSurvey ? 'شروع؛ کمتر از یک دقیقه' : 'پیام صوتی'}
            </Link>
          </div>
          )}
        </div>
      </section>
      </HomeFlow>
    </>
  )
}
