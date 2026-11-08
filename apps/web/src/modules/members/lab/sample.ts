import { avatarSrc } from '@abi/contracts/games'

/**
 * Sample guest for the four profile layouts in the design lab (`/me/lab/*`, never in
 * production). Nothing here is a fact about the café: perks, clubs and favourites are marked as
 * placeholders until the manager decides them and orders carry their items.
 */
export const OPTIONS = ['a', 'b', 'c', 'd'] as const
export type Option = (typeof OPTIONS)[number]

export const GUEST = {
  name: 'نگار رضایی',
  no: 7,
  since: 'مهر ۱۴۰۴',
  face: avatarSrc('cappuccino'),
  phone: '۰۹۱۲ ••• ۴۵۶۷',
  tier: 2,
  seats: 40,
  total: 1348,
  held: 612,
  nextName: 'عمق',
  left: 188,
  fraction: 0.62,
  code: '۸۴۰ ۷۲۹',
  windowDays: 90,
  month: { name: 'آبان', stamps: 4, points: 112 },
  warn: 'اگر تا ۱ دی سری به آبی نزنی، کارتت یک پله پایین می‌آید.',
}

export const LADDER = [
  { name: 'موج', art: '/brand/cards/mowj.webp', line: 'شروع هر کارت', state: 'done' },
  { name: 'مد', art: '/brand/cards/madd.webp', line: 'از ۱۰۰ امتیاز', state: 'done' },
  { name: 'توفان', art: '/brand/cards/toofan.webp', line: 'از ۳۰۰ امتیاز', state: 'now' },
  { name: 'عمق', art: '/brand/cards/omgh.webp', line: 'از ۸۰۰ امتیاز', state: 'next' },
  { name: 'نهنگ', art: '/brand/cards/nahang.webp', line: '۴۰ صندلی، اول هر ماه', state: 'next' },
] as const

export const LEDGER = [
  { day: '۱۵ آبان', why: 'خرید ۳۲۰٬۰۰۰ تومان', pts: 32 },
  { day: '۱۱ آبان', why: 'خرید ۲۸۵٬۰۰۰ تومان', pts: 28 },
  { day: '۷ آبان', why: 'خرید ۴۱۰٬۰۰۰ تومان', pts: 41 },
  { day: '۲ آبان', why: 'خرید ۱۱۵٬۰۰۰ تومان', pts: 11 },
  { day: '۲۸ مهر', why: 'هدیه آبی', pts: 20 },
  { day: '۲۴ مهر', why: 'خرید ۶۲۰٬۰۰۰ تومان', pts: 62 },
  { day: '۱۹ مهر', why: 'اصلاح صندوق', pts: -10 },
  { day: '۱۹ مهر', why: 'خرید ۳۵۰٬۰۰۰ تومان', pts: 35 },
  { day: '۱۲ مهر', why: 'خرید ۲۴۰٬۰۰۰ تومان', pts: 24 },
  { day: '۵ مهر', why: 'خرید ۵۱۰٬۰۰۰ تومان', pts: 51 },
]

export const PERKS = [
  { title: 'جای مزیت اول', line: 'مزیت‌های رتبه توفان را آبی می‌نویسد.' },
  { title: 'جای مزیت دوم', line: 'تا آن موقع این ردیف فقط نمونه است.' },
  { title: 'جای مزیت سوم', line: 'تا آن موقع این ردیف فقط نمونه است.' },
]

export const FAVOURITES = [
  { name: 'کاپوچینو', img: avatarSrc('cappuccino'), times: '۹ بار' },
  { name: 'چای زعفران', img: avatarSrc('saffron-tea'), times: '۶ بار' },
  { name: 'کرک', img: avatarSrc('karak'), times: '۴ بار' },
]

export const VISITS = { month: 4, streak: 3, year: 31 }

export const ACTIVITY = {
  voices: [
    { title: 'نامه‌ای به آبی', meta: '۱۲ مهر • ۴۲ بار شنیده شده' },
    { title: 'عصر بارانی بوشهر', meta: '۳ مهر • ۱۸ بار شنیده شده' },
    { title: 'ترانه‌ای برای مادر', meta: '۲۰ شهریور • در انتظار شنیدن' },
  ],
  games: [
    { title: 'دوز', meta: 'دیروز • ۳ برد از ۵ دست' },
    { title: 'دوز', meta: '۱۱ آبان • ۱ برد از ۳ دست' },
  ],
  surveys: [
    { title: 'یک دقیقه با آبی', meta: '۷ آبان • ۷ پرسش' },
  ],
}
