/**
 * What the address of «کارت من» can open on arrival (`/me?tab=…`): the settings in place of the
 * card's own page, or one of its sheets (`site` is the site's own settings). `points` and `activity` are the old tabs' names, kept
 * so old links still land. A plain module: the page (a server component) reads it too.
 */
export const OPENABLE = ['settings', 'leagues', 'book', 'site', 'points', 'activity'] as const
export type Openable = (typeof OPENABLE)[number]
