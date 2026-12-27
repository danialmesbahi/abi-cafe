import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { ChipLink } from '@/ui/Chip'
import s from './pager.module.css'

/**
 * The foot of a guest list that runs over several pages (the journal): every page as a chip, the
 * open one pressed, between «تازه‌تر» and «قدیمی‌تر». Page one lives at `base`, the rest at
 * `base/page/n`. Not drawn for a single page. (The counter's long lists use Pager.)
 */
export function PageLinks({ page, total, base, className }: { page: number; total: number; base: string; className?: string }) {
  if (total < 2) return null
  const at = (n: number) => (n === 1 ? base : `${base}/page/${n}`)
  return (
    <nav className={className ? `${s.links} ${className}` : s.links} aria-label="صفحه‌ها">
      {page > 1 && (
        <Button href={at(page - 1)} variant="ghost" rel="prev">
          تازه‌تر
        </Button>
      )}
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <ChipLink key={n} href={at(n)} on={n === page}>
          {toFaDigits(n)}
        </ChipLink>
      ))}
      {page < total && (
        <Button href={at(page + 1)} variant="ghost" rel="next">
          قدیمی‌تر
        </Button>
      )}
    </nav>
  )
}
