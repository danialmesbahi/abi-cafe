import Link from 'next/link'
import type { AttendanceSection } from './attendanceRoute'
import s from './attendanceMonth.module.css'

export function AttendanceSections({ section, manager, reportLabel = 'گزارش فردی', href }: {
  section: AttendanceSection
  manager: boolean
  reportLabel?: string
  href: (section: AttendanceSection) => string
}) {
  const sections: { key: AttendanceSection; name: string }[] = [{ key: 'report', name: reportLabel }]
  if (manager) sections.push({ key: 'team', name: 'کارکرد تیم' })
  sections.push({ key: 'queue', name: manager ? 'بررسی نوبت‌های حضور' : 'پیگیری نوبت‌های من' })
  return <nav className={s.sections} aria-label="بخش‌های کارکرد ماه">
    {sections.map(({ key, name }) => <Link key={key} href={href(key)} scroll={false}
      aria-current={key === section ? 'page' : undefined}>{name}</Link>)}
  </nav>
}
