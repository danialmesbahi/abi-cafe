import Image from 'next/image'
import { jalaliDayMonth } from '@/lib/jalali'
import { toFaDigits } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import type { InstagramFeed, InstagramPost } from '../instagramFeed'
import type { InstagramProfile } from '../instagram'
import styles from './instagramShelf.module.css'

/**
 * «تازه‌های گالری»: the café's latest Instagram posts as a bento (the newest large, three beside it)
 * with the page's own card that invites guests to follow. Real photos are allowed here only.
 * Pictures come from our own shelf (`instagramFeed.ts`), never from Instagram, so guests in Iran
 * load them; without posts the card stands alone. Server component: hover and focus are CSS.
 */

const KIND: Record<InstagramPost['kind'], string> = { image: 'عکس', video: 'ریلز', album: 'چند عکس' }
const NEW_DAYS = 3

const Glyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)
const Out = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16.5 7.5l-9 9M7.5 8.5v8h8" />
  </svg>
)
const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 5.5v13l10.5-6.5z" />
  </svg>
)
const Album = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3h11a3 3 0 0 1 3 3v11h-2V6a1 1 0 0 0-1-1H7zM3 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
)

function Post({ post, big, today }: { post: InstagramPost; big?: boolean; today: string }) {
  const day = tehranDate(new Date(post.takenAt))
  const when = toFaDigits(jalaliDayMonth(day))
  const fresh = (Date.parse(today) - Date.parse(day)) / 864e5 < NEW_DAYS
  const what = post.caption || KIND[post.kind]
  return (
    <a
      className={`${styles.post} ${big ? styles.big : ''}`}
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${what}، ${KIND[post.kind]}، ${when}، در اینستاگرام`}
    >
      <Image
        className={styles.img}
        src={`/api/public/instagram/post/${post.id}`}
        alt=""
        fill
        sizes={big ? '(min-width: 700px) 38rem, 100vw' : '(min-width: 700px) 19rem, 33vw'}
      />
      {post.kind !== 'image' && <span className={styles.kind}>{post.kind === 'video' ? <Play /> : <Album />}</span>}
      {fresh && <span className={styles.fresh}>تازه</span>}
      <span className={styles.over}>
        {big && post.caption && <span className={styles.caption}>{post.caption}</span>}
        <span className={styles.meta}>
          <span>
            {KIND[post.kind]}، {when}
          </span>
          <span className={styles.see}>
            دیدن <Out />
          </span>
        </span>
      </span>
    </a>
  )
}

export function InstagramShelf({
  handle,
  feed,
  profile,
  titleId,
}: {
  handle: string
  feed: InstagramFeed | null
  profile: InstagramProfile | null
  titleId: string
}) {
  const url = `https://www.instagram.com/${encodeURIComponent(handle)}/`
  const posts = feed?.posts.slice(0, 4) ?? []
  const account = feed?.account
  const name = profile?.name || 'کافه آبی'
  const followers = account?.followers != null ? toFaDigits(account.followers) : profile?.followers && toFaDigits(profile.followers)
  const count = account?.posts != null ? toFaDigits(account.posts) : profile?.posts && toFaDigits(profile.posts)
  const today = tehranDate()

  return (
    <div className={styles.shelf}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <Glyph />
          اینستاگرام {name}
        </p>
        <h2 id={titleId} className={`display ${styles.title}`}>
          تازه‌های گالری
        </h2>
        <p className={styles.lede}>آثار هنری کافه، هنرمندهای گالری و تازه‌های آبی، همان روزی که در صفحه ما می‌آیند.</p>
      </header>

      <div className={`${styles.bento} ${!posts.length ? styles.alone : posts.length < 4 ? styles.few : ''}`}>
        {posts.map((p, i) => (
          <Post key={p.id} post={p} big={i === 0} today={today} />
        ))}
        <div className={styles.card}>
          <span className={styles.ring}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a 100px picture from our own route that falls back to the café's mark */}
            <img src="/api/public/instagram/avatar" alt="" width={64} height={64} loading="lazy" decoding="async" />
          </span>
          <b className={styles.name}>{name}</b>
          <span className={styles.handle} dir="ltr">
            @{handle}
          </span>
          {account?.bio && <p className={styles.bio}>{account.bio}</p>}
          {(followers || count) && (
            <span className={styles.stats}>
              {count && (
                <span>
                  <b>{count}</b> پست
                </span>
              )}
              {followers && (
                <span>
                  <b>{followers}</b> دنبال‌کننده
                </span>
              )}
            </span>
          )}
          <a className={`btn btn--cream ${styles.follow}`} href={url} target="_blank" rel="noopener noreferrer">
            <Glyph />
            دنبال کنید
          </a>
        </div>
      </div>
    </div>
  )
}
