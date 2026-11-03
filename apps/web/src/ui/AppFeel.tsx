'use client'

import { useEffect } from 'react'

/** Form fields keep their own behaviour: typing, selecting, pasting. */
const FIELD = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])'
/** Reading text that may be quoted (a journal article): its words select and copy, its pictures don't. */
const WORDS = '[data-selectable]'
const isWords = (el: Element) => el.closest(WORDS) !== null && !el.closest('img, picture, svg, video, a')

/**
 * Abi behaves like an app, not a document: nothing is picked up and dragged out (pictures,
 * links), and on a touch screen a long press opens no «save image / open link» menu (a mouse's
 * right click still does). Text selection and the iOS callout are off in global.css; form
 * fields are left alone, and a journal article's words ([data-selectable]) can be selected and
 * copied. Focus rings are for the keyboard: they show once Tab or an arrow key is used and hide
 * again at the next touch or click (html[data-keys], global.css), so a tap never leaves a red rim
 * on a key or a card. Mounted once per root layout (the site and the staff space).
 */
export function AppFeel() {
  useEffect(() => {
    let touch = false
    const html = document.documentElement
    const pointer = (e: PointerEvent) => {
      touch = e.pointerType !== 'mouse'
      delete html.dataset.keys
    }
    const keys = (e: KeyboardEvent) => {
      if (e.key === 'Tab' || e.key.startsWith('Arrow')) html.dataset.keys = ''
    }
    const drag = (e: DragEvent) => {
      const el = e.target instanceof Element ? e.target : e.target instanceof Node ? e.target.parentElement : null
      if (el && (el.closest(FIELD) || el.closest('[draggable="true"]') || isWords(el))) return
      e.preventDefault()
    }
    // a long press on an article's words selects them (and offers «copy»); on anything else, nothing
    const menu = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target : null
      if (!touch || (el && (el.closest(FIELD) || isWords(el)))) return
      e.preventDefault()
    }
    document.addEventListener('pointerdown', pointer, { capture: true, passive: true })
    document.addEventListener('dragstart', drag, { capture: true })
    document.addEventListener('contextmenu', menu, { capture: true })
    document.addEventListener('keydown', keys, { capture: true })
    return () => {
      document.removeEventListener('keydown', keys, { capture: true })
      document.removeEventListener('pointerdown', pointer, { capture: true })
      document.removeEventListener('dragstart', drag, { capture: true })
      document.removeEventListener('contextmenu', menu, { capture: true })
    }
  }, [])
  return null
}
