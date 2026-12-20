import type { IconName } from '@/ui/Icon'
import type { DietTag, Meal } from './constants'
import type { Mood } from './mood'

/*
 * What each of the menu's words is drawn with (ui/Icon/glyphs.tsx): one mark per meaning, the same
 * on the mood keys, the flavour map's answers and the item card's tags. Caffeine-free is the moon
 * everywhere (an evening drink), meat-free the leaf.
 */

export const MOOD_ICON: Record<Mood, IconName> = {
  cold: 'snow',
  hot: 'steam',
  calm: 'moon',
  sweet: 'sugar',
  strong: 'bean',
  veg: 'leaf',
  meat: 'drumstick',
}

export const MEAL_ICON: Record<Meal, IconName> = {
  always: 'mealAllDay',
  breakfast: 'mealBreakfast',
  lunch: 'mealLunch',
  dinner: 'mealDinner',
}

export const DIET_ICON: Record<DietTag, IconName> = {
  hot: 'steam',
  cold: 'snow',
  'caffeine-free': 'moon',
  dairy: 'milk',
  nuts: 'nut',
  gluten: 'wheat',
  vegan: 'sprout',
  local: 'palm',
  egg: 'egg',
  vegetarian: 'leaf',
}
