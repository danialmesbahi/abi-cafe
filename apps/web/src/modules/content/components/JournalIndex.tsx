import Link from 'next/link'
import { toFaDigits } from '@/lib/persian'
import type { JournalCategory, Post } from '@/payload-types'
import { Button } from '@/ui/Button'
import { PostCard } from './PostCard'
import styles from './journal.module.css'

/**
 * Journal index: a clear masthead, section chips, one lead story, then an even grid.
 * Predictable on purpose: people come here to choose something to read.
 */
export function JournalIndex({
  posts,
  categories,
  activeCategory,
  page,
  totalPages,
  basePath,
}: {
  posts: Post[]
  categories: JournalCategory[]
  activeCategory?: JournalCategory | null
  page: number
  totalPages: number
  basePath: string
}) {
  const [lead, ...rest] = posts
  const showLead = page === 1 && lead
  const grid = showLead ? rest : posts

  return (
    <div className={styles.journal}>
      <header className={styles.masthead}>
        <div className="wrap">
          <nav aria-label="مسیر" className={styles.crumbs}>
            <Link href="/">کافه آبی</Link>
            <span aria-hidden="true">/</span>
            {activeCategory ? <Link href="/journal">مجله</Link> : <span aria-current="page">مجله</span>}
          </nav>
          <h1 className={`display ${styles.title}`}>{activeCategory ? activeCategory.title : 'مجله آبی'}</h1>
          <p className={styles.lede}>{activeCategory?.description || 'روایت‌های کافه، معرفی هنرمندان، و فرهنگ و طعم‌های بوشهر.'}</p>
        </div>
      </header>

      <nav className={styles.chipsBar} aria-label="بخش‌های مجله">
        <div className={`wrap ${styles.chips}`}>
          <Link href="/journal" className={styles.chip} aria-current={!activeCategory ? 'page' : undefined}>
            همه
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/journal/category/${c.slug}`} className={styles.chip} aria-current={activeCategory?.id === c.id ? 'page' : undefined}>
              {c.title}
            </Link>
          ))}
        </div>
      </nav>

      <div className="wrap">
        {!lead ? (
          <div className="empty">
            <p className="empty__title">هنوز نوشته‌ای در این بخش نیست.</p>
            <p>به‌زودی. تا آن موقع، سری به بخش‌های دیگر بزنید.</p>
            <Button href="/journal" variant="blue">
              همه نوشته‌ها
            </Button>
          </div>
        ) : (
          <>
            {showLead && (
              <div className={styles.lead}>
                <PostCard post={lead} variant="lead" priority heading="h2" />
              </div>
            )}
            {grid.length > 0 && (
              <div className={styles.grid} data-reveal-kids>
                {grid.map((p) => (
                  <PostCard key={p.id} post={p} heading="h2" />
                ))}
              </div>
            )}
          </>
        )}

        {totalPages > 1 && (
          <nav className={styles.pager} aria-label="صفحه‌ها">
            {page > 1 && (
              <Link href={page === 2 ? basePath : `${basePath}/page/${page - 1}`} rel="prev" className={styles.pageBtn}>
                تازه‌تر
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={n === 1 ? basePath : `${basePath}/page/${n}`} className={styles.pageNum} aria-current={n === page ? 'page' : undefined}>
                {toFaDigits(n)}
              </Link>
            ))}
            {page < totalPages && (
              <Link href={`${basePath}/page/${page + 1}`} rel="next" className={styles.pageBtn}>
                قدیمی‌تر
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  )
}
