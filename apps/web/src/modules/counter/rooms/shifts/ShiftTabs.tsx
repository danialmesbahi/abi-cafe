'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { KeyGlyph } from '@/modules/counter/components/KeyArt'
import { carryCalendarContext, shiftWorkspaceHref, type ShiftView } from './calendarContext'
import s from './attendance.module.css'

const tabs = [
  ['calendar', 'تقویم شیفت‌ها', 'shifts'],
  ['clock', 'ورود و خروج', 'clock-code'],
  ['month', 'کارکرد ماه', 'reports'],
] as const

export function ShiftTabs({ view }: { view: ShiftView }) {
  const current = useSearchParams()
  return <nav className={s.tabs} aria-label="دفتر شیفت‌ها">
    {tabs.map(([key, label, mark]) => {
      const query = key === view ? new URLSearchParams(current) : carryCalendarContext(new URLSearchParams(), current, view, key)
      if (key !== 'calendar') query.set('view', key)
      return <Link key={key} href={shiftWorkspaceHref(query)} aria-current={view === key ? 'page' : undefined}>
        <KeyGlyph name={mark} size={18} />{label}
      </Link>
    })}
  </nav>
}
