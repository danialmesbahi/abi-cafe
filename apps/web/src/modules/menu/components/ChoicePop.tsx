'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { formatPrice } from '@/lib/persian'
import { lockScroll, unlockScroll } from '@/lib/scrollLock'
import { Button } from '@/ui/Button'
import { choiceRows, defaultPicks, pickOf, signedPrice, type Pick } from '../choices'
import type { MenuItemVM } from '../queries'
import { centerInk } from '../inkCenter'
import styles from './choicePop.module.css'

/** a phone: the slip rises from the bottom of the screen, within the thumb's reach */
const SHEET = '(max-width: 639px)'

/**
 * The barista's order slip, raised by a drink's + key: the drink's drawing on its plate and its
 * name at the head, one row of tiles per choice (which version, which beans, which milk; what each
 * adds under its name), the first one already picked, and a navy key that puts it on the tray
 * with its price. On a phone it rises from the bottom of the screen; elsewhere it stands over the key.
 * It is the key's popover (the page's top layer), so a card's edges never clip it; a tap outside
 * or Esc closes it.
 */
export function ChoicePop({
  id,
  item,
  anchor,
  showPrices,
  onPick,
}: {
  id: string
  item: MenuItemVM
  anchor: RefObject<HTMLElement | null>
  showPrices: boolean
  onPick: (pick: Pick) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rows = choiceRows(item)
  const [picks, setPicks] = useState(() => defaultPicks(item))
  const pick = pickOf(item, picks)
  const price = showPrices ? formatPrice(pick.price) : null

  // above the key when there is room, under it otherwise; never past the screen's edges
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const place = () => {
      const key = anchor.current
      if (!key) return
      if (matchMedia(SHEET).matches) {
        el.style.left = el.style.top = ''
        el.removeAttribute('data-below')
        el.removeAttribute('data-over')
        return
      }
      const r = key.getBoundingClientRect()
      const w = el.offsetWidth
      const h = el.offsetHeight
      const mid = r.left + r.width / 2
      const left = Math.min(Math.max(16, mid - w / 2), window.innerWidth - w - 16)
      const below = r.top - h - 14 < 8
      // too tall for either side (a short screen): it sits over the key, no tail
      const over = below && r.bottom + 14 + h > window.innerHeight - 8
      const x = Math.min(Math.max(18, mid - left), w - 18)
      el.style.left = `${left}px`
      el.style.top = `${over ? Math.max(8, window.innerHeight - h - 8) : below ? r.bottom + 14 : r.top - h - 14}px`
      el.toggleAttribute('data-over', over)
      el.style.setProperty('--tail-x', `${x}px`)
      el.style.setProperty('--tail', `${getComputedStyle(el).direction === 'rtl' ? w - x : x}px`)
      el.toggleAttribute('data-below', below)
    }
    let raf = 0
    // a phone's sheet holds the page still: touches move the slip, never the menu under it
    let locked = false
    const release = () => {
      if (locked) unlockScroll()
      locked = false
    }
    const again = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(place)
    }
    const toggled = (e: Event) => {
      if ((e as ToggleEvent).newState === 'open') {
        setPicks(defaultPicks(item))
        el.removeAttribute('data-torn')
        if (matchMedia(SHEET).matches && !locked) {
          lockScroll()
          locked = true
        }
        place()
        ;(el.querySelector('[aria-pressed="true"]:not(:disabled)') as HTMLElement | null)?.focus({ preventScroll: true })
        window.addEventListener('scroll', again, { passive: true, capture: true })
        window.addEventListener('resize', again)
      } else {
        release()
        window.removeEventListener('scroll', again, { capture: true })
        window.removeEventListener('resize', again)
      }
    }
    el.addEventListener('toggle', toggled)
    return () => {
      cancelAnimationFrame(raf)
      release()
      el.removeEventListener('toggle', toggled)
      window.removeEventListener('scroll', again, { capture: true })
      window.removeEventListener('resize', again)
    }
  }, [anchor, item])

  // the slip slides away, then the drawing flies to the tray
  const put = () => {
    onPick(pick)
    const el = ref.current
    const done = () => {
      el?.hidePopover()
      anchor.current?.focus({ preventScroll: true })
    }
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return done()
    el.setAttribute('data-torn', '')
    el.animate(
      matchMedia(SHEET).matches
        ? [{ transform: 'none' }, { transform: 'translateY(105%) rotate(-2deg)' }]
        : [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-10px) rotate(-4deg)', opacity: 0 }],
      { duration: 240, easing: 'cubic-bezier(.5,0,.75,0)' },
    ).finished.then(done, done)
  }

  return (
    <div ref={ref} id={id} popover="auto" className={styles.pop} role="dialog" aria-label={`انتخاب‌های ${item.title}`}>
      <div className={styles.head}>
        {item.image && (
          <span className={styles.plate} data-tide-on="ink">
            {/* small and lazy: the popover is in every card's page HTML, closed, and a plain eager
                image there was preloaded at full size for each one with the page */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/_next/image.webp?url=${encodeURIComponent(item.image.src)}&w=128&q=75`} alt="" width={64} height={64} loading="lazy" decoding="async" onLoad={(e) => centerInk(e.currentTarget)} />
          </span>
        )}
        <p className={styles.title}>{item.title}</p>
        {item.latinName && <span className={`latin ${styles.latin}`}>{item.latinName}</span>}
      </div>
      {rows.map((r, n) =>
        r.options.length < 2 ? null : (
          <div key={r.name} className={styles.row} role="group" aria-label={r.name}>
            <span className={styles.name}>{r.name}</span>
            <div className={styles.keys}>
              {r.options.map((o, k) => (
                <button
                  key={o.label}
                  type="button"
                  className="toggle"
                  aria-pressed={picks[n] === k}
                  disabled={o.out}
                  onClick={() => setPicks((p) => p.map((x, m) => (m === n ? k : x)))}
                >
                  <span>{o.label}</span>
                  {o.out ? <small>تمام شد</small> : o.note && showPrices ? <small className="num">{signedPrice(o.note)}</small> : null}
                </button>
              ))}
            </div>
          </div>
        ),
      )}
      <div className={styles.foot}>
        <Button className={styles.put} onClick={put}>
          <span>روی سینی</span>
          {price && (
            <span key={price} className={`num ${styles.total}`}>
              {price} تومان
            </span>
          )}
        </Button>
      </div>
    </div>
  )
}
