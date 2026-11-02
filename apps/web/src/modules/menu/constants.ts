/** Emblems drawn for stamp artwork in the category rail (see ui/emblems). */
export const EMBLEMS = [
  { value: 'cup', label: 'فنجان قهوه' },
  { value: 'iced', label: 'لیوان سرد' },
  { value: 'estekan', label: 'استکان چای' },
  { value: 'pot', label: 'قوری / دم‌نوش' },
  { value: 'bottle', label: 'شربت / بطری' },
  { value: 'cake', label: 'کیک و شیرینی' },
  { value: 'sandwich', label: 'ساندویچ' },
  { value: 'dhow', label: 'تمبر لنج (منوی چاپی)' },
  { value: 'whaleshark', label: 'تمبر کوسه‌نهنگ (منوی چاپی)' },
  { value: 'palm', label: 'نخل' },
  { value: 'pan', label: 'تابه صبحانه' },
  { value: 'plate', label: 'بشقاب غذا' },
  { value: 'bowl', label: 'کاسه سالاد' },
] as const
export type Emblem = (typeof EMBLEMS)[number]['value']

/**
 * Ink colours a category may wear: the café's own inks, one lightness and one strength so none
 * shouts over the others, every one AA as text on paper and white (tokens.css: --brick, --walnut,
 * --brass, --siniz, --abi-600, --abi-900). Red is not here: on the site it means time («الان»).
 * The stored values stay as they were, so existing categories move to the new inks by themselves.
 */
export const INKS = [
  { value: 'clay', label: 'سفالی', hex: '#aa4a3a' },
  { value: 'tile', label: 'آبی کاشی', hex: '#3a70a6' },
  { value: 'ink', label: 'جوهری', hex: '#1b2563' },
  { value: 'palm', label: 'سینیزی', hex: '#1f7074' },
  { value: 'vermilion', label: 'گردویی', hex: '#7a4a2a' },
  { value: 'saffron', label: 'برنجی', hex: '#85600a' },
] as const
export type Ink = (typeof INKS)[number]['value']

/**
 * When a category is served. The café's menu («always») is on all day; the kitchen's meals join it
 * only in their own hours (set by the manager on the category, the same for every category of a meal).
 */
export const MEALS = [
  { value: 'always', label: 'منوی کافه (همه روز)' },
  { value: 'breakfast', label: 'صبحانه' },
  { value: 'lunch', label: 'ناهار' },
  { value: 'dinner', label: 'شام' },
] as const
export type Meal = (typeof MEALS)[number]['value']
/** Hours like «08:30» (24h, Tehran time). */
export const HOUR_RE = /^([01]\d|2[0-3]):[0-5]\d$/

export const DIET_TAGS = [
  { value: 'hot', label: 'گرم' },
  { value: 'cold', label: 'سرد' },
  { value: 'caffeine-free', label: 'بدون کافئین' },
  { value: 'dairy', label: 'لبنیات' },
  { value: 'nuts', label: 'مغزها' },
  { value: 'gluten', label: 'گلوتن' },
  { value: 'vegan', label: 'گیاهی' },
  { value: 'local', label: 'طعم بوشهری' },
  { value: 'egg', label: 'تخم‌مرغ' },
  { value: 'vegetarian', label: 'بی‌گوشت' },
] as const
export type DietTag = (typeof DIET_TAGS)[number]['value']

export const ITEM_STATUS = [
  { value: 'available', label: 'موجود' },
  { value: 'soldOut', label: 'فعلاً تمام شده' },
  { value: 'hidden', label: 'پنهان (نمایش داده نمی‌شود)' },
] as const

/** Illustration (public/brand/art) that represents each emblem in larger compositions. */
export const EMBLEM_ART: Record<Emblem, string> = {
  cup: '/brand/art/counter.webp',
  iced: '/brand/art/whaleshark.webp',
  estekan: '/brand/art/karak.webp',
  pot: '/brand/art/karak.webp',
  bottle: '/brand/art/palm.webp',
  cake: '/brand/art/phone.webp',
  sandwich: '/brand/art/counter.webp',
  dhow: '/brand/art/dhow.webp',
  whaleshark: '/brand/art/whaleshark.webp',
  palm: '/brand/art/palm.webp',
  pan: '/brand/art/counter.webp',
  plate: '/brand/art/counter.webp',
  bowl: '/brand/art/palm.webp',
}

