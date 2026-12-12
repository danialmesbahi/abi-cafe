'use client'

import { useCallback, useEffect, useId, useRef, useState, type RefObject } from 'react'
import styles from './rooms.module.css'

/* The small things every room shares: a sheet that opens like a drawer, a receipt-toast that
   answers every action at once (with «برگردون» when an action can be undone). */

export function useDialog(open: boolean, onClose: () => void, initialFocus?: RefObject<HTMLElement | null>) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      initialFocus?.current?.focus({ preventScroll: true })
    }
    if (!open && d.open) d.close()
  }, [open, initialFocus])
  return {
    ref,
    onCancel: (e: React.SyntheticEvent) => {
      e.preventDefault()
      onClose()
    },
    onClick: (e: React.MouseEvent) => {
      if (e.target === ref.current) onClose()
    },
  }
}

export type Toast = { text: string; tone?: 'error'; undo?: () => void; undoLabel?: string }

export function useToast({ keepUndo = false }: { keepUndo?: boolean } = {}) {
  const [toast, setToast] = useState<Toast | null>(null)
  useEffect(() => {
    if (!toast || (keepUndo && toast.undo)) return
    const t = setTimeout(() => setToast(null), toast.undo ? 6500 : 4000)
    return () => clearTimeout(t)
  }, [keepUndo, toast])
  const say = useCallback((text: string, undo?: () => void, undoLabel?: string) => setToast({ text, undo, undoLabel }), [])
  const fail = useCallback((text: string) => setToast({ text, tone: 'error' }), [])
  const view = toast ? (
    <div className={styles.toast} role="status" data-tone={toast.tone}>
      <span>{toast.text}</span>
      {toast.undo && (
        <button type="button" className={styles.undo} onClick={() => (toast.undo!(), setToast(null))}>
          {toast.undoLabel ?? 'برگردون'}
        </button>
      )}
      {keepUndo && toast.undo && <button type="button" className={styles.dismissToast} aria-label="بستن پیام ثبت"
        onClick={() => setToast(null)}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 6 12 12M6 18 18 6" strokeLinecap="round" />
        </svg>
      </button>}
    </div>
  ) : null
  return { say, fail, view }
}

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
  className?: string
  focusTitle?: boolean
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useDialog(open, onClose, focusTitle ? heading : undefined)
  const id = useId()
  return (
    <dialog className={[styles.sheet, className].filter(Boolean).join(' ')} data-wide={wide || undefined} data-tone={tone} {...dialog} aria-labelledby={id}>
      {open && (
        <>
          <div className={styles.sheetHead}>
            <div className={styles.sheetTop}>
              <h2 id={id} className={styles.sheetTitle} ref={heading} tabIndex={focusTitle ? -1 : undefined}>
                {title}
              </h2>
              <button type="button" className={styles.close} data-sheet-close onClick={onClose} aria-label="بستن">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            {bar && <div className={styles.sheetBar}>{bar}</div>}
          </div>
          <div className={styles.sheetBody} data-footer={footer ? true : undefined}>
            <div className={styles.sheetIn}>{children}</div>
          </div>
          {footer && <div className={styles.sheetFooter}>{footer}</div>}
        </>
      )}
    </dialog>
  )
}

export const faNum = (n: number) => n.toLocaleString('fa-IR')
/** «۸۵٬۰۰۰» */
export const faMoney = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 0 })
