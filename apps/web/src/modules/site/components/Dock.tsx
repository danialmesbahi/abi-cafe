'use client'

import Link from 'next/link'
import { useSitePath } from '@/i18n/useSitePath'
import styles from './chrome.module.css'

const icons = {
  home: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />,
  journal: (
    <>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M9 9h6M9 13h6" />
    </>
  ),
  voices: <path d="M3 12h2l2-5 3 11 3-14 3 10 2-4h3" />,
  surveys: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 10h8" />
    </>
  ),
}

/**
 * Mobile thumb dock. The menu sits in the middle, raised like a stamp, because
 * most phones arrive here from a table. Hidden on the menu itself (the menu's own
 * category rail takes the thumb zone) and inside focused flows.
 */
export function Dock() {
  const path = useSitePath()
  if (path.startsWith('/menu') || path.startsWith('/m') || path.startsWith('/voices/record') || /^\/(surveys|s)\/.+/.test(path)) return null

  const item = (href: string, label: string, icon: keyof typeof icons) => {
    const active = href === '/' ? path === '/' : path.startsWith(href)
    return (
      <Link href={href} className={styles.dockItem} aria-current={active ? 'page' : undefined}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icons[icon]}
        </svg>
        <span>{label}</span>
      </Link>
    )
  }

  return (
    <nav className={styles.dock} aria-label="دسترسی سریع">
      {item('/', 'خانه', 'home')}
      {item('/journal', 'مجله', 'journal')}
      <Link href="/menu" className={styles.dockMenu}>
        <span className="display">منو</span>
      </Link>
      {item('/voices', 'صداها', 'voices')}
      {item('/surveys', 'نظر', 'surveys')}
    </nav>
  )
}