/** What can be in the cup (for the layered "در فنجان" diagram). Colours are drawn, not photographed. */
export const INGREDIENTS = [
  { value: 'espresso', label: 'اسپرسو', color: '#3b2418' },
  { value: 'water', label: 'آب داغ', color: '#c9dff0' },
  { value: 'milk', label: 'شیر', color: '#f4ead6' },
  { value: 'foam', label: 'فوم شیر', color: '#fffaf1' },
  { value: 'chocolate', label: 'شکلات', color: '#5b3220' },
  { value: 'ice', label: 'یخ', color: '#e4f2fb' },
  { value: 'icecream', label: 'بستنی', color: '#f7e7bd' },
  { value: 'cream', label: 'خامه', color: '#fff6e6' },
  { value: 'tea', label: 'چای', color: '#a4471f' },
  // most of the café's infusions brew golden; the red one is «چای ترش» (hibiscus), below
  { value: 'herbal', label: 'دمنوش', color: '#d4a043' },
  { value: 'syrup', label: 'شربت', color: '#8e1f45' },
  { value: 'juice', label: 'آب میوه', color: '#f29a2e' },
  { value: 'soda', label: 'سودا', color: '#dbeefa' },
  // nearly clear in the glass, so a faint green that still reads on the navy tile
  { value: 'distillate', label: 'عرق گیاهی', color: '#d3e7c2' },
  { value: 'matcha', label: 'ماچا', color: '#8fae5a' },
  { value: 'spirulina', label: 'اسپرولینا', color: '#4f8fb8' },
  // each drink's own colour where a shared one drew it wrong (2026-10-31): green tea is not black
  // tea, a lemonade is not orange, an infusion is not red
  { value: 'green-tea', label: 'چای سبز', color: '#b3b158' },
  { value: 'hibiscus', label: 'چای ترش', color: '#a3243b' },
  { value: 'borage', label: 'گل گاوزبان', color: '#7a5c9e' },
  { value: 'saffron', label: 'زعفران', color: '#e39a2d' },
  { value: 'rosewater', label: 'گلاب', color: '#f0d6dc' },
  { value: 'lemon', label: 'آب لیمو', color: '#efdb6a' },
  { value: 'mint', label: 'نعنا', color: '#6fa35b' },
  { value: 'orange', label: 'آب پرتقال', color: '#f39b2b' },
  { value: 'watermelon', label: 'آب هندوانه', color: '#e4566a' },
  { value: 'cantaloupe', label: 'آب طالبی', color: '#f4b469' },
  { value: 'banana', label: 'موز', color: '#f0d98a' },
  { value: 'pistachio', label: 'پسته', color: '#a9b86a' },
  { value: 'honey', label: 'عسل', color: '#dca22e' },
  { value: 'peanut', label: 'کره بادام‌زمینی', color: '#b98549' },
  { value: 'tahini', label: 'ارده', color: '#cfae7e' },
  // the smoothies and mocktails (2026-11-03): their fruit, and the curaçao that makes «Ocean» blue
  { value: 'mango', label: 'انبه', color: '#f4b33a' },
  { value: 'strawberry', label: 'توت‌فرنگی', color: '#d9435a' },
  { value: 'mulberry', label: 'شاتوت', color: '#5b1f3f' },
  { value: 'sour-cherry', label: 'آلبالو', color: '#9e1b32' },
  { value: 'pineapple', label: 'آناناس', color: '#f3d35b' },
  { value: 'pomegranate', label: 'انار', color: '#b5203a' },
  { value: 'curacao', label: 'بلوکاراسائو', color: '#2f8fd0' },
] as const
export type Ingredient = (typeof INGREDIENTS)[number]['value']
