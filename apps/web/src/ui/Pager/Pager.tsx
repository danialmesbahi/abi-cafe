import { faNum } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Icon } from '@/ui/Icon'
import s from './pager.module.css'

/**
 * The foot of a long list behind the counter: which rows these are, and the links to the ones
 * before and after. `href(page)` writes a page's address. Not drawn while everything fits on one.
 */
export function Pager({ label, page, size, total, href }: { label: string; page: number; size: number; total: number; href: (page: number) => string }) {
  const last = Math.max(1, Math.ceil(total / size))
  if (last < 2) return null
  const at = Math.min(page, last)
  const key = (to: number, say: string, icon: 'chevronRight' | 'chevronLeft') =>
    to < 1 || to > last ? (
      <span className={s.shut} aria-hidden="true">
        <Icon name={icon} size={20} />
      </span>
    ) : (
      <Button surface="staff" tile round href={href(to)} aria-label={say}>
        <Icon name={icon} size={20} />
      </Button>
    )
  return (
    <nav className={s.pager} aria-label={label}>
      {key(at - 1, 'صفحه قبل', 'chevronRight')}
      <span>
        {faNum((at - 1) * size + 1)} تا {faNum(Math.min(total, at * size))} از {faNum(total)}
      </span>
      {key(at + 1, 'صفحه بعد', 'chevronLeft')}
    </nav>
  )
}
