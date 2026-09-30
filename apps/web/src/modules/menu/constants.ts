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
] as const
export type Emblem = (typeof EMBLEMS)[number]['value']

/** Ink colours a category may wear (all pass AA on paper for large text). */
export const INKS = [
  { value: 'clay', label: 'سفالی' },
  { value: 'tile', label: 'آبی کاشی' },
  { value: 'ink', label: 'جوهری' },
  { value: 'palm', label: 'نخلی' },
  { value: 'vermilion', label: 'قرمز' },
  { value: 'saffron', label: 'زعفرانی' },
] as const
export type Ink = (typeof INKS)[number]['value']

export const DIET_TAGS = [
  { value: 'hot', label: 'گرم' },
  { value: 'cold', label: 'سرد' },
  { value: 'caffeine-free', label: 'بدون کافئین' },
  { value: 'dairy', label: 'لبنیات' },
  { value: 'nuts', label: 'مغزها' },
  { value: 'gluten', label: 'گلوتن' },
  { value: 'vegan', label: 'گیاهی' },
  { value: 'local', label: 'طعم بوشهری' },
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
}
