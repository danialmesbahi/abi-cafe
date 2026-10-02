'use client'

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Logo } from '@/ui/Logo'
import { NAV_ITEMS } from './icons'
import s from './menus.module.css'

type Style = 'paper' | 'awning' | 'sea' | 'notebook'

/**
 * One phone-sized menu, four ways of arriving. The bar and the list are shared; only the
 * entrance, the surface and the way items land differ, so the comparison is fair.
 */
export function MenuStudy({ style }: { style: Style }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => {
    setOpen(false)
    toggle.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => first.current?.focus({ preventScroll: true }), 180)
    const k = (e: KeyboardEvent) => e.key === 'Escape' && close()
    addEventListener('keydown', k)
    return () => {
      clearTimeout(t)
      removeEventListener('keydown', k)
    }
  }, [open, close])

  return (
    <>
      <div className={s.topBar}>
        <Logo variant="paper" height={24} decorative />
        <span className={`display ${s.word}`}>کافه آبی</span>
        <button ref={toggle} type="button" className={s.open} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          فهرست
          <span className={s.openLines} aria-hidden="true" />
        </button>
      </div>

      <div className={`${s.layer} ${s[style]}`} data-open={open || undefined} role="dialog" aria-modal="true" aria-label="فهرست سایت" inert={!open}>
        <Surface style={style} />
        <div className={s.content}>
          <button type="button" className={s.close} aria-label="بستن فهرست" onClick={close}>
            <span aria-hidden="true">×</span>
          </button>
          <ol className={s.list}>
            {NAV_ITEMS.map((n, i) => (
              <li key={n.key} style={{ '--i': i } as React.CSSProperties}>
                <button ref={i === 0 ? first : undefined} type="button" className={s.item} onClick={close}>
                  <span className={s.num}>{toFaDigits(String(i).padStart(2, '0'))}</span>
                  <span className={`display ${s.label}`}>{n.label}</span>
                  <span className={s.hint}>{n.hint}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  )
}

function Surface({ style }: { style: Style }) {
  switch (style) {
    case 'paper':
      return (
        <>
          <span className={s.frame} aria-hidden="true" />
          <span className={s.sheet} aria-hidden="true" />
        </>
      )
    case 'awning':
      return (
        <>
          <span className={s.window} aria-hidden="true" />
          <span className={s.canopy} aria-hidden="true" />
        </>
      )
    case 'sea':
      return (
        <span className={s.water} aria-hidden="true">
          <img src="/brand/hero/dhow.webp" alt="" className={s.lenj} />
        </span>
      )
    case 'notebook':
      return (
        <span className={s.page} aria-hidden="true">
          <span className={s.ring} />
        </span>
      )
  }
}
