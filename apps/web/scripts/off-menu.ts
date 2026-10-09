/**
 * The drinks the café serves that were once only in a note under the menu («در منو نوشته نشده‌اند»):
 * shakes, natural juice, lemonade, mojito and the blue mocktail. No prices here: the manager sets
 * them in «قیمت‌ها». Used by the seed and by scripts/off-menu-to-menu.ts.
 */
export const OFF_MENU: {
  slug: string
  title: string
  intro: string
  emblem: string
  ink: string
  items: { slug: string; title: string; latin?: string; description?: string; tags: string[] }[]
}[] = [
  {
    slug: 'shakes',
    title: 'شیک',
    intro: 'سرد، غلیظ و شیرین.',
    emblem: 'iced',
    ink: 'vermilion',
    items: [
      { slug: 'nutella-shake', title: 'شیک نوتلا', latin: 'Nutella Shake', tags: ['cold', 'dairy', 'caffeine-free'] },
      { slug: 'peanut-shake', title: 'شیک بادام‌زمینی', latin: 'Peanut Butter Shake', tags: ['cold', 'dairy', 'caffeine-free'] },
    ],
  },
  {
    slug: 'juices',
    title: 'آبمیوه و ماکتل',
    intro: 'تازه و خنک، بی‌کافئین.',
    emblem: 'iced',
    ink: 'saffron',
    items: [
      { slug: 'fresh-juice', title: 'آبمیوه طبیعی', latin: 'Fresh Juice', tags: ['cold', 'caffeine-free'] },
      { slug: 'lemonade', title: 'لیموناد', latin: 'Lemonade', tags: ['cold', 'caffeine-free'] },
      { slug: 'mojito', title: 'موهیتو', latin: 'Mojito', tags: ['cold', 'caffeine-free'] },
      { slug: 'blue-mocktail', title: 'ماکتل آبی', latin: 'Blue Mocktail', tags: ['cold', 'caffeine-free'] },
    ],
  },
]
