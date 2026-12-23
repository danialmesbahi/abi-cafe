import type { Metadata } from 'next'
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
import { SpotlightWall } from '@/modules/site/components/SpotlightWall'
import { HarborHero } from '@/modules/site/components/HarborHero'
import { daypartNow } from '@/modules/site/daypart'
import { HomeFlow } from '@/modules/site/components/HomeFlow'
import { HomeInstall } from '@/modules/site/components/HomeInstall'
import { InstagramShelf } from '@/modules/site/components/InstagramShelf'
import { getInstagramProfile } from '@/modules/site/instagram'
import { getInstagramFeed } from '@/modules/site/instagramFeed'
import { INSTAGRAM_SAMPLE } from '@/modules/site/instagramSample'
import { getHomePage, getSiteSettings } from '@/modules/site/queries'
import { homeOrder } from '@/modules/site/sections'
import { HomeAsk } from '@/modules/surveys/components/HomeAsk'
import { getOpenSurveys } from '@/modules/surveys/queries'
import { offSections } from '@/modules/engine/server'
import type { SectionId } from '@/modules/engine/sections'
import { PhoneCorner } from '@/modules/voices/components/PhoneCorner'
import { countPublicVoices, getPublicVoices } from '@/modules/voices/queries'
import type { Post } from '@/payload-types'
import { MenuKey } from '@/ui/HeroLinks'
import { Button } from '@/ui/Button'
import { Empty } from '@/ui/Empty'
import { Kicker } from '@/ui/Kicker'
import styles from './home.module.css'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: { canonical: '/' }, openGraph: og('/') }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [home, site, menu, posts, voices, shelf, surveys, records, off] = await Promise.all([
    getHomePage(locale),
    getSiteSettings(locale),
    getMenu(locale),
    getPosts({ limit: 3 }),
    getPublicVoices({ limit: 12 }),
    countPublicVoices(),
    getOpenSurveys(),
    getRecords(locale),
    offSections(),
  ])
  // sections switched off in «موتورخانه» leave the home page too
  const isOn = (id: SectionId) => !off.includes(id)
  const [igFeed, igProfile] = isOn('instagram') && site.instagram ? await Promise.all([getInstagramFeed(), getInstagramProfile(site.instagram)]) : [null, null]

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
      <HarborHero headline={home.headline || 'آبی منتظرته'} place={`${site.name || 'کافه آبی'}، کافه هنری در ${site.city || 'بوشهر'}`} lede={home.lede} note={home.announcement} initialPart={daypartNow()} />

      {/* Everything below the door, in the order «صفحه اول» chose (the numbers are the default order) */}
      <HomeFlow order={homeOrder(home.sections)} className={styles.flow}>

      {/* 2 · Today's picks: seasonal items as compact night-blue cards under the title, then the
          day's choices as the menu's own cards (the hero stays the only full-width moment) */}
      <section data-slot="today" className={styles.today} aria-labelledby="today-title">
        <div className="wrap" data-reveal>
          <header className={styles.head}>
            <div className={styles.headText}>
              <Kicker>پیشنهاد امروز</Kicker>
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
        <div className={`wrap ${styles.musicWrap}`} data-reveal>
          <header className={styles.musicHead}>
            <Kicker className={styles.musicKicker}>گرامافون آبی</Kicker>
            <h2 id="music-title" className={`display ${styles.musicTitle}`}>
              یک صفحه بگذار
            </h2>
            <p className={styles.musicLede}>
              موسیقی‌ای که مال خود آبی است. صفحه را از جعبه بردار، روی گرامافون بگذار و گوش کن؛ حتی وقتی در سایت می‌گردی، می‌چرخد.
            </p>
          </header>
          {records.length > 0 ? <Gramophone records={records} /> : <Empty line className={styles.musicEmpty}>صفحه‌های آبی به‌زودی می‌رسند.</Empty>}
        </div>
      </section>
      )}

      {/* 4 · Light the wall */}
      <section data-slot="wall" className={styles.wallSection} aria-labelledby="wall-title">
        <div className={`wrap ${styles.wallGrid}`} data-reveal-kids>
          <SpotlightWall src="/brand/scenes/wall.webp" alt="تصویرسازی دیوار پرتره‌های کافه آبی: نه پرتره رنگی روی زمینه‌های زرد، آبی و قرمز" />
          <div className={styles.wallText}>
            <Kicker className={styles.wallKicker}>روی دیوار</Kicker>
            <h2 id="wall-title" className={styles.wallTitle}>
              دیوار را روشن کن
            </h2>
            {home.wallText && <p className={styles.wallBody}>{home.wallText}</p>}
            {home.wallArtist && <p className={styles.wallArtist}>{home.wallArtist}</p>}
            {isOn('journal') && (
            <Button
              href={home.wallLink && typeof home.wallLink === 'object' && home.wallLink.slug ? `/journal/${home.wallLink.slug}` : '/journal/category/artists'}
              variant="cream"
            >
              هنرمندان آبی <span className="arrow arrow--fwd" aria-hidden="true" />
            </Button>
            )}
          </div>
        </div>
      </section>

      {/* 5 · The phone corner: a guest on the line to hear, an empty chair to answer from */}
      {isOn('voices') && (
      <section data-slot="phone" className={styles.phone} aria-labelledby="phone-title">
        <div className="wrap">
          <header className={styles.head}>
            <div className={styles.headText}>
              <Kicker>صداهای آبی</Kicker>
              <h2 id="phone-title" className={`display ${styles.h2}`}>
                یک نفر پشت خط است
              </h2>
              <p className={styles.phoneLede}>مهمان‌های آبی اینجا از دلشان گفته‌اند. گوشی را بردار و گوش کن؛ بعد اگر خواستی، تو هم چیزی بگو.</p>
            </div>
          </header>
          <PhoneCorner voices={voices} total={shelf} />
        </div>
      </section>
      )}

      {/* 6 · The café's latest Instagram posts, from our own shelf (modules/site/instagramFeed.ts) */}
      {isOn('instagram') && site.instagram && (
        <section data-slot="instagram" className={styles.instagram} aria-labelledby="instagram-title">
          <div className="wrap" data-reveal>
            <InstagramShelf handle={site.instagram} feed={igFeed ?? INSTAGRAM_SAMPLE} profile={igProfile} titleId="instagram-title" />
          </div>
        </section>
      )}

      {/* 7 · Journal */}
      {journal.length > 0 && (
        <section data-slot="journal" className={styles.journal} aria-labelledby="journal-title">
          <div className="wrap">
            <header className={styles.head} data-reveal>
              <div>
                <Kicker>مجله</Kicker>
                <h2 id="journal-title" className={styles.h2}>
                  تازه‌ها از آبی
                </h2>
              </div>
              <Button href="/journal" variant="ghost">
                همه نوشته‌ها
              </Button>
            </header>
            <div className={styles.journalGrid} data-reveal-kids>
              {journal.map((p, i) => (
                <PostCard key={p.id} post={p} variant={i === 0 ? 'default' : 'row'} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8 · Your say: «به آبی بگو», the survey's first question and the other ways to tell the café something (the
          address and hours live in the footer and the café's schema on every page) */}
      {(invitedSurvey || isOn('voices') || site.instagram || site.mapUrl || site.profiles?.length) && (
        <section data-slot="visit" className={styles.visit} aria-labelledby="ask-title">
          <div className="wrap" data-reveal>
            <HomeAsk survey={invitedSurvey} voices={isOn('voices')} site={site} titleId="ask-title" />
          </div>
        </section>
      )}
      </HomeFlow>

      {/* Last, just above the footer and outside the chosen order: Abi as an app on the guest's
          own phone (the steps differ per phone; opened as the app, it is not there) */}
      <HomeInstall />
    </>
  )
}
