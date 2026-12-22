'use client'

import { useId, useRef } from 'react'
import { CloseKey } from '@/ui/CloseKey'
import { useDialog } from './useDialog'
import styles from './sheet.module.css'

/**
 * A sheet: a drawer from the bottom on phones, a card in the middle on wide screens. Its head
 * stays put and only what is under it scrolls. «night» is the side panel itself, risen (as the
 * sections sheet); «paper» is a receipt, for the forms.
 */
export function Sheet({
  open,
  onClose,
  title,
  wide,
  tone,
  bar,
  lead,
  className,
  focusTitle,
  footer,
  children,
}: {
  open: boolean
  onClose: () => void
  title: React.ReactNode
  wide?: boolean
  tone?: 'paper' | 'night'
  /** what stays in the head under the title while the body scrolls (a search) */
  bar?: React.ReactNode
  /** what stands before the title in the head (a person's face) */
  lead?: React.ReactNode
  className?: string
  focusTitle?: boolean
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useDialog(open, onClose, { focus: focusTitle ? heading : undefined })
  const id = useId()
  return (
    <dialog className={[styles.sheet, className].filter(Boolean).join(' ')} data-wide={wide || undefined} data-tone={tone} {...dialog} aria-labelledby={id}>
      {open && (
        <>
          <div className={styles.sheetHead}>
            <div className={styles.sheetTop}>
              {lead}
              <h2 id={id} className={styles.sheetTitle} ref={heading} tabIndex={focusTitle ? -1 : undefined}>
                {title}
              </h2>
              <CloseKey variant={tone === 'night' ? 'tile' : 'soft'} data-sheet-close onClick={onClose} />
            </div>
            {bar && <div className={styles.sheetBar}>{bar}</div>}
          </div>
          <div className={styles.sheetBody} data-sheet-body data-footer={footer ? true : undefined}>
            <div className={styles.sheetIn}>{children}</div>
          </div>
          {footer && <div className={styles.sheetFooter}>{footer}</div>}
        </>
      )}
    </dialog>
  )
}

/** The keys at the foot of a sheet's form (save, cancel), on the receipt's dashed rule. */
export function SheetActions({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={[styles.sheetActions, className].filter(Boolean).join(' ')}>{children}</div>
}

/** The sheet's own frame, for a dialog that draws its own head inside it (the voices' deck). */
export const sheetFrame = styles.sheet

