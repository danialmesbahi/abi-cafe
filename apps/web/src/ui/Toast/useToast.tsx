'use client'

import { useCallback, useEffect, useState } from 'react'
import { CloseKey } from '@/ui/CloseKey'
import styles from './toast.module.css'

export type Toast = { text: string; tone?: 'error'; undo?: () => void; undoLabel?: string }

/**
 * The staff space's receipt-toast: every action answers at once (`say`), with «برگردون» when it can
 * be undone, or in red when it failed (`fail`). Render `view` once in the room.
 * `keepUndo` keeps an undoable receipt until it is used or dismissed.
 */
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
      {keepUndo && toast.undo && <CloseKey variant="bare" className={styles.dismissToast} label="بستن پیام ثبت" onClick={() => setToast(null)} />}
    </div>
  ) : null
  const clear = useCallback(() => setToast(null), [])
  return { say, fail, clear, view }
}
