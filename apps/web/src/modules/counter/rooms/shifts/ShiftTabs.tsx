'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { KeyGlyph, type MarkName } from '@/modules/counter/components/KeyArt'
import { carryCalendarContext, shiftWorkspaceHref, type ShiftView } from './calendarContext'
import s from './attendance.module.css'

/** Each room's own tabs: «شیفت‌ها» plans the week, «ورود و خروج» keeps the punches and the month's hours. */
const tabs = {
  shifts: [
    ['calendar', 'تقویم شیفت‌ها', 'shifts'],
    ['mine', 'هفته و ماه من', 'today'],
  ],
  attendance: [
    ['clock', 'ثبت ورود و خروج', 'attendance'],
    ['month', 'کارکرد ماه', 'reports'],
  ],
} as const satisfies Record<string, readonly (readonly [ShiftView, string, MarkName])[]>

export function ShiftTabs({ room = 'shifts', view, managesAttendance }: {
  room?: keyof typeof tabs
  view: ShiftView
  managesAttendance: boolean
}) {
  const current = useSearchParams()
  return <nav className={s.tabs} aria-label={room === 'shifts' ? 'دفتر شیفت‌ها' : 'دفتر حضور'}>
    {tabs[room].map(([key, label, mark]) => {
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
