/** Line icons for the lab's navigation studies (24px grid, currentColor). */
const base = (size = 22) =>
  ({
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }) as const

export type IconName = 'home' | 'menu' | 'journal' | 'voices' | 'surveys'

export function Icon({ name, size }: { name: IconName; size?: number }) {
  switch (name) {
    case 'home':
      return (
        <svg {...base(size)}>
          <path d="M4.5 11v8.5h15V11" />
          <path d="M3 10.5 5 5h14l2 5.5" />
          <path d="M3 10.5a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0" />
          <path d="M10 19.5v-5h4v5" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...base(size)}>
          <path d="M5 10h12v4a6 6 0 0 1-6 6h0a6 6 0 0 1-6-6z" />
          <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16" />
          <path d="M9 3c-1 1.2 1 1.8 0 3M13 3c-1 1.2 1 1.8 0 3" />
        </svg>
      )
    case 'journal':
      return (
        <svg {...base(size)}>
          <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15.5H5.5A1.5 1.5 0 0 1 4 18z" />
          <path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15.5h5.5c.8 0 1.5-.7 1.5-1.5z" />
        </svg>
      )
    case 'voices':
      return (
        <svg {...base(size)}>
          <path d="M7 3.5h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 5 5.5a2 2 0 0 1 2-2z" />
        </svg>
      )
    case 'surveys':
      return (
        <svg {...base(size)}>
          <rect x="3" y="5.5" width="18" height="13" rx="2" />
          <path d="M15 8.5h3v3.5h-3zM6 10h6M6 13.5h4.5" />
        </svg>
      )
  }
}

export const NAV_ITEMS: { key: IconName; label: string; hint: string }[] = [
  { key: 'home', label: 'خانه', hint: 'بندر آبی' },
  { key: 'menu', label: 'منو', hint: 'نوشیدنی‌ها، کیک‌ها، ویژه‌های امروز' },
  { key: 'journal', label: 'مجله', hint: 'روایت، هنرمندان، جنوب' },
  { key: 'voices', label: 'صداها', hint: 'صدای آدم‌های آبی' },
  { key: 'surveys', label: 'نظر بده', hint: 'یک دقیقه با آبی' },
]
