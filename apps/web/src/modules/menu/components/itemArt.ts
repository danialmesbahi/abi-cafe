/**
 * One address for an item's drawing across the menu. The row (ItemRow), the season's tiles and
 * Bozorgmehr's counter (FlavorMap) ask next/image for the same fixed size with no `sizes`, so it
 * writes two candidates (256 and 480 wide, 1x and 2x) instead of sixteen into the page for each
 * item, and every phone of the same density asks for the same file. The item sheet lays that very
 * picture under its sharper one, so it opens with the drawing already there.
 */
export const ITEM_ART = { width: 200, height: 200 } as const

/** A category's little disc (the bar's 32px and the section heads' 44px): one fixed size for both,
 *  so a disc is 64 or 128 wide and the two share a file. */
export const DISC_ART = { width: 64, height: 64 } as const
