/** Primary navigation. One definition drives header, overlay, dock and footer. */
export const NAV = [
  { href: '/menu', label: 'منو', hint: 'نوشیدنی‌ها، کیک‌ها، ویژه‌های امروز', key: 'menu' },
  { href: '/journal', label: 'مجله', hint: 'روایت، هنرمندان، جنوب', key: 'journal' },
  { href: '/voices', label: 'صداها', hint: 'صدای آدم‌های آبی را بشنو، صدای خودت را بگذار', key: 'voices' },
  { href: '/surveys', label: 'نظر بده', hint: 'یک دقیقه با آبی', key: 'surveys' },
] as const

export type NavKey = (typeof NAV)[number]['key'] | 'home'
