'use client'

import { Glyph, type GlyphName } from './glyphs'
import { fa } from './memberDates'
import s from './profile.module.css'

export type AboutTarget = 'points' | 'path' | 'leagues' | 'perks' | 'activity' | 'settings'

/**
 * Everything the card does, in seven short tiles; each takes you to where it lives. Only what is
 * built is said; what is not yet says «به‌زودی». `rate`: tomans per point, from the manager's rules.
 * `rows`: plain lines inside one card (signing in) instead of a tile each.
 */
export function CardAbout({ rate, cap, onGo, rows, perks }: { rate: number; cap?: number; onGo?: (to: AboutTarget) => void; rows?: boolean; perks?: boolean }) {
  const items: { icon: GlyphName; title: string; line: string; to: AboutTarget; soon?: string }[] = [
    { icon: 'stamp', title: 'صدف سر صندوق', line: `کدت را نشان بده؛ هر ${fa(rate)} تومان خرید یک صدف${cap ? `، تا ${fa(cap)} مهر در روز` : ''}.`, to: 'points' },
    { icon: 'road', title: 'راه تا لیگ بعد', line: 'صدف به‌اضافه چند کار ساده. هر لیگ کارت خودش را دارد، از موج تا نهنگ.', to: 'path' },
    { icon: 'rank', title: 'لیگ‌ها و قاعده‌هایشان', line: 'خط ورود و خط ماندن هر لیگ، و اینکه کی بالا می‌روی یا پایین می‌آیی.', to: 'leagues' },
    { icon: 'face', title: 'چهره و اسم تو', line: 'یکی از شخصیت‌های آبی یا عکس خودت، روی کارتت.', to: 'settings', soon: 'زیر صداها و سر میز بازی: به‌زودی' },
    { icon: 'list', title: 'همه کارهایت', line: 'مهرها، صداها، بازی‌ها و لیگ‌هایت، یک‌جا.', to: 'activity' },
    { icon: 'card', title: 'کارت چاپی', line: 'با همان کد ثابت. از تنظیمات بخواه.', to: 'settings' },
    perks
      ? { icon: 'gift', title: 'مزیت‌ها و هدیه‌ها', line: 'هر لیگ مزیت‌های خودش را دارد و رسیدن به آن یک هدیه سر صندوق.', to: 'perks' }
      : { icon: 'gift', title: 'جایزه‌ها', line: 'هر کار و هر لیگ جایزه دارد.', to: 'path', soon: 'متن جایزه‌ها: به‌زودی' },
  ]
  return (
    <ul className={rows ? s.aboutRows : s.about}>
      {items.map((it) => {
        const inner = (
          <>
            <span className={s.mark}>
              <Glyph name={it.icon} />
            </span>
            <span className={s.rowText}>
              <b>{it.title}</b>
              <small>{it.line}</small>
              {it.soon && <small className={s.soonLine}>{it.soon}</small>}
            </span>
          </>
        )
        return (
          <li key={it.title}>
            {onGo ? (
              <button type="button" className={`lift-card ${s.aboutTile}`} onClick={() => onGo(it.to)}>
                {inner}
              </button>
            ) : (
              <div className={rows ? s.aboutRow : s.aboutTile}>{inner}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
