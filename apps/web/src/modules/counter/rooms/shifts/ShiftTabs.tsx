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

export function ShiftTabs({ view, managesAttendance }: { view: ShiftView; managesAttendance: boolean }) {
  const current = useSearchParams()
  return <nav className={s.tabs} aria-label="دفتر شیفت‌ها">
    {tabs.map(([key, label, mark]) => {
      const query = key === view ? new URLSearchParams(current) : carryCalendarContext(new URLSearchParams(), current, view, key)
      if (key !== 'calendar') query.set('view', key)
      if (key === 'month' && view !== 'month' && managesAttendance) query.set('section', 'team')
      const href = shiftWorkspaceHref(query)
      const content = <><KeyGlyph name={mark} size={18} />{label}</>
      // Enter with a fresh report document so an in-flight scheduling refresh cannot replace its open controls.
      if (key === 'month' && view !== 'month') return <a key={key} href={href}>{content}</a>
      return <Link key={key} href={href} aria-current={view === key ? 'page' : undefined}>{content}</Link>
    })}
  </nav>
}
