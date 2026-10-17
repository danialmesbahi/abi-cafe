/**
 * The homepage's sections below the harbour, in the order guests meet them by default.
 * The harbour itself is the door and always comes first; everything after it is laid out
 * in the order «صفحه اول» chose (the `sections` field of the `home-page` global).
 * Plain module: the page, the room, the schema and the server action all read it.
 */
export const HOME_SECTIONS = ['today', 'music', 'wall', 'phone', 'instagram', 'journal', 'visit'] as const
export type HomeSection = (typeof HOME_SECTIONS)[number]

export const HOME_SECTION_LABELS: Record<HomeSection, { fa: string; en: string }> = {
  today: { fa: 'پیشنهاد امروز', en: "Today's picks" },
  music: { fa: 'گرامافون', en: 'Gramophone' },
  wall: { fa: 'دیوار', en: 'The wall' },
  phone: { fa: 'گوشه تلفن و صداها', en: 'Phone corner & voices' },
  instagram: { fa: 'تازه‌های اینستاگرام', en: 'Instagram' },
  journal: { fa: 'مجله', en: 'Journal' },
  visit: { fa: 'نظرت را بگو', en: 'Your say' },
}

/** A stored order made whole: unknown or repeated names dropped, missing ones back in their default place. */
export function homeOrder(stored: readonly unknown[] | null | undefined): HomeSection[] {
  const known = new Set<string>(HOME_SECTIONS)
  const chosen = [...new Set((stored ?? []).filter((s): s is HomeSection => typeof s === 'string' && known.has(s)))]
  for (const s of HOME_SECTIONS) {
    if (chosen.includes(s)) continue
    // put a section the stored order lacks right after the one it follows by default
    const before = HOME_SECTIONS.slice(0, HOME_SECTIONS.indexOf(s)).findLast((b) => chosen.includes(b))
    chosen.splice(before ? chosen.indexOf(before) + 1 : 0, 0, s)
  }
  return chosen
}
