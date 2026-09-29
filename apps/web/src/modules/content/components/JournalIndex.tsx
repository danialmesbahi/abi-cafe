import Link from 'next/link'
import { formatDate, toFaDigits } from '@/lib/persian'
import type { JournalCategory, Post } from '@/payload-types'
import { MediaImage } from '@/ui/MediaImage'
import styles from './journal.module.css'

/**
 * The journal as a magazine issue: a masthead, a lead story set large, then a
 * numbered table of contents. Sections are text tabs, not pills.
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
  return (
    <div className={styles.journal}>
      <header className={`wrap ${styles.masthead}`}>
        <p className={styles.issue}>
          <span>مجلهٔ کافه آبی</span>
          <span>بوشهر</span>
        </p>
        <h1 className={`display tile-cut ${styles.name}`}>{activeCategory ? activeCategory.title : 'مجلهٔ آبی'}</h1>
        {activeCategory?.description ? <p className={styles.lede}>{activeCategory.description}</p> : <p className={styles.lede}>روایت، هنرمندان، جنوب؛ و هرچه در آبی اتفاق می‌افتد.</p>}
        <nav aria-label="بخش‌های مجله" className={styles.sections}>
          <Link href="/journal" aria-current={!activeCategory ? 'page' : undefined}>
            همه
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/journal/category/${c.slug}`} aria-current={activeCategory?.id === c.id ? 'page' : undefined}>
              {c.title}
            </Link>
          ))}
        </nav>
      </header>

      {!lead ? (
        <div className="wrap empty">
          <p className="empty__title">هنوز نوشته‌ای در این بخش نیست.</p>
          <p>به‌زودی. تا آن موقع، سری به منو بزنید.</p>
          <Link href="/menu" className="btn">
            منو
          </Link>
        </div>
      ) : (
        <div className={`wrap ${styles.grid}`}>
          <Link href={`/journal/${lead.slug}`} className={styles.lead}>
            <div className={styles.leadImg}>
              <MediaImage media={lead.cover} priority sizes="(min-width: 900px) 60vw, 100vw" />
            </div>
            <div className={styles.leadText}>
              <p className="kicker">{(lead.category as JournalCategory | null)?.title}</p>
              <h2 className="display">{lead.title}</h2>
              {lead.excerpt && <p>{lead.excerpt}</p>}
              <p className={styles.meta}>
                {lead.publishedAt && formatDate(lead.publishedAt)}
                {lead.readingTime ? `، ${toFaDigits(lead.readingTime)} دقیقه` : ''}
              </p>
            </div>
          </Link>

          {rest.length > 0 && (
            <ol className={styles.toc} start={2}>
              {rest.map((p, i) => (
                <li key={p.id}>
                  <Link href={`/journal/${p.slug}`}>
                    <span className={styles.num}>{toFaDigits(String((page - 1) * 12 + i + 2).padStart(2, '0'))}</span>
                    <span className={styles.tocBody}>
                      <span className={styles.tocKicker}>{(p.category as JournalCategory | null)?.title}</span>
                      <span className={`display ${styles.tocTitle}`}>{p.title}</span>
                      {p.excerpt && <span className={styles.tocDek}>{p.excerpt}</span>}
                      <span className={styles.meta}>{p.publishedAt && formatDate(p.publishedAt)}</span>
                    </span>
                    <span className={styles.thumb}>
                      <MediaImage media={p.cover} sizes="160px" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <nav className={`wrap ${styles.pager}`} aria-label="صفحه‌ها">
          {page > 1 && (
            <Link href={page === 2 ? basePath : `${basePath}?page=${page - 1}`} rel="prev">
              تازه‌تر
            </Link>
          )}
          <span>
            صفحهٔ {toFaDigits(page)} از {toFaDigits(totalPages)}
          </span>
          {page < totalPages && (
            <Link href={`${basePath}?page=${page + 1}`} rel="next">
              قدیمی‌تر
            </Link>
          )}
        </nav>
      )}
    </div>
  )
}
