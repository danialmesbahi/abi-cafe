'use client'

import { useEffect, useId, useRef, useTransition } from 'react'
import { Button } from '@/ui/Button'
import { EditPanel } from '@/ui/EditPanel'
import type { DeskCategory, DeskItem, DeskShelf } from './data'
import { GuestCard } from './ItemPanel'
import { NIGHT } from './night'
import P from './itemPanel.module.css'

/**
 * The moment after a new item is added: its card as guests see it now, what it still lacks, and the
 * three ways on (another in the same category, finish this one, back to the list). «برگردون» takes it off.
 */
export function AddedItem({
  item,
  wide,
  category,
  shelves,
  showPrices,
  onAnother,
  onFinish,
  onClose,
  onUndo,
}: {
  item: DeskItem
  wide: boolean
  category?: DeskCategory
  shelves: DeskShelf[]
  showPrices: boolean
  onAnother: () => void
  onFinish: () => void
  onClose: () => void
  onUndo: () => Promise<void>
}) {
  const titleId = useId()
  const [undoing, start] = useTransition()
  const first = useRef<HTMLHeadingElement>(null)
  useEffect(() => first.current?.focus({ preventScroll: true }), [])
  const hidden = item.status === 'hidden'
  const lacks = [!item.image && 'تصویر', !item.description.trim() && 'توضیح', item.price === null && !item.variants.some((v) => v.price !== null) && 'قیمت', (item.strength === null || item.sweetness === null) && 'جای روی نقشه طعم'].filter(Boolean) as string[]
  return (
    <EditPanel as="div" className={P.panel} role={wide ? 'region' : 'dialog'} aria-modal={wide ? undefined : true} aria-labelledby={titleId}>
      <div className={`${P.added} ${NIGHT}`}>
        <h3 id={titleId} ref={first} tabIndex={-1} className={P.addedTitle}>
          {hidden ? `«${item.title}» ساخته شد` : `«${item.title}» روی منو نشست`}
        </h3>
        <div className={P.landing}>
          <GuestCard d={item} category={category} shelves={shelves} showPrices={showPrices} />
        </div>
        <p className={P.addedNote}>
          {hidden ? 'پنهان است؛ با کلید «روی منو» نشان مهمان‌ها بده.' : 'مهمان‌ها همین حالا می‌بینندش.'}
          {lacks.length > 0 && ` هنوز ندارد: ${lacks.join('، ')}.`}
        </p>
        <div className={P.addedKeys}>
          <Button surface="staff" onClick={onAnother} disabled={undoing}>
            یکی دیگر{category && ` در «${category.title}»`}
          </Button>
          <Button surface="staff" variant="ghost" onClick={onFinish} disabled={undoing}>
            {lacks.length ? 'کامل کردنش' : 'باز کردنش'}
          </Button>
          <Button surface="staff" variant="ghost" onClick={onClose} disabled={undoing}>
            برگشت به فهرست
          </Button>
        </div>
        <Button surface="staff" variant="text" size="small" disabled={undoing} onClick={() => start(onUndo)}>
          {undoing ? 'در حال برگرداندن…' : 'برگردون، اشتباه شد'}
        </Button>
      </div>
    </EditPanel>
  )
}
