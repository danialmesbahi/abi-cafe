import { Lenj } from './Lenj'
import s from './harborwait.module.css'

/**
 * What a page shows while it is on its way (the `loading.tsx` of the site and of the staff
 * space): a lenj rocking on a line of sea. It takes the page's place at once, so a press
 * always answers immediately.
 */
export function HarborWait({ tone = 'day', label = 'دارد می‌رسد…' }: { tone?: 'day' | 'night'; label?: string }) {
  return (
    <div className={s.wait} data-tone={tone} role="status" aria-live="polite">
      <span className={s.boat} aria-hidden="true">
        <Lenj size={54} ink={tone === 'night' ? 'var(--cream)' : 'var(--abi-900)'} sail={tone === 'night' ? 'var(--abi-700)' : '#fff'} />
      </span>
      <span className={s.sea} aria-hidden="true" />
      <span className={s.label}>{label}</span>
    </div>
  )
}
